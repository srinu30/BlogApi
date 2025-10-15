import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("🧠 MONGO_URI value:", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
};

export default connectDB;
