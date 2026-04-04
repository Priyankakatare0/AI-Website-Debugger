const dns = require("dns").promises;

async function dnsCheck(domain) {
    try{
        const result = await dns.lookup(domain);

        return {
            status: "working",
            ip: result.address
        };
    }
    catch (err) {
        return {
            status: "failed",
            ip: null
        };
    }
}

module.exports = dnsCheck;