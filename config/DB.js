import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODBURI);
    console.log("MongoDB successfully connected");
  } catch (error) {
    console.log("This error is coming connectDB, error:", error);
  }
};
