"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = void 0;
const node_pg_format_1 = require("node-pg-format");
const connection_1 = __importDefault(require("./connection"));
const seed = async (tasks) => {
    try {
        await connection_1.default.query(`DROP TABLE IF EXISTS tasks`);
        await connection_1.default.query(`CREATE TABLE tasks (
    task_id SERIAL PRIMARY KEY,
    title VARCHAR(75) NOT NULL, 
    description VARCHAR(250) NULL, 
    status BOOLEAN NOT NULL, 
    due_date TIMESTAMPTZ NOT NULL
)`);
        const formattedTaskData = tasks.map((task) => {
            return [
                task.title,
                task.description ? task.description : null,
                task.status,
                task.due_date,
            ];
        });
        const formattedTaskInsertQuery = (0, node_pg_format_1.format)(`INSERT INTO tasks (title, description, status, due_date) VALUES %L`, formattedTaskData);
        await connection_1.default.query(formattedTaskInsertQuery);
    }
    catch (error) {
        console.log("Seeding Error: ", error);
    }
};
exports.seed = seed;
//# sourceMappingURL=seed.js.map