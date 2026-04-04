const axios = require("axios");

async function latencyCheck(url) {
    try {
        const start = Date.now();
        await axios.get(url, { timeout: 10000 });
        const end = Date.now();

        const responseTime = end - start;

        let status = "Unknown";
        if (responseTime < 200) status = "Very Fast";
        else if (responseTime < 500) status = "Fast";
        else if (responseTime < 1000) status = "Moderate";
        else status = "Slow";

        return {
            responseTime: `${responseTime}ms`,
            status
        };
    }
    catch (err) {
        console.log("Latency error:", err.message);
        return {
            responseTime: null,
            status: "Failed to measure"
        };
    }
}

module.exports = latencyCheck;