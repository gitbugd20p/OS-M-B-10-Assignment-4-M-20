const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        date: {
            type: String,
            required: true,
            trim: true,
        },
        time: {
            type: String,
            required: true,
            trim: true,
        },
        location: {
            type: String,
            required: true,
            trim: true,
        },
        organizationName: {
            type: String,
            required: true,
            trim: true,
        },
        eventBanner: {
            type: String,
            required: true,
            trim: true,
        },
    },
    { versionKey: false, timestamps: true }
);

const eventModel = mongoose.model("event", eventSchema);
module.exports = eventModel;
