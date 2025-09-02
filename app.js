const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const port = 8000;

// Middleware
app.use(bodyParser.json());
app.use(cors());


app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})

mongoose.connect("mongodb://127.0.0.1:27017/mern").then(()=>{
    console.log("Mongo db connnected successfully")
})
const mongodb = mongoose.connection;

app.get("/hello", (req, res) => {
    res.send("Hello World!")
})

const loginDetailsCollection = "loginDetails"

app.post("/login", (req, res) => {
    const { username , password } =  req.body
    if (username && password) {
        mongodb.collection(loginDetailsCollection).insertOne({
            username: username,
            password: password
        }, () => {
            res.send("Details saved successfully")
        })
    }
})


app.get("/userDetails", (req,res) => {
    mongodb.collection(loginDetailsCollection).find((data)=> {
        console.log("Data from database", data)
       res.send(data)
    })
})