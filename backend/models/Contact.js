const pool = require("../db");

module.exports = {
  async getContacts(userId) {
    const res = await pool.query(
      `SELECT u.id, u.name, u.email
       FROM contacts c
       JOIN users u ON c.contact_id = u.id
       WHERE c.user_id = $1`,
      [userId]
    );
    return res.rows;
  },
};
