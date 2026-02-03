const { pool } = require("../config/database");

async function addClientToDB(user_id, name, email, hourly_rate) {
  const query = `
    INSERT INTO clients (user_id, name, email, hourly_rate)
    VALUES($1, $2, $3, $4)
    `;

  const resultl = await pool.query(query, [user_id, name, email, hourly_rate]);
  return resultl.rows[0]
}

async function getAllClients(userId) {
  const query = `
    SELECT * FROM clients
    WHERE user_id = $1 
    `;
  const result = await pool.query(query, [userId]);
  return result.rows;
}

async function updateClientInfo(userId, id, newName, newEmail, newHourly_rate) {
  const query = `
    UPDATE clients 
    SET name = $1, email = $2, hourly_rate = $3
    WHERE user_id = $4 AND id = $5
    `;
  const result = await pool.query(query, [newName, newEmail, newHourly_rate, userId, id]);
  return result.rows[0];
}

async function deleteClientById(userId, id) {
  const query = `
    DELETE FROM clients
    WHERE user_id = $1 AND id = $2
    `;
  const result = await pool.query(query, [ userId, id]);
  return result.rows[0];
}

module.exports = {
    addClientToDB,
    getAllClients,
    updateClientInfo,
    deleteClientById
}