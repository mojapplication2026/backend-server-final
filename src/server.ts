import express from "express";
import {
  deleteTaskById,
  getCurrentTasks,
  getTaskById,
  postNewTask,
  updateExistingTaskStatus,
} from "./controllers/taskControllers";
import {
  handleCustomErrors,
  handlePostgresErrors,
  uncaughtErrorDebugger,
} from "./errors/error";
import cors from "cors";

const server = express();

server.use(
  cors({
    origin: ["http://localhost:5007", "http://localhost:3000"],
  }),
);
server.use(express.json());

server.get("/api/healthcheck", (req, res, next) => {
  res.status(200).send({
    msg: "Server is listening and excepting requests!",
  });
});

//get
server.get("/api/tasks", getCurrentTasks);
server.get("/api/tasks/:task_id", getTaskById);
//post
server.post("/api/tasks", postNewTask);
//patch
server.patch("/api/tasks/:task_id", updateExistingTaskStatus);
//delete
server.delete("/api/tasks/:task_id", deleteTaskById);
//errors
server.use(handleCustomErrors);
server.use(handlePostgresErrors);
server.use(uncaughtErrorDebugger);

export default server;
