const dotEnv = require("dotenv");
dotEnv.config();

// required modules
const express = require("express");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const hpp = require("hpp");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const router = require("./src/routes/api");

const app = express();

// security middlewares
app.use(cookieParser());
app.use(cors());
app.use(helmet());
app.use(mongoSanitize());
app.use(hpp());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb" }));

// database connect
let url = process.env.DB_URL;

let options = {
    user: process.env.DB_USER,
    pass: process.env.DB_PASSWORD,
    autoIndex: true,
    serverSelectionTimeoutMS: 50000,
};

mongoose
    .connect(url, options)
    .then(() => console.log("DB Connected successfully"))
    .catch((err) => console.log("DB connection error:", err));

let limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: "Too many request from this IP, please try again later.",
});
app.use(limiter);

// api end point
app.use("/api/v1", router);

app.use(express.static("client"));
app.use("/api/v1/get-file", express.static("uploads"));

module.exports = app;
