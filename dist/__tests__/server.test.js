"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = __importDefault(require("../server"));
const connection_1 = __importDefault(require("../database/connection"));
const date_fns_1 = require("date-fns");
const tasks_1 = require("../database/testData/tasks");
const seed_1 = require("../database/seed");
const taskModels_1 = require("../models/taskModels");
afterAll(async () => {
    await connection_1.default.end();
});
beforeEach(async () => {
    await (0, seed_1.seed)(tasks_1.tasks);
});
describe("200: Api healthcheck test", () => {
    test("Should return a 200 status code and success message when hitting healthcheck endpoint for api", async () => {
        const response = await (0, supertest_1.default)(server_1.default).get("/api/healthcheck").expect(200);
        const healthcheckMsg = response.body.msg;
        expect(healthcheckMsg).toBe("Server is listening and excepting requests!");
    });
});
describe("Tasks - Integration Tests", () => {
    describe("200: GET", () => {
        test("Should return an array of existing tasks", async () => {
            const response = await (0, supertest_1.default)(server_1.default).get("/api/tasks").expect(200);
            const existingTasks = response.body.tasks;
            expect(existingTasks.length).toBe(2);
            existingTasks.forEach((task) => {
                expect(task).toMatchObject({
                    title: expect.any(String),
                    description: expect.toBeOneOf([expect.any(String), null]),
                    status: expect.any(Boolean),
                    due_date: expect.any(String),
                });
            });
        });
        test("should return a specific task when provided a task_id", async () => {
            const response = await (0, supertest_1.default)(server_1.default).get("/api/tasks/1").expect(200);
            const existingTask = response.body.task;
            expect(existingTask).toHaveProperty("task_id", 1);
            expect(existingTask).toHaveProperty("title", "Build Backend Server");
            expect(existingTask).toHaveProperty("description", "Complete the backend for the MOJ 2026 developer application.");
            expect(existingTask).toHaveProperty("status", true);
            expect(existingTask).toHaveProperty("due_date", "2026-05-28T22:59:00.000Z");
        });
        describe("ERRORS", () => {
            test("should return a 400 status code and message when passed a task_id that is an invalid data type", async () => {
                const response = await (0, supertest_1.default)(server_1.default)
                    .get("/api/tasks/invalid")
                    .expect(400);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Invalid data_type provided.");
            });
            test("should return a 404 status code and message when passed a task_id that is valid but does not exist", async () => {
                const response = await (0, supertest_1.default)(server_1.default)
                    .get("/api/tasks/10000")
                    .expect(404);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Could not find what are looking for.");
            });
        });
    });
    describe("201: POST", () => {
        test("should create a new task with a description", async () => {
            const testTask = {
                title: "API endpoint documentation",
                description: "Make wonderful well worded and clear endpoint documentation for api",
                status: true,
                due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
            };
            const response = await (0, supertest_1.default)(server_1.default)
                .post("/api/tasks")
                .send(testTask)
                .expect(201);
            const newTask = response.body.task;
            console.log(newTask);
            expect(newTask).toHaveProperty("task_id", 3);
            expect(newTask).toHaveProperty("title", "API endpoint documentation");
            expect(newTask).toHaveProperty("description", "Make wonderful well worded and clear endpoint documentation for api");
            expect(newTask).toHaveProperty("status", true);
            expect(newTask).toHaveProperty("due_date", "2026-05-28T22:59:00.000Z");
        });
        test("should create a new task without a description", async () => {
            const testTask = {
                title: "API endpoint documentation",
                status: true,
                due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
            };
            const response = await (0, supertest_1.default)(server_1.default)
                .post("/api/tasks")
                .send(testTask)
                .expect(201);
            const newTask = response.body.task;
            expect(newTask).toHaveProperty("task_id", 3);
            expect(newTask).toHaveProperty("title", "API endpoint documentation");
            expect(newTask).toHaveProperty("description", null);
            expect(newTask).toHaveProperty("status", true);
            expect(newTask).toHaveProperty("due_date", "2026-05-28T22:59:00.000Z");
        });
        describe("ERRORS", () => {
            describe("Missing Properties", () => {
                test("should return a 400 error and message when there is no title property provided on request body", async () => {
                    const testTask = {
                        description: "This task is malformed.",
                        status: true,
                        due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
                    };
                    const response = await (0, supertest_1.default)(server_1.default)
                        .post("/api/tasks")
                        .send(testTask)
                        .expect(400);
                    const errorMsg = response.body.msg;
                    expect(errorMsg).toBe("Error: Malformed request body - You have provided null where values are expected.");
                });
                test("should return a 400 error and message when there is no status property provided on request body", async () => {
                    const testTask = {
                        title: "Error Test",
                        description: "This task is malformed.",
                        due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
                    };
                    const response = await (0, supertest_1.default)(server_1.default)
                        .post("/api/tasks")
                        .send(testTask)
                        .expect(400);
                    const errorMsg = response.body.msg;
                    expect(errorMsg).toBe("Error: Malformed request body - You have provided null where values are expected.");
                });
                test("should return a 400 error and message when there is no dueDate property provided on request body", async () => {
                    const testTask = {
                        title: "Error Test",
                        description: "This task is malformed.",
                        status: true,
                    };
                    const response = await (0, supertest_1.default)(server_1.default)
                        .post("/api/tasks")
                        .send(testTask)
                        .expect(400);
                    const errorMsg = response.body.msg;
                    expect(errorMsg).toBe("Error: Malformed request body - You have provided null where values are expected.");
                });
            });
            describe("Invalid Property Types", () => {
                test("should return a 400 error and message when an invalid type is provided for the status property ", async () => {
                    const testTask = {
                        title: "Error Test",
                        description: "This task is malformed.",
                        status: 34,
                        due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
                    };
                    const response = await (0, supertest_1.default)(server_1.default)
                        .post("/api/tasks")
                        .send(testTask)
                        .expect(400);
                    const errorMsg = response.body.msg;
                    expect(errorMsg).toBe("Error: Invalid data_type provided.");
                });
                test("should return a 400 error and message when an invalid type is provided for the dueDate property", async () => {
                    const testTask = {
                        title: "Error Test",
                        description: "This task is malformed.",
                        status: true,
                        due_date: true,
                    };
                    const response = await (0, supertest_1.default)(server_1.default)
                        .post("/api/tasks")
                        .send(testTask)
                        .expect(400);
                    const errorMsg = response.body.msg;
                    expect(errorMsg).toBe("Error: Invalid data_type provided.");
                });
            });
        });
    });
    describe("200: PATCH", () => {
        test("should update the status property of an existing task", async () => {
            const originalTask = await (0, taskModels_1.fetchTaskById)("1");
            expect(originalTask.status).toBeTruthy();
            const patchBody = {
                status: false,
            };
            const response = await (0, supertest_1.default)(server_1.default)
                .patch("/api/tasks/1")
                .send(patchBody)
                .expect(200);
            const updatedTask = response.body.task;
            expect(updatedTask.status).toBeFalsy();
        });
        describe("ERRORS", () => {
            test("should return a 400 error and message when an invalid type is provided for the status property", async () => {
                const patchBody = {
                    status: "hello",
                };
                const response = await (0, supertest_1.default)(server_1.default)
                    .patch("/api/tasks/1")
                    .send(patchBody)
                    .expect(400);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Invalid data_type provided.");
            });
            test("should return a 400 error and message when request body contains any properties other than status", async () => {
                const patchBody = {
                    status: false,
                    invalid: true,
                };
                const response = await (0, supertest_1.default)(server_1.default)
                    .patch("/api/tasks/1")
                    .send(patchBody)
                    .expect(400);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Invalid request body properties.");
            });
            test("should return a 404 error and message when task id is valid but is none existant", async () => {
                const patchBody = {
                    status: false,
                };
                const response = await (0, supertest_1.default)(server_1.default)
                    .patch("/api/tasks/10000")
                    .send(patchBody)
                    .expect(404);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Could not find what are looking for.");
            });
            test("should return a 400 error and message when task id is an invalid type", async () => {
                const patchBody = {
                    status: false,
                };
                const response = await (0, supertest_1.default)(server_1.default)
                    .patch("/api/tasks/invalid")
                    .send(patchBody)
                    .expect(400);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Invalid data_type provided.");
            });
        });
    });
    describe("204: DELETE", () => {
        test("should return a 204 status code and delete a task when provided a corresponding task id", async () => {
            const currentTasks = await (0, taskModels_1.fetchCurrentTasks)();
            expect(currentTasks).toHaveLength(2);
            expect(currentTasks[0]?.task_id).toBe(1);
            await (0, supertest_1.default)(server_1.default).delete("/api/tasks/1").expect(204);
            const updatedTasks = await (0, taskModels_1.fetchCurrentTasks)();
            expect(updatedTasks).toHaveLength(1);
            expect(updatedTasks[0]?.task_id).toBe(2);
        });
        describe("ERRORS", () => {
            test("should return a 400 error and message when task id is an invalid type", async () => {
                const response = await (0, supertest_1.default)(server_1.default)
                    .delete("/api/tasks/invalid")
                    .expect(400);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Invalid data_type provided.");
            });
            test("should return a 404 error and message when task id is valid but is none existant", async () => {
                const response = await (0, supertest_1.default)(server_1.default)
                    .delete("/api/tasks/10000")
                    .expect(404);
                const errorMsg = response.body.msg;
                expect(errorMsg).toBe("Error: Could not find what are looking for.");
            });
        });
    });
});
//# sourceMappingURL=server.test.js.map