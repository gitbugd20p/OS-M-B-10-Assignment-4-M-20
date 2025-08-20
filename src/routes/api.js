const express = require("express");
const userController = require("../controllers/userController.js");
const eventController = require("../controllers/eventController.js");
const { authVerification } = require("../middlewares/authVerification.js");
let router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        data: "Hello",
    });
});

// user routes
router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/logout", authVerification, userController.logout);
router.get("/user-profile", authVerification, userController.getUser);
router.put("/update-profile", authVerification, userController.updateUser);

// event routes
router.get("/events", eventController.getAllEvents);
router.post("/create-event", authVerification, eventController.createEvent);
router.get("/event/:id", authVerification, eventController.getEventById);
router.put("/update-event/:id", authVerification, eventController.updateEvent);
router.delete(
    "/delete-event/:id",
    authVerification,
    eventController.deleteEvent
);

module.exports = router;
