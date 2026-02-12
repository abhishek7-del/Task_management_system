const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String
});

const listSchema = new mongoose.Schema({
  title: String,
  tasks: [taskSchema]
});

const boardSchema = new mongoose.Schema({
  title: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  lists: [listSchema]
});

module.exports = mongoose.model("Board", boardSchema);
