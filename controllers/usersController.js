const User = require("../models/User");
const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password").lean();//exclude password field
  if (!users.length) {// if no users table vide
    return res.status(400).json({ message: "No users found" });
  }
  res.json(users);
};
module.exports = {
  getAllUsers,
};
