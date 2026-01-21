const express = require("express");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello");
});

app.listen(5000, () => {
    console.log("http://localhost:5000");
});
