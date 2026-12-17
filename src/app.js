const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const app = express();
app.use(express.json({ limit:"20kb" }));
app.get("/api/health", (req,res) => res.status(200).json({
  success:true, server:"running", database:mongoose.connection.readyState === 1 ? "connected" : "disconnected"
}));
app.use("/api/tasks", taskRoutes);
app.use(notFound);
app.use(errorHandler);
module.exports = app;