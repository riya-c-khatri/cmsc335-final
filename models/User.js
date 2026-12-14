const mongoose = require("mongoose");
const crypto = require("crypto");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  shareCode: { type: String, default: () => crypto.randomUUID() }, // i used in the link for friends to send
  wishes: [{ item: String, price: Number, link: String, image: String, done: Boolean }],
});

module.exports = mongoose.model("User", userSchema);
