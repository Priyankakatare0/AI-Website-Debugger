const getAISolutions = require("../services/aiSolutions");
const analyzeWebsite = require("../services/analyzeService");

async function analyzeController(req, res) {
    try {
        const{ url} = req.body;
        const result = await analyzeWebsite(url);

        //only can ai if there are issues
        let aiSolutions = {};
        if(result.issues && result.issues.length > 0) {
            aiSolutions = await getAISolutions(result.issues, url);
        }
        
        return res.status(200).json({
            ...result,
            aiSolutions
        });
    }
    catch (err ) {
        return res.status(500).json({message: "Something went wrong", error: err});
    }
}

module.exports = analyzeController;