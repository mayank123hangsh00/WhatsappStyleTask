const pool = require("../db");

module.exports = {
  async getChats() {
    const res = await pool.query(`
      SELECT c.id, u1.name as sender, u2.name as receiver, c.message, c.created_at
      FROM chats c
      JOIN users u1 ON c.sender_id = u1.id
      JOIN users u2 ON c.receiver_id = u2.id
      ORDER BY c.created_at ASC
    `);
    return res.rows;
  },

  async addChat(senderId, receiverId, message) {
    const res = await pool.query(
      "INSERT INTO chats (sender_id, receiver_id, message) VALUES ($1, $2, $3) RETURNING *",
      [senderId, receiverId, message]
    );
    return res.rows[0];
  },
};
