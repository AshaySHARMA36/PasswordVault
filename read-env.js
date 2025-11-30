// read-env.js
import fs from "fs";
import dotenv from "dotenv";

const raw = fs.readFileSync(".env.local");
console.log("RAW .env.local (escaped):", JSON.stringify(raw.toString()));
// parse with dotenv and print resulting process.env values we care about
const parsed = dotenv.parse(raw);
console.log("dotenv.parse() =>", parsed);

dotenv.config({ path: ".env.local" });
console.log("process.env snapshot:", {
  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD ? "[SET]" : process.env.DB_PASSWORD, // avoid printing secret
  DB_NAME: process.env.DB_NAME,
  DB_PORT: process.env.DB_PORT,
});
