const express = require("express");
const { getContacts } = require("../controllers/contactController");

const router = express.Router();

router.get("/:userId", getContacts);

module.exports = router;
