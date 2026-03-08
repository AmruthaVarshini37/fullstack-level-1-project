const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.set("view engine", "ejs");

let users = [];

app.get("/", (req, res) => {
res.render("index");
});

app.post("/submit", (req, res) => {

const name = req.body.name;
const email = req.body.email;
const password = req.body.password;

if(!name || !email || !password){
return res.send("All fields are required");
}

users.push({name,email,password});

res.send("User Registered Successfully");
});

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});