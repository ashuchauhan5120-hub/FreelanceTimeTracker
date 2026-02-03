const express = require("express");
const { registerNewUser } = require("../controllers/registerController");
const { loginTheUser } = require("../controllers/loginController");
const router = express.Router();


router.post("/register", registerNewUser);
router.post("/login", loginTheUser);

module.exports = router