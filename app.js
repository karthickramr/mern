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

app.get("/hello", (req, res) => {
    res.send("Hello World!")
})

app.post("/login", (req, res) => {
    if(req.body.username){
        res.send("Details added successfully")
    }
})