
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Branch = require("../models/Branch");

dotenv.config();

const branches = [
    {
        name: "Chennai Branch",
        city: "Chennai",
        branchCode: "CHN",
        address: "Chennai, Tamil Nadu"
    },
    {
        name: "Bangalore Branch",
        city: "Bangalore",
        branchCode: "BLR",
        address: "Bangalore, Karnataka"
    },
    {
        name: "Hyderabad Branch",
        city: "Hyderabad",
        branchCode: "HYD",
        address: "Hyderabad, Telangana"
    },
    {
        name: "Mumbai Branch",
        city: "Mumbai",
        branchCode: "MUM",
        address: "Mumbai, Maharashtra"
    },
    {
        name: "Delhi Branch",
        city: "Delhi",
        branchCode: "DEL",
        address: "Delhi, India"
    }
];

const seedBranches = async () => {
    try {
        await connectDB();

        for (const branch of branches) {
            await Branch.findOneAndUpdate(
                { branchCode: branch.branchCode },
                branch,
                { upsert: true, new: true, runValidators: true }
            );
        }

        console.log("Five branches added successfully!");

    } catch (error) {
        console.error("Branch seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedBranches();
