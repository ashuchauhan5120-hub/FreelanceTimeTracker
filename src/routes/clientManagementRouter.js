const express = require("express");
const {
  addNewClients,
  updateClientDetails,
  removeClientDetails,
//   showAllClients,
} = require("../controllers/clientController");
const router = express.Router();

// router.get("/", showAllClients)
router.post("/", addNewClients);
router.patch("/:id", updateClientDetails);
router.delete("/:id", removeClientDetails);

module.exports = router;
