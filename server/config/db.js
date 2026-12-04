
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("\n===== MONGODB DIAGNOSTICS =====");
    console.error("Main error:", error.message);
    console.error("Error name:", error.name);

    const servers = error.reason?.servers;

    if (servers) {
      for (const [address, server] of servers) {
        console.error("\nServer:", address);
        console.error("Server type:", server.type);
        console.error(
          "Server error:",
          server.error?.message || "No individual error recorded"
        );
      }
    }

    console.error("\n===== END DIAGNOSTICS =====");

    process.exit(1);
  }
};

module.exports = connectDB;
