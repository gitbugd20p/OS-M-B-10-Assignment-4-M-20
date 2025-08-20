const eventModel = require("../models/eventModel.js");

exports.createEvent = async (req, res) => {
    try {
        const {
            title,
            description,
            date,
            time,
            location,
            organizationName,
            eventBanner,
        } = req.body;

        const newEvent = await eventModel.create({
            title,
            description,
            date,
            time,
            location,
            organizationName,
            eventBanner,
        });

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: newEvent,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.getAllEvents = async (req, res) => {
    try {
        const events = await eventModel.find();
        res.status(200).json({
            success: true,
            message: "All events retrieved successfully",
            data: events,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await eventModel.findById(id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: event,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const updatedEvent = await eventModel.findByIdAndUpdate(
            id,
            updatedData,
            { new: true }
        );

        if (!updatedEvent) {
            return res.status(404).json({
                success: false,
                message: "Event not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: updatedEvent,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedEvent = await eventModel.findByIdAndDelete(id);

        if (!deletedEvent) {
            return res.status(404).json({
                success: false,
                message: "Event not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: deletedEvent,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.toString(),
            message: "Something went wrong!",
        });
    }
};
