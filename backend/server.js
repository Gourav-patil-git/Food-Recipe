const express = require("express");
const app = express()
const env = require("dotenv").config()
const connectDB = require("./config/connectionDB")

const port = process.env.PORT || 3501
connectDB()
app.use(express.json())

app.use("/recipes",require("./routes/recipe"))

app.listen(port,(err)=>{
    console.log(`App is live on ${port}`);
})