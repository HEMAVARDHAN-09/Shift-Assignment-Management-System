
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Branch = require("../models/Branch");
const Department = require("../models/Department");

dotenv.config();

const departments = [
    { name: "IT", departmentCode: "IT" },
    { name: "HR", departmentCode: "HR" },
    { name: "Operations", departmentCode: "OPS" },
    { name: "Sales", departmentCode: "SALES" }
];

const seedDepartments = async () => {
    try {
        await connectDB();

        const branches = await Branch.find();

        if (branches.length !== 5) {
            throw new Error(`Expected 5 branches, found ${branches.length}`);
        }

        for (const branch of branches) {
            for (const department of departments) {
                await Department.findOneAndUpdate(
                    {
                        departmentCode: department.departmentCode,
                        branch: branch._id
                    },
                    {
                        ...department,
                        branch: branch._id
                    },
                    {
                        upsert: true,
                        returnDocument: "after",
                        runValidators: true
                    }
                );
            }
        }

        console.log("20 departments added successfully!");
    } catch (error) {
        console.error("Department seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedDepartments();
