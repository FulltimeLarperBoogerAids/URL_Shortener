import { pool } from "./PGWrapper.js";

pool.on("error", (err) => {
  console.error("Unexpected idle PostgreSQL client error:", err);
});
