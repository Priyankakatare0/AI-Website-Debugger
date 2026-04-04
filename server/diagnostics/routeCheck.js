const axios = require("axios");

async function routeCheck(url) {
    try {
        const response = await axios.head(url, { timeout: 5000, maxREdirects: 5 });
        let statusText = "OK";

        if (response.status >= 200 && response.status < 300) statusText = "Accessible";
        else if (response.status >= 300 && response.status < 400) statusText = "Rediected";
        else if (response.status >= 400 && response.status < 500) statusText = "Client Error";
        else if (response.status >= 500) statusText = "Server Error";

        return {
            status: statusText,
            httpStatus: response.status,
            message: response.statusText
        };
    }  catch (err) {
        return {
            status: "Not Accessible",
            httpStatus: err.response? err.response.status: null,
            message: err.message
        };
    }
}

module.exports = routeCheck;