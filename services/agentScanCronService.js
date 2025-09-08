const cron = require("node-cron");
const { getPendingAgentScans, updateAgentScanStatus, shouldExecuteScan } = require("./agentScanService");
const { sendToQueue } = require("../utils/rabbitmq");

/**
 * Process pending agent scans and send them to RabbitMQ queue
 */
async function processPendingAgentScans() {
  try {
    console.log("🔄 Checking for pending agent scans...");
    
    const pendingScans = await getPendingAgentScans();
    
    if (pendingScans.length === 0) {
      console.log("✅ No pending agent scans found");
      return;
    }

    console.log(`📋 Found ${pendingScans.length} pending agent scans`);

    for (const scan of pendingScans) {
      try {
        // Double-check if scan should be executed now
        if (shouldExecuteScan(scan)) {
          console.log(`🚀 Executing agent scan ID: ${scan.id}`);
          
          // Send to RabbitMQ queue
          await sendToQueue("agent_scan_queue", scan);
          
          // Update status to executed
          await updateAgentScanStatus(scan.id, true);
          
          console.log(`✅ Agent scan ID: ${scan.id} sent to queue and marked as executed`);
        } else {
          console.log(`⏰ Agent scan ID: ${scan.id} not yet ready for execution`);
        }
      } catch (error) {
        console.error(`❌ Error processing agent scan ID: ${scan.id}`, error.message);
        // Continue with other scans even if one fails
      }
    }
  } catch (error) {
    console.error("❌ Error in processPendingAgentScans:", error.message);
  }
}

/**
 * Start the cron job for agent scans
 * Runs every minute to check for pending scans
 */
function startAgentScanCron() {
  console.log("⏰ Starting agent scan cron job...");
  
  // Run every minute: * * * * *
  const cronJob = cron.schedule("* * * * *", async () => {
    await processPendingAgentScans();
  }, {
    scheduled: false, // Don't start immediately
    timezone: "UTC"
  });

  // Start the cron job
  cronJob.start();
  
  console.log("✅ Agent scan cron job started - checking every minute");
  
  return cronJob;
}

/**
 * Stop the cron job
 * @param {Object} cronJob - The cron job instance to stop
 */
function stopAgentScanCron(cronJob) {
  if (cronJob) {
    cronJob.stop();
    console.log("🛑 Agent scan cron job stopped");
  }
}

/**
 * Manual trigger to process pending scans immediately
 * Useful for testing or manual execution
 */
async function triggerAgentScanProcessing() {
  console.log("🔧 Manual trigger: Processing pending agent scans...");
  await processPendingAgentScans();
}

module.exports = {
  startAgentScanCron,
  stopAgentScanCron,
  processPendingAgentScans,
  triggerAgentScanProcessing,
};
