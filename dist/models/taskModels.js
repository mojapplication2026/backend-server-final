"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeTaskById = exports.amendExistingTaskStatus = exports.createNewTask = exports.fetchTaskById = exports.fetchCurrentTasks = void 0;
const connection_1 = __importDefault(require("../database/connection"));
const fetchCurrentTasks = async () => {
    const response = await connection_1.default.query(`SELECT * FROM tasks ORDER BY due_date ASC;`);
    return response.rows;
};
exports.fetchCurrentTasks = fetchCurrentTasks;
const fetchTaskById = async (task_id) => {
    const response = await connection_1.default.query(`SELECT * FROM tasks WHERE task_id = $1`, [task_id]);
    const requestedTask = response.rows[0];
    if (requestedTask) {
        return requestedTask;
    }
    else {
        return Promise.reject({
            customErrStatusCode: 404,
            customErrMsg: "Error: Could not find what are looking for.",
        });
    }
};
exports.fetchTaskById = fetchTaskById;
const createNewTask = async (task) => {
    const { title, description, status, due_date } = task;
    const response = await connection_1.default.query(`
    INSERT INTO tasks(
        title, 
        description,
        status, 
        due_date
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *;`, [title, description, status, due_date]);
    const newTask = response.rows[0];
    return newTask;
};
exports.createNewTask = createNewTask;
const amendExistingTaskStatus = async (task_id, newStatus) => {
    const response = await connection_1.default.query(`
        UPDATE tasks SET status = $1 
        WHERE task_id = $2
        RETURNING *`, [newStatus, task_id]);
    const updatedTask = response.rows[0];
    if (updatedTask) {
        return updatedTask;
    }
    else {
        return Promise.reject({
            customErrStatusCode: 404,
            customErrMsg: "Error: Could not find what are looking for.",
        });
    }
};
exports.amendExistingTaskStatus = amendExistingTaskStatus;
const removeTaskById = async (task_id) => {
    const response = await connection_1.default.query(`
        DELETE FROM tasks
        WHERE task_id = $1
        RETURNING *`, [task_id]);
    const deleteCount = response.rowCount;
    if (!deleteCount) {
        return Promise.reject({
            customErrStatusCode: 404,
            customErrMsg: "Error: Could not find what are looking for.",
        });
    }
};
exports.removeTaskById = removeTaskById;
//# sourceMappingURL=taskModels.js.map