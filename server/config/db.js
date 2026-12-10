import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import mongoose from "mongoose";

const RETRY_MS = 5000;

export const isDbReady = () => mongoose.connection.readyState === 1;

// Keeps trying instead of process.exit(1): a temporary DNS/Atlas problem
// should not put the host into a crash-restart loop.
const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is not set. Add it to server/.env (or your host's environment settings).");
    return;
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    console.error(`Retrying in ${RETRY_MS / 1000}s...`);
    setTimeout(connectDB, RETRY_MS);
  }
};

export default connectDB;
