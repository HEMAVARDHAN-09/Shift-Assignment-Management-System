
const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        departmentCode: {
            type: String,
            required: true,
            trim: true
        },

        branch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branch",
            required: true
        }
    },
    {
        timestamps: true
    }
);

departmentSchema.index(
    { departmentCode: 1, branch: 1 },
    { unique: true }
);

module.exports = mongoose.model("Department", departmentSchema);
