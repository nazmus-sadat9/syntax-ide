import express from "express";
import { protect } from "../middleware/auth.js";
import {
  sendRequest,
  acceptRequest,
  rejectRequest,
  getStatus,
  getRequests,
} from "../controllers/friendship.controller.js";

const router = express.Router();

router.post("/request", protect, sendRequest);
router.post("/accept", protect, acceptRequest);
router.post("/reject", protect, rejectRequest);
router.get("/status/:userId", protect, getStatus);

router.get("/requests", protect, getRequests);

export default router;
