import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connString = process.env.MONGODB_URI;
    
    if (!connString || connString.trim() === "" || connString.includes("YOUR_") || connString.includes("<PASSWORD>")) {
      console.warn("⚠️ MONGODB_URI is not set or contains placeholders.");
      console.log("👉 ACTION REQUIRED: Go to Settings (gear icon) -> Secrets and add MONGODB_URI with your real password (no < > brackets).");
      return;
    }

    if (connString.includes("<") || connString.includes(">")) {
      console.warn("⚠️ Your MONGODB_URI contains '<' or '>'. This usually means you left the brackets around your password. Please remove them in Settings -> Secrets.");
    }

    // Safely log the connection string (masking password)
    try {
      const masked = connString.replace(/:([^@]+)@/, ":****@");
      console.log(`📡 Using connection string: ${masked}`);
    } catch (e) {
      console.log("📡 Using MONGODB_URI from environment secrets.");
    }

    console.log("⏳ Attempting to connect to MongoDB...");
    const conn = await mongoose.connect(connString, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error("--- ACTION REQUIRED ---");
    console.error("1. IP WHITELISTING (Most Common):");
    console.error("   Go to MongoDB Atlas -> Network Access -> Add IP Address -> Select 'Allow Access From Anywhere' (0.0.0.0/0).");
    console.error("   Without this, the AI Studio environment cannot reach your database.");
    console.error("2. AUTHENTICATION:");
    console.error("   Check your password in the MONGODB_URI. Make sure you REMOVED the < > symbols.");
    console.error("   Correct format: mongodb+srv://user:password123@cluster...");
    console.error("3. SPECIAL CHARACTERS:");
    console.error("   If your password has @, :, / or +, it MUST be URL encoded (e.g. @ is %40).");
    console.error("------------------------");
  }
};

export default connectDB;
