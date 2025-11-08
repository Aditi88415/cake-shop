// server/config/db.js
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config(); // Load .env

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    console.error("❌ MONGO_URI is not defined in .env file");
    process.exit(1);
  }

  console.log("Connecting to MongoDB using URI:", mongoURI);

  try {
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

// Run connectDB if file is executed directly (for testing)
if (import.meta.url === `file://${process.argv[1]}`) {
  connectDB();
}

export default connectDB;
