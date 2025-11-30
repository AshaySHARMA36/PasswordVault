// src/lib/db.js
import mysql from "mysql2/promise";

let pool = null;

/**
 * Create (or return) a singleton pool.
 * This function reads process.env at call-time (not import-time), so call it AFTER dotenv.config().
 */
export function getDBPool() {
  if (pool) return pool;

  // Diagnostic log (DO NOT LOG PASSWORD in real logs)
  console.log("getDBPool() reading env:", {
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_NAME: process.env.DB_NAME,
    DB_PORT: process.env.DB_PORT,
  });

  // Basic validation
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_NAME) {
    throw new Error("Missing one of DB_HOST / DB_USER / DB_PASSWORD / DB_NAME in environment");
  }

  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: Number(process.env.DB_PORT) || 3306,
      waitForConnections: true,
      connectionLimit: Number(process.env.DB_CONN_LIMIT) || 10,
      queueLimit: 0,
    });

    console.log("✅ MySQL pool created (connectionLimit:", process.env.DB_CONN_LIMIT || 10, ")");
  } catch (err) {
    console.error("❌ Error creating MySQL pool:", err);
    throw err;
  }

  return pool;
}

export async function testDBConnection() {
  try {
    const p = getDBPool();
    const conn = await p.getConnection();
    await conn.ping();
    conn.release();
    console.log("🐬 MySQL connection successful!");
    return true;
  } catch (err) {
    console.error("❌ MySQL connection failed:", err);
    return false;
  }
}
