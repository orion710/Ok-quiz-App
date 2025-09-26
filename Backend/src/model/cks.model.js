const mongoose = require('mongoose')

const cksSchema = new mongoose.Schema({
    points: { type: Number },
    createdAt: { type: Date },
});

const PointQuiz = mongoose.model("PointQuiz", cksSchema);

module.exports = PointQuiz