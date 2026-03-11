const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());
app.use(express.static("public"));

// ⭐ SAVE FEEDBACK ROUTE
app.post("/saveFeedback", (req, res) => {
    try{
        const newFeedback = req.body;

        const filePath = path.join(__dirname, "data", "feedback.json");

        // read old feedback
        let feedback = [];

        if(fs.existsSync(filePath)){
            const fileData = fs.readFileSync(filePath);
            feedback = JSON.parse(fileData);
        }

        // add new feedback
        feedback.push({
            rating: newFeedback.rating,
            comment: newFeedback.comment,
            date: new Date()
        });

        // save file
        fs.writeFileSync(filePath, JSON.stringify(feedback, null, 2));

        res.json({success:true});
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:"Server failed"});
    }
});

// ⭐ START SERVER
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});