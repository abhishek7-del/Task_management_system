const router = require("express").Router();
const Board = require("../models/Board");
const auth = require("../middleware/auth");

// Create board
router.post("/", auth, async (req, res) => {
  const board = new Board({
    title: req.body.title,
    user: req.user.id,
    lists: []
  });

  await board.save();
  res.json(board);
});

// Get user boards
router.get("/", auth, async (req, res) => {
  const boards = await Board.find({ user: req.user.id });
  res.json(boards);
});

// Add list to board
router.post("/:id/list", auth, async (req, res) => {
  const board = await Board.findById(req.params.id);
  board.lists.push({ title: req.body.title, tasks: [] });
  await board.save();
  res.json(board);
});

// Add task
router.post("/:boardId/:listId/task", auth, async (req, res) => {
  const board = await Board.findById(req.params.boardId);
  const list = board.lists.id(req.params.listId);
  list.tasks.push({ title: req.body.title });
  await board.save();
  res.json(board);
});

module.exports = router;
