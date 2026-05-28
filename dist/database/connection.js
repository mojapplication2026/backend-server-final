"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const dotenv_1 = require("dotenv");
const env = process.env.NODE_ENV || "production";
(0, dotenv_1.config)({ path: __dirname + `/../../.env.${env}` });
const dbConnection = new pg_1.Pool();
if (!process.env.PGDATABASE) {
    throw new Error("PGDATABASE Variable not set!");
}
exports.default = dbConnection;
//# sourceMappingURL=connection.js.map