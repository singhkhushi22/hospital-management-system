const express = require("express");
const cors = require("cors");
const connectDB = require("./db/dbConnection");

const authRoutes = require("./Routes/auth");
const doctorRoutes = require("./Routes/doctorRoutes");
const pharmacistRoutes = require("./Routes/pharmacistRoutes");
const appointmentRoutes = require("./Routes/appointmentRoutes"); // ✅ Add this

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB
connectDB();

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/pharmacists", pharmacistRoutes);
app.use("/api/appointments", appointmentRoutes); // ✅ Register appointments route

// TEST
app.get("/", (req, res) => {
    res.send("Server is running...");
});

// START
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
