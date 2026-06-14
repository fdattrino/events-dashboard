const dotenv = require("dotenv");

dotenv.config();

function parseCorsOrigins(value) {
  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

const env = {
  port: Number(process.env.PORT) || 3001,
  corsOrigin,
  corsOrigins: parseCorsOrigins(corsOrigin),
  apiKey: process.env.API_KEY || "",
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || ""
};

module.exports = env;
