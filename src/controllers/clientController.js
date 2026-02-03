const {
  addClientToDB,
  getAllClients,
  updateClientInfo,
  deleteClientById,
} = require("../models/clientsModel");

async function addNewClients(req, res) {
  let { name, email, hourly_rate } = req.body;

  if (!name || !email || !hourly_rate) {
    res.status(400).json({ error: "All credentials are required" });
    return;
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "Invalid email format" });
    return;
  }

  try {
    const userId = req.user.userId;
    await addClientToDB(userId, name, email, hourly_rate);
    res
      .status(201)
      .json({ success: true, message: "client created successfully" });
  } catch (error) {
    console.error("Adding client error", error);
    res.status(500).json({ error: "Adding client failed. Please try again" });
  }
}

// async function showAllClients(req, res) {
//   console.log("request comes")
//   try {
//     const userId = req.user.userId;
//     const clients = await getAllClients(userId);
//     res.status(200).json({clients})
//   } catch (error) {
//     console.error("All clients error", error);
//     res.status(500).json({ error: "failed to load all clients" });
//   }
// }

async function updateClientDetails(req, res) {
  const id = req.params.id;

  if (!id) {
    res.status(400).json({ error: "Id is required" });
    return;
  }

  const { newName, newEmail, newHourly_rate } = req.body;

  if (!newName || !newEmail || !newHourly_rate) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }

  try {
    const userId = req.user.userId;
    await updateClientInfo(userId, id, newName, newEmail, newHourly_rate);

    res
      .status(201)
      .json({ success: true, message: "client info updated successfully" });
  } catch (error) {
    console.error("Update client error", error);
    res.status(500).json({ error: "Failed to update client" });
  }
}

async function removeClientDetails(req, res) {
  const id = req.params.id;

  if (!id) {
    res.status(400).json({ error: "Id is required" });
    return;
  }

  try {
    const userId = req.user.userId;
    await deleteClientById(userId, id);

    res
      .status(200)
      .json({ success: true, message: "client deleted successfully" });
  } catch (error) {
    console.error("Update client error", error);
    res.status(500).json({ error: "Failed to delete client" });
  }
}
module.exports = {
  addNewClients,
  // showAllClients,
  updateClientDetails,
  removeClientDetails,
};
