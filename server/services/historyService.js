const historyModel = require("../models/history");

// Save a new history 
const saveHistory = async ({ userId, url, issues, aiSolutions, score, responseTime }) => {
    const history = await historyModel.create({
        userId,
        url,
        issues,
        aiSolutions,
        score,
        responseTime
    });

    // Keep only the latest 20 entries per user
    const userHistoryCount = await historyModel.countDocuments({ userId });
    if (userHistoryCount > 20) {
        const excess = userHistoryCount - 20;
        const oldestEntries = await historyModel.find({ userId })
            .sort({ createdAt: 1 }) // oldest first
            .limit(excess)
            .select("_id");
        const idsToDelete = oldestEntries.map(h => h._id);
        await historyModel.deleteMany({ _id: { $in: idsToDelete } });
    }

    return history;
}

// Get all history entries of a user (latest first)
const getUserHistory = async (userId) => {
    return historyModel.find({ userId }).sort({ createdAt: -1 });
}

// Delete a single history entry (optional for user-controlled deletion)
const deleteHistoryEntry = async (historyId, userId) => {
    return historyModel.findOneAndDelete({ _id: historyId, userId });
};

module.exports = {
    saveHistory,
    getUserHistory,
    deleteHistoryEntry
};