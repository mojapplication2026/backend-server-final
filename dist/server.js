"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const taskControllers_1 = require("./controllers/taskControllers");
const error_1 = require("./errors/error");
const cors_1 = __importDefault(require("cors"));
const server = (0, express_1.default)();
server.use((0, cors_1.default)({
    origin: ["http://localhost:5007", "http://localhost:3000"],
}));
server.use(express_1.default.json());
server.get("/api/healthcheck", (req, res, next) => {
    res.status(200).send({
        msg: "Server is listening and excepting requests!",
    });
});
//get
server.get("/api/tasks", taskControllers_1.getCurrentTasks);
server.get("/api/tasks/:task_id", taskControllers_1.getTaskById);
//post
server.post("/api/tasks", taskControllers_1.postNewTask);
//patch
server.patch("/api/tasks/:task_id", taskControllers_1.updateExistingTaskStatus);
//delete
server.delete("/api/tasks/:task_id", taskControllers_1.deleteTaskById);
//errors
server.use(error_1.handleCustomErrors);
server.use(error_1.handlePostgresErrors);
server.use(error_1.uncaughtErrorDebugger);
exports.default = server;
//# sourceMappingURL=server.js.map