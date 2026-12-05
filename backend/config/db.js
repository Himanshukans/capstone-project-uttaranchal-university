import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongoDB connected successfully");
  } catch (error) {
    console.error("Error connecting to mongoDB:", error);
    process.exit(1); // Exit the process with failure
  }
};

export default connectDB;
