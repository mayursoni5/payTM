const express = require("express");
const { authMiddleware } = require("../../middleware/auth");
const { User } = require("../../db/db");
const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    // User is already available in req.userId from auth middleware
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      _id: user._id,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user profile",
    });
  }
});

module.exports = router;
