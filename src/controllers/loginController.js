require("dotenv").config()
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { findRegisterUser } = require("../models/registerModel");



async function loginTheUser(req, res) {
  let { username, email, password } = req.body;
  

  if (!username || !email || !password) {
    res.status(400).json({ error: "All credentials are required" });
    return;
  }

  if (username.length < 3) {
    res
      .status(400)
      .json({ error: "username must be have greater than 3 characters" });
    return;
  }

  if (password.length < 6) {
    res
      .status(400)
      .json({ error: "password must be have at least 3 characters" });
    return;
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "Invalid email format" });
    return;
  }

  const user = await findRegisterUser(username, email);

  if (!user) {
    res.status(401).json({ error: "User not exits" });
    return;
  }

  if (!user.is_active) {
    res.status(401).json({ error: "User is not active" });
    return;
  }

  try {
    const isValid = await bcrypt.compare(password, user.password_hash);

    if (!isValid) {
      res.status(401).json({ error: "Password is wrong" });
      return;
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 2 * 60 * 60 * 1000,
    });

    res
      .status(201)
      .json({ success: true, message: "User created successfully" });
  } catch (error) {
    console.error("Login error", error);
    res.status(500).json({ error: "Login Failed. Please try again" });
  }
}
module.exports = {
  loginTheUser
};
