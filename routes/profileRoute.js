const express = require("express");
const fs = require("fs");
const router = express.Router();

router.get("/", (req, res) => {

    fs.readFile("./data/profile.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ error: "File read error" });
        }

        const profile = JSON.parse(data);
        res.json(profile);
    });

});

module.exports = router;
