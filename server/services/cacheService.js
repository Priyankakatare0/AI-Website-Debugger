const NodeCache = require("node-cache");

const cache = new NodeCache({
    stdTTL: 1200, //cache expires in 20 minmutes
    checkperiod: 120 //cleanup check every 2 minutes
});

module.exports = cache;

