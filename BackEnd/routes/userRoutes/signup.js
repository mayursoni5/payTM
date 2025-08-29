const express = require("express");
const zod = require("zod");
const jwt = require("jsonwebtoken");
const { User, Account } = require("../../db/db");
const JWT_SECRET = require("../../config");

const router = express.Router();

const signupSchema = zod.object({
  firstName: zod.string(),
  lastName: zod.string(),
  email: zod.string().email("Invalid email format"),
  password: zod.string().min(6, "Password must be at least 6 characters"),
});

router.post("/", async (req, res) => {
  const body = req.body;

  // Validate input
  const { success, error } = signupSchema.safeParse(body);
  if (!success) {
    return res.status(400).json({
      message: error?.issues?.[0]?.message || "Invalid input data",
    });
  }

  try {
    const existingUser = await User.findOne({ email: body.email });

    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered!" });
    }

    // Create user
    const dbUser = await User.create({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      password: body.password,
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: dbUser._id,
      },
      JWT_SECRET
    );

    // Create account with random balance
    const userId = dbUser._id;
    await Account.create({
      userId,
      balance: (1 + Math.random() * 10000).toFixed(2),
    });

    // Return user info along with token to match Redux expectations
    res.status(201).json({
      message: "User created successfully",
      token: token,
      user: {
        _id: dbUser._id,
        firstName: dbUser.firstName,
        lastName: dbUser.lastName,
        email: dbUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while creating user",
    });
  }
});

module.exports = router;
