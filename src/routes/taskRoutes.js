const express = require("express");
const Task = require("../models/Task");
const validateObjectId = require("../middleware/validateObjectId");
const router = express.Router();
const editable = ["title", "description", "isCompleted", "dueDate"];
const validTitle = value => typeof value === "string" && value.trim().length > 0;

// POST /api/tasks
router.post("/", async (req, res) => {
  const { title, description, isCompleted, dueDate } = req.body || {};
  if (!validTitle(title)) return res.status(400).json({ success:false, message:"A non-empty title is required." });
  const task = await Task.create({ title, description, isCompleted, dueDate });
  res.status(201).json({ success:true, message:"Task created.", data:task });
});

// GET /api/tasks and optional completed=true|false filter
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.completed !== undefined) {
    if (!["true","false"].includes(req.query.completed)) {
      return res.status(400).json({ success:false, message:"Query parameter 'completed' must be true or false." });
    }
    filter.isCompleted = req.query.completed === "true";
  }
  const tasks = await Task.find(filter).sort({ createdAt:-1 });
  res.status(200).json({ success:true, count:tasks.length, data:tasks });
});

// GET /api/tasks/:id
router.get("/:id", validateObjectId, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ success:false, message:"Task not found." });
  res.status(200).json({ success:true, data:task });
});

// PATCH /api/tasks/:id
router.patch("/:id", validateObjectId, async (req, res) => {
  const body = req.body || {}, updates = {};
  for (const field of editable) if (Object.prototype.hasOwnProperty.call(body, field)) updates[field] = body[field];
  if (!Object.keys(updates).length) return res.status(400).json({ success:false, message:"Provide at least one editable field." });
  if ("title" in updates && !validTitle(updates.title)) return res.status(400).json({ success:false, message:"Task title cannot be empty." });
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ success:false, message:"Task not found." });
  Object.assign(task, updates);
  await task.save();
  res.status(200).json({ success:true, message:"Task updated.", data:task });
});

// PUT /api/tasks/:id (replacement of editable fields)
router.put("/:id", validateObjectId, async (req, res) => {
  const body = req.body || {};
  if (!validTitle(body.title)) return res.status(400).json({ success:false, message:"A non-empty title is required for PUT." });
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ success:false, message:"Task not found." });
  task.title = body.title;
  task.description = body.description ?? "";
  task.isCompleted = body.isCompleted ?? false;
  task.dueDate = body.dueDate ?? null;
  await task.save();
  res.status(200).json({ success:true, message:"Task replaced.", data:task });
});

// DELETE /api/tasks/:id
router.delete("/:id", validateObjectId, async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ success:false, message:"Task not found." });
  res.status(200).json({ success:true, message:"Task deleted successfully." });
});
module.exports = router;