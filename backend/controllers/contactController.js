const Contact = require("../models/Contact");

exports.getContacts = async (req, res) => {
  const { userId } = req.params;
  res.json(await Contact.getContacts(userId));
};
