import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/subscriptiondb");
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("DB Connection Error:", error.message);
  }
};

export default connectDB;
