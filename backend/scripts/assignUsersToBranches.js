
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");

const User = require("../models/User");
const Branch = require("../models/Branch");
const Department = require("../models/Department");

dotenv.config();

const userAssignments = [
    {
        email: "honeyvarun0907@gmail.com",
        branchCode: "CHN",
        departmentCode: "IT"
    },
    {
        email: "hemavardhanreddy09@gmail.com",
        branchCode: "CHN",
        departmentCode: "IT"
    },
    {
        email: "rishi2max@gmail.com",
        branchCode: "BLR",
        departmentCode: "OPS"
    },
    {
        email: "staff1@example.com",
        branchCode: "HYD",
        departmentCode: "HR"
    }
];

const assignUsers = async () => {
    try {
        await connectDB();

        for (const item of userAssignments) {
            const user = await User.findOne({ email: item.email });

            if (!user) {
                console.log(`User not found: ${item.email}`);
                continue;
            }

            const branch = await Branch.findOne({
                branchCode: item.branchCode
            });

            if (!branch) {
                throw new Error(`Branch not found: ${item.branchCode}`);
            }

            const department = await Department.findOne({
                departmentCode: item.departmentCode,
                branch: branch._id
            });

            if (!department) {
                throw new Error(
                    `Department ${item.departmentCode} not found in ${item.branchCode}`
                );
            }

            user.branch = branch._id;
            user.department = department._id;

            await user.save();

            console.log(
                `${user.name} assigned to ${branch.name} - ${department.name}`
            );
        }

        console.log("User branch assignments completed!");

    } catch (error) {
        console.error("User assignment failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

assignUsers();
