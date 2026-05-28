import { format } from "node-pg-format";
import dbConnection from "./connection";
import { Task } from "../types";

export const seed = async (tasks: Task[]) => {
  try {
    await dbConnection.query(`DROP TABLE IF EXISTS tasks`);
    await dbConnection.query(`CREATE TABLE tasks (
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

    const formattedTaskInsertQuery = format(
      `INSERT INTO tasks (title, description, status, due_date) VALUES %L`,
      formattedTaskData,
    );

    await dbConnection.query(formattedTaskInsertQuery);
  } catch (error) {
    console.log("Seeding Error: ", error);
  }
};
