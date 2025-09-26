const express = require('express')
const router = express.Router()
const User = require("../model/auth.model.js")
const PointQuiz = require("../model/cks.model.js")


router.post("/", async (req, res) => {
    console.log("here are backed", req.body)
    try {
        let data = await PointQuiz.create(req.body)
        res.status(200).json(data)
    } catch (err) {
        res.status(400).json(err);
    }
});

module.exports = router