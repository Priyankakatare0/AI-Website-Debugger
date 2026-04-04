const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const analyzeRoute = require("./routes/analyzeRoute");
const authRoutes = require("./routes/authRoutes");
const historyRoutes = require("./routes/historyRoutes");
require("dotenv").config();

const app = express();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.use(cors());
app.use(express.json());

app.use("/api", analyzeRoute);
app.use("/auth", authRoutes);
app.use("/history", historyRoutes);

app.get("/", (req, res) => {
    res.send("Smart Website Debugger API Running");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});