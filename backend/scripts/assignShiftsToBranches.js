const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");

const Shift = require("../models/Shift");
const Branch = require("../models/Branch");
const Department = require("../models/Department");

dotenv.config();

const assignShifts = async () => {
    try {
        await connectDB();

        const branch = await Branch.findOne({ branchCode: "CHN" });

        if (!branch) {
            throw new Error("Chennai branch not found");
        }

        const department = await Department.findOne({
            departmentCode: "IT",
            branch: branch._id
        });

        if (!department) {
            throw new Error("IT department not found in Chennai branch");
        }

        const result = await Shift.updateMany(
            {},
            {
                $set: {
                    branch: branch._id,
                    department: department._id
                }
            }
        );

        console.log(`${result.modifiedCount} shifts connected successfully!`);
        console.log("Branch: Chennai Branch");
        console.log("Department: IT");

    } catch (error) {
        console.error("Shift migration failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

assignShifts();