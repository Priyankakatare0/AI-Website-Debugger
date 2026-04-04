const { saveHistory, getUserHistory, deleteHistoryEntry } = require("../services/historyService");

// Save a new history entry
const saveHistoryController = async (req, res) => {
    try {
        const userId = req.user.id; // from JWT middleware
        const { url, issues, aiSolutions, score, responseTime } = req.body;

        const history = await saveHistory({ userId, url, issues, aiSolutions, score, responseTime });

        return res.status(201).json({ message: "History saved", history });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to save history", error: err.message });
    }
};

// Get all history of a user
const getHistoryController = async (req, res) => {
    try {
        const userId = req.user.id;

        const history = await getUserHistory(userId);

        return res.status(200).json({ history });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to fetch history", error: err.message });
    }
};

// Delete a single history entry (optional)
const deleteHistoryController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { historyId } = req.params;

        const deleted = await deleteHistoryEntry(historyId, userId);

        if (!deleted) return res.status(404).json({ message: "History entry not found" });

        return res.status(200).json({ message: "History entry deleted", deleted });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to delete history", error: err.message });
    }
};

module.exports = {
    saveHistoryController,
    getHistoryController,
    deleteHistoryController
};