"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTaskById = exports.updateExistingTaskStatus = exports.postNewTask = exports.getTaskById = exports.getCurrentTasks = void 0;
const taskModels_1 = require("../models/taskModels");
const getCurrentTasks = async (req, res, next) => {
    try {
        const currentTasks = await (0, taskModels_1.fetchCurrentTasks)();
        res.status(200).send({ tasks: currentTasks });
    }
    catch (error) {
        next(error);
    }
};
exports.getCurrentTasks = getCurrentTasks;
const getTaskById = async (req, res, next) => {
    try {
        const taskId = req.params.task_id;
        if (!Array.isArray(taskId) && taskId) {
            const fetchedTask = await (0, taskModels_1.fetchTaskById)(taskId);
            res.status(200).send({ task: fetchedTask });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.getTaskById = getTaskById;
const postNewTask = async (req, res, next) => {
    try {
        const newTask = req.body;
        const insertedTask = await (0, taskModels_1.createNewTask)(newTask);
        res.status(201).send({ task: insertedTask });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.postNewTask = postNewTask;
const updateExistingTaskStatus = async (req, res, next) => {
    try {
        const taskId = req.params.task_id;
        const newStatus = req.body.status;
        const propertyWhiteList = ["status"];
        const existingRequestBodyProperties = Object.keys(req.body);
        for (const property of existingRequestBodyProperties) {
            if (!propertyWhiteList.includes(property)) {
                await Promise.reject({
                    customErrStatusCode: 400,
                    customErrMsg: "Error: Invalid request body properties.",
                });
            }
        }
        if (!Array.isArray(taskId) && taskId) {
            const updatedTask = await (0, taskModels_1.amendExistingTaskStatus)(taskId, newStatus);
            res.status(200).send({
                task: updatedTask,
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.updateExistingTaskStatus = updateExistingTaskStatus;
const deleteTaskById = async (req, res, next) => {
    try {
        const taskId = req.params.task_id;
        if (!Array.isArray(taskId) && taskId) {
            await (0, taskModels_1.removeTaskById)(taskId);
            res.status(204).send();
        }
    }
    catch (error) {
        next(error);
    }
};
exports.deleteTaskById = deleteTaskById;
//# sourceMappingURL=taskControllers.js.map