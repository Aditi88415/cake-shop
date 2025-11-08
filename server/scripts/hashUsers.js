import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import connectDB from "../config/db.js";

dotenv.config();
connectDB();

const hashUsers = async () => {
  try {
    const users = await User.find();

    for (let user of users) {
      // Skip already hashed passwords (if needed)
      if (!user.password.startsWith("$2a$")) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
        await user.save();
        console.log(`Password hashed for ${user.email}`);
      }
    }

    console.log("All users updated!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

hashUsers();
