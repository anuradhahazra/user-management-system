require("dotenv").config();
require("./config/db");

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const userRoutes = require("./routes/userRoutes");
const { notFound, errorHandler } = require("./middlewares/errorHandler");
const { sendResponse } = require("./utils/response");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  return sendResponse(res, 200, true, "User Management API is running", null);
});

app.use("/users", userRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
