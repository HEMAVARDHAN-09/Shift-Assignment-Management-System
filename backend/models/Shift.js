
const mongoose = require("mongoose");

const shiftSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            default: ""
        },

        startAt: {
            type: Date,
            required: true
        },

        endAt: {
            type: Date,
            required: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        branch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branch",
            default: null
        },

        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Department",
            default: null
        }
    },
    {
        timestamps: true
    }
);

shiftSchema.pre("validate", function () {
    if (this.startAt && this.endAt && this.endAt <= this.startAt) {
        this.invalidate("endAt", "Shift end time must be after start time.");
    }
});

module.exports = mongoose.model("Shift", shiftSchema);
