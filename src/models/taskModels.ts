import dbConnection from "../database/connection";
import { CustomError, InsertedTask, Task } from "../types";

export const fetchCurrentTasks: () => Promise<InsertedTask[]> = async () => {
  const response = await dbConnection.query(`SELECT * FROM tasks ORDER BY due_date ASC;`);
  return response.rows;
};

export const fetchTaskById: (task_id: string) => Promise<InsertedTask> = async (
  task_id: string,
) => {
  const response = await dbConnection.query(
    `SELECT * FROM tasks WHERE task_id = $1`,
    [task_id],
  );

  const requestedTask = response.rows[0];

  if (requestedTask) {
    return requestedTask;
  } else {
    return Promise.reject({
      customErrStatusCode: 404,
      customErrMsg: "Error: Could not find what are looking for.",
    });
  }
};

export const createNewTask = async (task: Task) => {
  const { title, description, status, due_date } = task;

  const response = await dbConnection.query(
    `
    INSERT INTO tasks(
        title, 
        description,
        status, 
        due_date
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *;`,
    [title, description, status, due_date],
  );

  const newTask = response.rows[0];
  return newTask;
};

export const amendExistingTaskStatus: (
  task_id: string,
  newStatus: boolean,
) => Promise<InsertedTask> = async (task_id: string, newStatus: boolean) => {
  const response = await dbConnection.query(
    `
        UPDATE tasks SET status = $1 
        WHERE task_id = $2
        RETURNING *`,
    [newStatus, task_id],
  );

  const updatedTask = response.rows[0];

  if (updatedTask) {
    return updatedTask;
  } else {
    return Promise.reject({
      customErrStatusCode: 404,
      customErrMsg: "Error: Could not find what are looking for.",
    });
  }
};

export const removeTaskById: (task_id: string) => Promise<void> = async (
  task_id: string,
) => {
  const response = await dbConnection.query(
    `
        DELETE FROM tasks
        WHERE task_id = $1
        RETURNING *`,
    [task_id],
  );

  const deleteCount = response.rowCount;

  if (!deleteCount) {
    return Promise.reject({
      customErrStatusCode: 404,
      customErrMsg: "Error: Could not find what are looking for.",
    });
  }
};
