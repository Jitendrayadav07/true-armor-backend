const amqp = require("amqplib");

let connection;
let channel;
let isConnecting = false;
const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost";

async function connectRabbitMQ() {
  if (isConnecting) return;
  isConnecting = true;

  try {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    console.log("✅ RabbitMQ connected");

    connection.on("error", (err) => {
      console.error("❌ RabbitMQ connection error:", err.message);
      reconnect();
    });

    connection.on("close", () => {
      console.error("❌ RabbitMQ connection closed. Reconnecting...");
      reconnect();
    });

    isConnecting = false;
    return channel;
  } catch (error) {
    console.error("❌ RabbitMQ connection failed:", error.message);
    isConnecting = false;

    // Retry after delay
    setTimeout(connectRabbitMQ, 5000);
  }
}

async function reconnect() {
  channel = null;
  connection = null;
  await new Promise((res) => setTimeout(res, 5000));
  return connectRabbitMQ();
}

async function getChannel() {
  if (!channel) {
    await connectRabbitMQ();
  }
  return channel;
}

async function sendToQueue(queueName, message) {
  try {
    const ch = await getChannel();
    await ch.assertQueue(queueName, { durable: true });
    ch.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });
    console.log(`📤 Message sent to [${queueName}]`, message);
  } catch (err) {
    console.error("❌ Failed to send message:", err.message);
  }
}

module.exports = { connectRabbitMQ, sendToQueue };
