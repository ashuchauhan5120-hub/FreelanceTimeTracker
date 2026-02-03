const express = require("express");
const { requireAuth } = require("../middleware/requireAuth");
const { getAllClients } = require("../models/clientsModel");
const router = express.Router();

router.get("/login", (req, res) => {
    res.render("loginPage")
})

router.get("/register", (req, res) => {
    res.render("registerPage")
})

router.get("/clients", requireAuth, async (req, res) => {
    const userId = req.user.userId;
    const clients = await getAllClients(userId)
    res.render("clientsPage", {clients})
})

module.exports = router