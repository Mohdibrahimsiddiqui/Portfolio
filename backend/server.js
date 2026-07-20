 const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const Contact = require("./model/contact");

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB Connection
async function main() {
   await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ MongoDB Connected");
}


main().catch((err) => console.log(err));

// Home Route
app.get("/", (req, res) => {
    res.send("Contact Form Backend is Live 🚀");
});

// Contact Route
app.post("/contact", async (req, res) => {
    try {
        const { firstName, lastName, email, phoneNumber, message } = req.body;

        const newContact = new Contact({
            firstName,
            lastName,
            email,
            phoneNumber,
            message,
        });

        await newContact.save();

        console.log("New Contact:", newContact);

        res.json({
            success: true,
            message: "Message sent successfully!",
        });
    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: "Something went wrong!",
        });
    }
});

// Start Server
app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});