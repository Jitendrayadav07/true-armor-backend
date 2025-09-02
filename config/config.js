require("dotenv").config();

module.exports = {
  development: {
    username: process.env.DB_DEV_USERNAME || "root",        
    password: process.env.DB_DEV_PASSWORD || "",
    database: process.env.DB_DEV_DATABASE || "true-armor",
    host: process.env.DB_DEV_HOST || "localhost",
    dialect: process.env.DB_DIALECT || "mysql",
    port: process.env.DB_DEV_PORT || 3306,
    logging: process.env.DB_LOGGING === 'true' || false,
  },
  production: {
    username: process.env.DB_PROD_USERNAME || 'root',
    password: process.env.DB_PROD_PASSWORD || '2Rl+V',
    database: process.env.DB_PROD_DATABASE || 'true-armor',
    host: process.env.DB_PROD_HOST || '34.100.132.137',
    dialect: process.env.DB_DIALECT || 'mysql',
    port: process.env.DB_PROD_PORT || 3306,
    logging: process.env.DB_LOGGING === 'true' || false,
  },
};
