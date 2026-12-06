// импорт библы
const mongoose = require("mongoose")
require("dotenv").config()

const mongourl = process.env.MONGO_URL

//создание подключения к БД

function connectDB(){
    mongoose.connect(mongourl)
    .then(()=> console.log("MongoDB connect"))
    .catch((error)=> console.log("Ошибка подключения к БД",error))
}

module.exports = connectDB