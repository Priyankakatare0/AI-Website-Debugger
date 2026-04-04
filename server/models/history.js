const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    url: {
        type: String,
        required: true
    },
    issues: {
        type: [String],
        default: []
    },
    aiSolutions: {
        type: Object,
        default: {}
    },
    score: {
        type: Number,
        default: 0
    },
    responseTime: {
        type: String
    }
},{timestamps: true});

historySchema.index({ createdAt: 1}, {expireAfterSeconds: 15 * 24 * 60 * 60});

const historyModel = mongoose.model("History", historySchema);
module.exports = historyModel;