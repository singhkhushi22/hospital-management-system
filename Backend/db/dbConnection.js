const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://khushi:khushi@cluster0.z9fyjf2.mongodb.net/?appName=Cluster0", {
          
        });
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;
