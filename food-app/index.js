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

app.get("/api/products", async (req, res) => {
	let query = `SELECT * FROM food_product LIMIT 50;`
	try {
		let result = (await db.pgGetPool().query(query)).rows;
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
}
})

app.get("/api/allergens", async (req, res) => {
	let query = `SELECT * FROM allergen LIMIT 50;`
	try {
		let result = (await db.pgGetPool().query(query)).rows;
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
	}
})

app.get("/api/ingredients", async (req, res) => {
	let query = `SELECT * FROM ingredient LIMIT 50;`
	try {
		let result = (await db.pgGetPool().query(query)).rows;
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
	}
})

app.post("/api/products", async (req, res) => {
	let r = req.body.query;
	console.log(r)
	let query = `select * from food_product where name ~* '(${r})' LIMIT 50;`
	try {
		let result = (await db.pgGetPool().query(query)).rows;
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
}
})

app.post("/api/allergens", async (req, res) => {
	let r = req.body.query;
	let query = `select * from allergen where name ~* '(${r})' LIMIT 50;`
	try {
		let result = (await db.pgGetPool().query(query)).rows;
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
	}
})

app.post("/api/ingredients", async (req, res) => {
	let r = req.body.query;
	let query = `select * from ingredient where title ~* '(${r})' LIMIT 50;`
	try {
		let result = (await db.pgGetPool().query(query)).rows;
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
	}
})

app.post("/api/product", async (req, res) => {
	let b = req.body.barcode;
	let query = `select * from food_product where barcode = '${b}';`
	try {
		let result = ((await db.pgGetPool().query(query)).rows)[0];
		//console.log(result);
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
	}
})


app.listen(3000, () => console.log("listening on port 3000"))