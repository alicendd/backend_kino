const express = require("express")
const cors = require("cors")

//подключение к бд
const connectDB = require("./data/db")

const filmRouter = require("./routes/filmRoutes") // подключение роутера

const app = express()

require("dotenv").config()
const PORT = process.env.PORT

app.use(cors())                   //Разрешает запросы ото всех
app.use(express.json())           //Расшифровка ответа JSON


app.use("/films", filmRouter)

connectDB()


app.listen(PORT, ()=> {console.log("СЕРВЕР ЗАПУЩЕН")})