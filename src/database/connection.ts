import { Pool } from "pg";
import { config } from "dotenv";

const env = process.env.NODE_ENV || "production";

config({ path: __dirname + `/../../.env.${env}` });

const dbConnection = new Pool();

if (!process.env.PGDATABASE) {
  throw new Error("PGDATABASE Variable not set!");
}

export default dbConnection;
