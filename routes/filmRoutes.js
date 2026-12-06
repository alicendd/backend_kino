const {getFilms, addFilm, getFilmById} = require("../controller/filmController")

const express = require("express")    //чтобы создать роутер


const router = express.Router()      //создать объект с дорогой


router.get("/", getFilms)
router.get("/:id", getFilmById)
router.post("/", addFilm)


module.exports = router