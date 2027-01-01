import mongoose from "mongoose";
import Friendship from "../models/friendship.model.js";
import User from "../models/user.model.js";

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

// POST /api/friends/request
export const sendRequest = async (req, res) => {
  try {
    const me = req.user._id;
    const { recipientId } = req.body;

    if (!recipientId) return fail(res, 400, "recipientId required");

    if (String(me) === String(recipientId)) {
      return fail(res, 400, "You can't add yourself");
    }

    if (!mongoose.isValidObjectId(recipientId) || !(await User.exists({ _id: recipientId }))) {
      return fail(res, 404, "User not found");
    }

    // already exists in either direction?
    const existing = await Friendship.findOne({
      $or: [
        { requester: me, recipient: recipientId },
        { requester: recipientId, recipient: me },
      ],
    });

    if (existing) {
      return fail(res, 409, "Request already exists or you are already friends");
    }

    await Friendship.create({ requester: me, recipient: recipientId });

    res.status(201).json({ success: true, message: "Request sent" });
  } catch (err) {
    // duplicate key: both requests arrived at the same time
    if (err.code === 11000) {
      return fail(res, 409, "Request already exists or you are already friends");
    }
    console.error(err);
    fail(res, 500, "Server error.");
  }
};

// POST /api/friends/accept
export const acceptRequest = async (req, res) => {
  try {
    const { requesterId } = req.body;

    if (!mongoose.isValidObjectId(requesterId)) {
      return fail(res, 404, "Request not found");
    }

    const fr = await Friendship.findOneAndUpdate(
      { requester: requesterId, recipient: req.user._id, status: "pending" },
      { status: "accepted" },
      { new: true }
    );

    if (!fr) return fail(res, 404, "Request not found");

    res.status(200).json({ success: true, message: "Accepted" });
  } catch (err) {
    console.error(err);
    fail(res, 500, "Server error.");
  }
};

// POST /api/friends/reject
export const rejectRequest = async (req, res) => {
  try {
    const { requesterId } = req.body;

    if (!mongoose.isValidObjectId(requesterId)) {
      return fail(res, 404, "Request not found");
    }

    const fr = await Friendship.findOneAndDelete({
      requester: requesterId,
      recipient: req.user._id,
      status: "pending",
    });

    if (!fr) return fail(res, 404, "Request not found");

    res.status(200).json({ success: true, message: "Rejected" });
  } catch (err) {
    console.error(err);
    fail(res, 500, "Server error.");
  }
};

// GET /api/friends/status/:userId
export const getStatus = async (req, res) => {
  try {
    const me = req.user._id;
    const { userId } = req.params;

    if (String(me) === String(userId)) {
      return res.json({ success: true, status: "self" });
    }

    if (!mongoose.isValidObjectId(userId)) return fail(res, 404, "User not found");

    const fr = await Friendship.findOne({
      $or: [
        { requester: me, recipient: userId },
        { requester: userId, recipient: me },
      ],
    });

    let status = "none";
    if (fr?.status === "accepted") status = "friend";
    else if (fr?.status === "pending") {
      status = String(fr.requester) === String(me) ? "sent" : "received";
    }

    res.json({ success: true, status });
  } catch (err) {
    console.error(err);
    fail(res, 500, "Server error.");
  }
};

// GET /api/friends/requests
export const getRequests = async (req, res) => {
  try {
    const list = await Friendship.find({ recipient: req.user._id, status: "pending" })
      .populate("requester", "username bio")
      .sort({ createdAt: -1 });

    const requests = list
      .filter((f) => f.requester) // skip deleted users
      .map((f) => ({
        id: f.requester._id,
        username: f.requester.username,
        bio: f.requester.bio,
      }));

    res.json({ success: true, requests });
  } catch (err) {
    console.error(err);
    fail(res, 500, "Server error.");
  }
};
