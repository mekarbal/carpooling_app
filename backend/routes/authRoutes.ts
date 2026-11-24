import express from "express";
import jwt from "jsonwebtoken";
import type { IUser } from "../models/User";
import "../types/express";
import catchAsync = require("../middleware/catchAsync");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const AppError = require("../utils/AppError");
const MESSAGES = require("../constants/messages");
const {
  registerRules,
  loginRules,
  updateMeRules,
} = require("../validators/authValidators");

const router = express.Router();

const generateToken = (user: IUser) =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    },
  );

const toPublicUser = (user: IUser) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

router.post(
  "/register",
  registerRules,
  validate,
  catchAsync(async (req, res) => {
    const { name, email, password, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw AppError.conflict(MESSAGES.AUTH.EMAIL_ALREADY_USED);
    }

    const user: IUser = await User.create({ name, email, password, phone });
    const token = generateToken(user);

    res.status(201).json({ token, user: toPublicUser(user) });
  }),
);

router.post(
  "/login",
  loginRules,
  validate,
  catchAsync(async (req, res) => {
    const { email, password } = req.body;

    const user: IUser | null = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      throw AppError.unauthorized(MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    const token = generateToken(user);

    res.json({ token, user: toPublicUser(user) });
  }),
);

router.get(
  "/me",
  protect,
  catchAsync(async (req, res) => {
    const user = await User.findById(req.user!.id).select("-password");
    if (!user) throw AppError.notFound(MESSAGES.AUTH.USER_NOT_FOUND);

    res.json(user);
  }),
);

router.put(
  "/me",
  protect,
  updateMeRules,
  validate,
  catchAsync(async (req, res) => {
    const { name, phone, vehicle } = req.body;

    const user = await User.findById(req.user!.id);
    if (!user) throw AppError.notFound(MESSAGES.AUTH.USER_NOT_FOUND);

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (vehicle !== undefined)
      user.vehicle = { ...user.vehicle?.toObject?.(), ...vehicle };

    await user.save();

    res.json(await User.findById(user.id).select("-password"));
  }),
);

module.exports = router;
