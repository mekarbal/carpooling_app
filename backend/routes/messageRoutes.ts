import express from "express";
import { param } from "express-validator";
import "../types/express";
import catchAsync = require("../middleware/catchAsync");
const Message = require("../models/Message");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const MESSAGES = require("../constants/messages");

const router = express.Router();

router.get(
  "/:tripId/:otherUserId",
  protect,
  [
    param("tripId")
      .isMongoId()
      .withMessage(MESSAGES.VALIDATION.INVALID_TRIP_ID),
    param("otherUserId")
      .isMongoId()
      .withMessage(MESSAGES.VALIDATION.INVALID_USER_ID),
  ],
  validate,
  catchAsync(async (req, res) => {
    const { tripId, otherUserId } = req.params;

    const messages = await Message.find({
      trip: tripId,
      $or: [
        { sender: req.user!.id, recipient: otherUserId },
        { sender: otherUserId, recipient: req.user!.id },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  }),
);

module.exports = router;
