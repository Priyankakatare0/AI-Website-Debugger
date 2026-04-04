const axios = require("axios");

async function serverCheck(url) {
    try{
        const response = await axios.get(url, {timeout: 5000});

        return {
            status: "reachable",
            httpStatus: response.status,
            message: response.statusText
        };
    }
    catch (err) {
        //server responded with error code
        if(err.response) {
            return {
            status: "error",
            httpStatus: err.response.status,
            message: err.response.statusText
        };
    }
    // server did not respond
    return {
        status: "unreachable",
        httpsStatus: null,
        message: "Server not responding"
    };
    }
}

module.exports = serverCheck;