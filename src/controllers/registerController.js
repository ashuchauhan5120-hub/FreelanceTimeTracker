const {
  findRegisterUser,
  createNewUser,
  findExistUsername,
} = require("../models/registerModel");
const bcrypt = require("bcrypt");


async function registerNewUser(req, res) {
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
    return
  }

  const userExists = await findRegisterUser(username, email);

  if (userExists) {
    res.status(401).json({ error: "User already exits" });
    return;
  }

  const usernameExits = await findExistUsername(username);
  if (usernameExits) {
    res.status(401).json({ error: "Username already exits" });
    return;
  }

  try {
    const hash_password = await bcrypt.hash(password, 10);
    await createNewUser(username, email, hash_password);
    res
      .status(201)
      .json({ success: true, message: "User created successfully" });
  } catch (error) {
    console.error("Registration error", error);
    res.status(500).json({error: "Registration Failed. Please try again"})
  }
}
module.exports = {
  registerNewUser,
};
