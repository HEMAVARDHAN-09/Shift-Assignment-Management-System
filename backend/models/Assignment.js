
const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
    {
        staff: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        shift: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Shift",
            required: true
        },

        assignedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        branch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branch",
            default: null
        },

        startAt: {
            type: Date,
            required: true
        },

        endAt: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["ASSIGNED", "CANCELLED"],
            default: "ASSIGNED"
        }
    },
    {
        timestamps: true
    }
);

assignmentSchema.index({ staff: 1, startAt: 1, endAt: 1 });

module.exports = mongoose.model("Assignment", assignmentSchema);
