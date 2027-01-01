import mongoose from "mongoose";

const friendshipSchema = new mongoose.Schema(
  {
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    // same value for A->B and B->A
    pairKey: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true }
);

friendshipSchema.index({ requester: 1, recipient: 1 }, { unique: true });

friendshipSchema.pre("validate", function () {
  if (!this.requester || !this.recipient) return;

  if (this.requester.equals(this.recipient)) {
    throw new Error("You cannot send a friend request to yourself");
  }

  this.pairKey = [String(this.requester), String(this.recipient)].sort().join("_");
});

const Friendship =
  mongoose.models.Friendship || mongoose.model("Friendship", friendshipSchema);

export default Friendship;
