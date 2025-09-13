const User = require("../models/user");

exports.getUsers = async (req, res) => {
  res.json(await User.getUsers());
};
