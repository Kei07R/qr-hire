import mongoose from "mongoose";

let isConnected = false;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Could not find MongoDB URI");
}

export async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect(MONGODB_URI as string);
    isConnected = true;
    console.log("Connected to DB");
  } catch (error) {
    console.error("ERROR: ", error);
    throw error;
  }
}
