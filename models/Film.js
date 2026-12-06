// импорт библы
const mongoose = require("mongoose")

// создание схемы

// схема описывает, какие поля будут у документа (объекта) в коллекции

const filmSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    description: {
        type: String,
    },
    rating: {
        type: Number,
    },
    year: {
        type: Number,
    },
    genre: {
        type: [String],
    },
     type: {
        type: String,
    },
    age: {
        type: String,
    },
    posterUrl: {
        type: String,
    },
    CoverUrl: {
        type: String,
    },
    VideoUrl: {
        type: String,
    },
    Country: {
        type: String,
    },
    episodes: {
        type: Number,
    },
    duration: {
        type: String,
    },
     director: {
        type: String,
    },

});

const Film = mongoose.model("Film", filmSchema);

module.exports = Film