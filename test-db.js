// test-db.js
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { testDBConnection } from "./src/lib/db.js";

(async () => {
  console.log("🔍 ENV CHECK (from process.env):", {
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_NAME: process.env.DB_NAME,
    DB_PORT: process.env.DB_PORT,
    // DO NOT print DB_PASSWORD
  });

  console.log("🔍 Testing MySQL connection...");
  const ok = await testDBConnection();
  process.exit(ok ? 0 : 1);
})();
