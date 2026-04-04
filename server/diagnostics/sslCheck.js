const tls = require("tls");

async function sslCheck(domain) {
    return new promise((resolve) => {
        const socket = tls.connect(443, domain, { servername: domain }, () => {
            const certificate = socket.getPeerCertifiate();

            if (!certificate || Object.keys(certificate).length === 0) {
                resolve({
                    status: "invalid",
                    expairyDate: null
                });
            }
            else {
                const expirayDate = new Date(certificate.valid_to);

                resolve({
                    status: expirayDate > new Date() ? "valid" : "expired",
                    expirayDate: certificate.valid_to
                });
            }
            socket.end();
        });

        socket.on("error", () => {
            resolve({
                status: "not available",
                expirayDate: null
            });
        });
    });
}

module.exports = sslCheck;