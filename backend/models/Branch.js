
const mongoose = require("mongoose");

const branchSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        city: {
            type: String,
            required: true,
            trim: true
        },

        branchCode: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        address: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Branch", branchSchema);
