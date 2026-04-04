const express = require("express");
const { jwtMiddleware } = require("../services/jwt");
const { saveHistoryController, getHistoryController, deleteHistoryController } = require("../controllers/historyController");
const router = express.Router();

//Save history
router.post("/", jwtMiddleware, saveHistoryController);

//Get history
router.get("/", jwtMiddleware, getHistoryController);

// Delete history
router.delete("/:historyId", jwtMiddleware, deleteHistoryController);

module.exports = router;