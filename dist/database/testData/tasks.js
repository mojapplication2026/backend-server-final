"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tasks = void 0;
const date_fns_1 = require("date-fns");
exports.tasks = [
    {
        title: "Build Backend Server",
        status: true,
        description: "Complete the backend for the MOJ 2026 developer application.",
        due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
    },
    {
        title: "Build Frontend UI",
        status: true,
        description: "Complete the frontend for the MOJ 2026 developer application.",
        due_date: (0, date_fns_1.formatISO)(new Date(2026, 4, 28, 23, 59, 0)),
    },
];
//# sourceMappingURL=tasks.js.map