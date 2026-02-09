import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
    if(isConnected) return;

    await mongoose.connect(process.env.MONGO_DB_URI!);
    isConnected = true;
    console.log("Connected to DB");
}