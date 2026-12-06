const Film = require("../models/Film");


async function getFilms(req,res){
    const {id, name, rating, year, genre, age, type} = req.query

    const filters = {}

    if (rating !== undefined) filters.rating = rating
    if (year !== undefined) filters.year = year
    if (genre !== undefined) filters.genre = genre
    if (age !== undefined) filters.age = age
    if (type !== undefined) filters.type = type
    if (name !== undefined) filters.name = name

    const data = await Film.find(filters)
    res.json(data)

}

async function getFilmById(req, res){
    const film = await Film.findById(req.params.id)
    res.send(film)
}

async function addFilm(req,res){
    await Film.create(req.body)                         //ДАННЫЕ ЛЕЖАТ В REQ.BODY!!!
    res.json(req.body)
}


async function deleteFilm(req,res){
    await Film.delete(req.body)
    res.json(req.body)
}





module.exports = {getFilms, addFilm, deleteFilm, getFilmById}