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

// Sync models with the database (create/alter FKs)
db.sequelize.sync({ alter: true });

// Use routes
app.use("/api", routes);

const PORT = process.env.PORT || 6000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
  
  // Start the agent scan cron job
  startAgentScanCron();
});
