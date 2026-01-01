const User = require("../models/User");
const Hospital = require("../models/Hospital");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// Helper: Generate Token
const generateToken = (id, type) => {
    return jwt.sign({ id, type }, JWT_SECRET, { expiresIn: "1d" });
};

// SIGNUP
exports.signup = async (req, res) => {
    try {
        const { name, email, password, type } = req.body;

        if (!name || !email || !password || !type) {
            return res.status(400).json({ success: false, msg: "All fields are required" });
        }

        // Case-insensitive type check
        const typeLower = type.toLowerCase();
        if (typeLower !== "patient" && typeLower !== "hospital") {
            return res.status(400).json({ success: false, msg: "Type must be 'patient' or 'hospital'" });
        }

        // Select correct collection
        const Model = typeLower === "patient" ? User : Hospital;

        // Check if email already exists
        const existing = await Model.findOne({ email });
        if (existing) {
            return res.status(400).json({ success: false, msg: "Email already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user/hospital
        const newEntry = new Model({
            name,
            email,
            password: hashedPassword,
            type: typeLower
        });

        await newEntry.save();

        // Generate JWT token
        const token = generateToken(newEntry._id, typeLower);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: newEntry._id,
                name,
                email,
                type: typeLower
            }
        });

    } catch (err) {
        console.error("SIGNUP ERROR:", err);
        res.status(500).json({ success: false, msg: "Server error" });
    }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const { email, password, type } = req.body;

        if (!email || !password || !type) {
            return res.status(400).json({ success: false, msg: "All fields are required" });
        }

        const typeLower = type.toLowerCase();
        if (typeLower !== "patient" && typeLower !== "hospital") {
            return res.status(400).json({ success: false, msg: "Type must be 'patient' or 'hospital'" });
        }

        // Select correct collection
        const Model = typeLower === "patient" ? User : Hospital;
        const account = await Model.findOne({ email });

        if (!account) {
            return res.status(400).json({ success: false, msg: "Invalid email or password" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, account.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, msg: "Invalid email or password" });
        }

        // Generate token
        const token = generateToken(account._id, typeLower);

        res.json({
            success: true,
            token,
            user: {
                id: account._id,
                name: account.name,
                email,
                type: typeLower
            }
        });

    } catch (err) {
        console.error("LOGIN ERROR:", err);
        res.status(500).json({ success: false, msg: "Server error" });
    }
};
