const axios = require("axios");
const cheerio = require("cheerio");
const dnsCheck = require("../diagnostics/dnsCheck");
const serverCheck = require("../diagnostics/serverCheck");
const sslCheck = require("../diagnostics/sslCheck");
const latencyCheck = require("../diagnostics/latencyCheck");
const routeCheck = require("../diagnostics/routeCheck");
const cache = require("../services/cacheService");

async function analyzeWebsite(url) {
    let dnsResult = { status: "unknown", ip: null };
    let serverResult = { status: "unknown" };
    let sslResult = { status: "unknown", expiryDate: null };
    let latencyResult = { responseTime: null, status: "Failed to measure" };
    let routeResult = { status: "unknown" };
    let issues = [];
    let brokenLinks = [];
    let score = 100;

    try {
        const { hostname } = new URL(url);

        // DNS
        try {
            const dnsCacheKey = `dns_${hostname}`;
            dnsResult = cache.get(dnsCacheKey);

            if (!dnsResult) {
                dnsResult = await dnsCheck(hostname);
                cache.set(dnsCacheKey, dnsResult, 3600); // 1 hour
            }
            else{
                console.log("DNS from cache");
            }
        }
        catch (e) { console.log("DNS check failed:", e.message); }

        // Server
        try { serverResult = await serverCheck(url); }
        catch (e) { console.log("Server check failed:", e.message); }

        // SSL
        try {
            const sslCacheKey = `ssl_${hostname}`;
            sslResult = cache.get(sslCacheKey);

            if (!sslResult) {
                sslResult = await sslCheck(hostname);
                cache.set(sslCacheKey, sslResult, 21600); // 6 hours
            }
            else{
                console.log("SSL from cache");
            }
        }
        catch (e) { console.log("SSL check failed:", e.message); }

        // Latency
        try { latencyResult = await latencyCheck(url); }
        catch (e) { console.log("Latency check failed:", e.message); }

        //Route
        try { routeResult = await routeCheck(url); }
        catch (e) { console.log("Route check failed:", e.message); }

        // HTML content
        let html = "";
        try {
            const response = await axios.get(url, { timeout: 10000, maxRedirects: 5 });
            html = response.data;
        } catch (e) {
            console.log("HTML fetch failed:", e.message);
            issues.push("Unable to fetch HTML content");
        }

        if (html) {
            const $ = cheerio.load(html);

            if ($("title").length === 0) issues.push("Missing title tag");
            if ($("h1").length === 0) issues.push("Missing H1 heading");
            if ($("h1").length > 1) issues.push("Multiple H1 headings found");
            if ($('meta[name="description"]').length === 0) issues.push("Missing meta description");
            if ($('meta[name="viewport"]').length === 0) issues.push("Missing meta viewport");

            let missingAlt = 0;
            let missingSrc = 0;
            $("img").each((i, el) => {
                if (!$(el).attr("alt")) missingAlt++;
                if (!$(el).attr("src")) missingSrc++;
            });
            if (missingAlt > 0) issues.push(`${missingAlt} images missing alt attribute`);
            if (missingSrc > 0) issues.push(`${missingSrc} images missing src`);

            if (!url.startsWith("https")) issues.push("Website is not using HTTPS");

            // Broken links (first 50)
            const links = $("a").slice(0, 50);
            const linkChecks = [];
            links.each((i, el) => {
                const href = $(el).attr("href");
                if (!href || href.startsWith('#') || href.startsWith("mailto") || href.startsWith("tel")) return;
                const fullUrl = new URL(href, url).href;
                linkChecks.push(
                    axios.head(fullUrl, { timeout: 5000 }).catch(() => brokenLinks.push(href))
                );
            });
            await Promise.all(linkChecks);
            if (brokenLinks.length > 0) issues.push(`${brokenLinks.length} broken links found`);
        }

        score -= issues.length * 5;
        if (score < 0) score = 0;

        return {
            score,
            dns: dnsResult,
            server: serverResult,
            ssl: sslResult,
            latency: latencyResult,
            route: routeResult,
            issues,
            brokenLinks
        };
    } catch (err) {
        console.log("Analyze error:", err.message);
        return {
            score: 0,
            dns: dnsResult,
            server: serverResult,
            ssl: sslResult,
            latency: latencyResult,
            route: routeResult,
            issues: ["Unable to analyze website"],
            brokenLinks
        };
    }
}

module.exports = analyzeWebsite;