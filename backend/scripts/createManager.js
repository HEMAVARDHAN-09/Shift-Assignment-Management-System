
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (question) =>
    new Promise((resolve) => rl.question(question, resolve));

const createManager = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const name = await ask("Enter Manager name: ");
        const email = (await ask("Enter Manager email: "))
            .trim()
            .toLowerCase();
        const password = await ask("Enter Manager password: ");

        if (!name.trim() || !email || password.length < 6) {
            throw new Error("Enter valid details. Password must be at least 6 characters.");
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            throw new Error("An account with this email already exists.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name: name.trim(),
            email,
            password: hashedPassword,
            role: "MANAGER"
        });

        console.log("Manager account created successfully!");

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
        rl.close();
    }
};

createManager();
