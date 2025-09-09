require("dotenv").config();

module.exports = {
  development: {
    username: process.env.SUPABASE_DB_USER,        
    password: process.env.SUPABASE_DB_PASSWORD,
    database: process.env.SUPABASE_DB_NAME,
    host: process.env.SUPABASE_DB_HOST,
    dialect: "postgres",
    port: parseInt(process.env.SUPABASE_DB_PORT)
  },
  production: {
    username: process.env.SUPABASE_PROD_USERNAME,
    password: process.env.SUPABASE_PROD_PASSWORD,
    database: process.env.SUPABASE_PROD_DATABASE,
    host: process.env.SUPABASE_PROD_HOST,
    dialect: process.env.SUPABASE_DIALECT,
    port: parseInt(process.env.SUPABASE_PROD_PORT),
  },
};
