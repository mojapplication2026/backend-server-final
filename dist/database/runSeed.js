"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seed_1 = require("../database/seed");
const tasks_1 = require("../database/testData/tasks");
const runSeed = async () => {
    await (0, seed_1.seed)(tasks_1.tasks);
    console.log("Database seeded successfully!");
};
runSeed();
//# sourceMappingURL=runSeed.js.map