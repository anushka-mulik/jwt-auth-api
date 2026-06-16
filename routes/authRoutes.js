const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();


// REGISTER (POST)

router.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });

  res.status(201).json({
    message: "User Registered",
    user
  });
});


// LOGIN (POST)

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "User not found"
    });
  }

  const match = await bcrypt.compare(
    password,
    user.password
  );

  if (!match) {
    return res.status(400).json({
      message: "Wrong Password"
    });
  }

  const token = jwt.sign(
    {
      id: user._id
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );

  res.json({
    message: "Login Successful",
    token
  });
});


// GET PROFILE (GET)

router.get("/profile", auth, async (req, res) => {

  const user = await User.findById(req.user.id)
    .select("-password");

  res.json(user);
});


// UPDATE USER (PUT)

router.put("/update", auth, async (req, res) => {

  const user = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    {
      new: true
    }
  );

  res.json({
    message: "Updated",
    user
  });
});


// DELETE USER (DELETE)

router.delete("/delete", auth, async (req, res) => {

  await User.findByIdAndDelete(req.user.id);

  res.json({
    message: "User Deleted"
  });
});

module.exports = router;