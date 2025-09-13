const Chat = require("../models/Chat");

exports.getChats = async (req, res) => {
  res.json(await Chat.getChats());
};

exports.addChat = async (req, res) => {
  const { senderId, receiverId, message } = req.body;
  res.json(await Chat.addChat(senderId, receiverId, message));
};
