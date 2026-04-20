const express = require("express")

const { config } = require("dotenv")

config()

const name = process.env.NAME || "World"

const app = express()


app.get("/", (req, res) => {
    res.send("Hello " + name)
})


app.listen(3000, () => {
    console.log("Server is running on port 3000")
})