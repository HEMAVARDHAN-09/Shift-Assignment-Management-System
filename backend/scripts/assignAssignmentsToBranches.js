const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");

const Assignment = require("../models/Assignment");
const Branch = require("../models/Branch");
dotenv.config();

const verifyAssignments = async () => {
    try {
        await connectDB();

        const assignments = await Assignment.find()
            .select("staff branch shift")
            .populate("branch", "name branchCode");

        console.log("\nASSIGNMENT BRANCH VERIFICATION\n");

        assignments.forEach((item, index) => {
            console.log({
                assignment: index + 1,
                staff: item.staff.toString(),
                branch: item.branch
                    ? item.branch.name
                    : "BRANCH NOT FOUND",
                branchCode: item.branch
                    ? item.branch.branchCode
                    : "N/A"
            });
        });

        console.log(`\nTotal assignments: ${assignments.length}`);

    } catch (error) {
        console.error("Verification failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

verifyAssignments();