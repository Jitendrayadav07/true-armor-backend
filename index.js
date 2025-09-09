require('dotenv').config();
const https = require('https');
const fs = require('fs');
const express = require("express");
const app = express();
const formData = require("express-form-data");
const os = require("os");
const db = require("./config/db");
const cors = require("cors");
const path = require('path')
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

// Import routes
const routes = require("./routes");

// Import cron service
const { startAgentScanCron } = require("./services/agentScanCronService");

// Middleware to parse JSON and form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json({
  limit: "50mb",
}))

const options = {
  uploadDir: os.tmpdir(),
  autoClean: true
};

app.use(formData.parse(options));
app.use(formData.format());
app.use(formData.union());

app.use(cors({
  origin:"*",
}));
app.use(express.static('public'));

// Swagger Documentation
app.get('/api-docs/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpecs);
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "True Armor API Documentation",
  swaggerOptions: {
    url: '/api-docs/swagger.json',
    validatorUrl: null
  }
}));

// Sync models with the database (create/alter FKs)
db.sequelize.sync({ alter: true });

// Use routes
app.use("/api", routes);

const PORT = process.env.PORT || 3000;

// Error handling for uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}.`);
  console.log(`Local access: http://localhost:${PORT}/api-docs`);
  console.log(`Network access: http://10.240.1.38:${PORT}/api-docs`);
  
  // Start the agent scan cron job
  // startAgentScanCron();
});
