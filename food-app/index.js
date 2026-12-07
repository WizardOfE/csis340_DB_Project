const express = require('express');
const app = express();
const cors = require("cors"); //this is a library to config easily cors
const path = require('node:path');

const db = require("./db.js");

app.use(express.json());
app.use(cors({ origin: true })); // enable origin cors

app.get("/", (req, res) => {
	res.sendFile(__dirname + '/public/index.html');
});


app.use("/css", express.static(path.join(__dirname, "public/css")));
app.use("/js", express.static(path.join(__dirname, "public/js")));

app.get("/:page", (req, res) => {
	res.sendFile(path.join(__dirname, "public", `${req.params.page}.html`))
});

app.listen(3000, () => console.log("listening on port 3000"))