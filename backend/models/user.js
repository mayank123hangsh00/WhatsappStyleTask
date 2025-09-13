const pool = require("../db");

module.exports = {
  async getUsers() {
    const res = await pool.query("SELECT * FROM users ORDER BY id ASC");
    return res.rows;
  },
};
