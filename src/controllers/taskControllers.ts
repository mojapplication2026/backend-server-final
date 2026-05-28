import { RequestHandler } from "express";
import {
  amendExistingTaskStatus,
  createNewTask,
  fetchCurrentTasks,
  fetchTaskById,
  removeTaskById,
} from "../models/taskModels";
import { Task } from "../types";

export const getCurrentTasks: RequestHandler = async (req, res, next) => {
  try {
    const currentTasks = await fetchCurrentTasks();
    res.status(200).send({ tasks: currentTasks });
  } catch (error) {
    next(error);
  }
};

export const getTaskById: RequestHandler = async (req, res, next) => {
  try {
    const taskId = req.params.task_id;

    if (!Array.isArray(taskId) && taskId) {
      const fetchedTask = await fetchTaskById(taskId);
      res.status(200).send({ task: fetchedTask });
    }
  } catch (error) {
    next(error);
  }
};

export const postNewTask: RequestHandler = async (req, res, next) => {
  try {
    const newTask: Task = req.body;
    const insertedTask = await createNewTask(newTask);

    res.status(201).send({ task: insertedTask });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

export const updateExistingTaskStatus: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const taskId = req.params.task_id;
    const newStatus: boolean = req.body.status;

    const propertyWhiteList = ["status"];
    const existingRequestBodyProperties: string[] = Object.keys(req.body);

    for (const property of existingRequestBodyProperties) {
      if (!propertyWhiteList.includes(property)) {
        await Promise.reject({
          customErrStatusCode: 400,
          customErrMsg: "Error: Invalid request body properties.",
        });
      }
    }

    if (!Array.isArray(taskId) && taskId) {
      const updatedTask = await amendExistingTaskStatus(taskId, newStatus);
      res.status(200).send({
        task: updatedTask,
      });
    }
  } catch (error) {
    next(error);
  }
};

export const deleteTaskById: RequestHandler = async (req, res, next) => {
  try {
    const taskId = req.params.task_id;

    if (!Array.isArray(taskId) && taskId) {
      await removeTaskById(taskId);
      res.status(204).send();
    }
  } catch (error) {
    next(error);
  }
};
