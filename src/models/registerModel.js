const { pool } = require("../config/database");

async function findRegisterUser(username, email) {
  const query = `
    SELECT * FROM users
    WHERE username = $1 AND email = $2
    `;
  const result = await pool.query(query, [username, email]);
  return result.rows[0];
}

async function createNewUser(username, email, hash_password) {
  const query = `
    INSERT INTO users (username, email, password_hash)
    VALUES ($1, $2, $3)
    `;

  await pool.query(query, [username, email, hash_password]);
}

async function findExistUsername(username) {
  const query = `
    SELECT username FROM users
    WHERE username = $1
    `;
  const result = await pool.query(query, [username]);
  return result.rows[0];
}

module.exports = {
  findRegisterUser,
  createNewUser,
  findExistUsername,
};
