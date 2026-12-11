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
	let query = `select * from ingredient where title ~* '(${r})' or barcode ~* '(${r})' LIMIT 50;`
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
	let ing_q = `SELECT 
			i.* 
		FROM food_ingredient fi
		JOIN ingredient i ON i.name = fi.ingredient_name
		WHERE fi.food_barcode = '${b}';
	`

	let vit_q = `SELECT 
			v.* 
		FROM food_vitamin fv
		JOIN vitamin v ON v.name = fv.vitamin_name
		WHERE fv.food_barcode = '${b}';
	`

	let add_q = `SELECT 
			a.* 
		FROM food_additive fa
		JOIN additive a ON a.code = fa.additive_code
		WHERE fa.food_barcode = '${b}';
	`

	let nut_q = `SELECT 
			n.* 
		FROM food_nutrient fn
		JOIN nutrient n ON n.name = fn.nutrient_name
		WHERE fn.food_barcode = '${b}';
	`

	let all_q = `SELECT 
			a.* 
		FROM food_allergen fa
		JOIN allergen a ON a.name = fa.allergen_name
		WHERE fa.food_barcode = '${b}';
	`


	// define connection
	let psql = null;
	try {
		psql = await db.pgGetConnection()
		let result = ((await psql.query(query)).rows)[0];
		let ingredient = ((await psql.query(ing_q)).rows);
		let vitamin = (await psql.query(vit_q)).rows
		let additive = (await psql.query(add_q)).rows
		let nutrient = (await psql.query(nut_q)).rows
		let allergen = (await psql.query(all_q)).rows
		//console.log(result);

		result.ingredients = ingredient;
		result.vitamins = vitamin;
		result.additives = additive;
		result.nutrients = nutrient;
		result.allergens = allergen;
		res.status(200).json(result);

	} catch (e) {
		console.log(e)
		res.status(500).json({status: "error", message: e})
	} finally {
		if(psql) psql.release();
	}
})


app.listen(3000, () => console.log("listening on port 3000"))