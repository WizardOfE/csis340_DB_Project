const params = new URLSearchParams(window.location.search);

// Retrieve specific parameters
const barcode = params.get('barcode'); // "Jonathan"

async function main() {
    console.log(barcode)
    let data = await fetchPostBackend("/product", {barcode})
    document.getElementById("search_food").style.display = 'none'
    console.log(data)

    let title_head = document.getElementById("page-title")
    title_head.textContent = data.name;

    // brand owner
    document.getElementById("brand-owner").textContent = `Brand Owner: ${data.brand_owner}`;
    document.getElementById("serve-size").textContent = `Serving Size: ${data.serving_size}`;

    addData("allergen-box", data.allergens, "name");
    addData("additive-box", data.additives, "name");
    addData("nutrient-box", data.nutrients, "name");
    addData("ingredient-box", data.ingredients, "title");
    addData("vitamin-box", data.vitamins, "name");
}

function addData(id, data, key) {
    let main = document.getElementById(id)
    if(!data.length) {return;}

    main.removeAttribute('style')

    for (const row of data) {
        let ele = document.createElement('a');
        ele.textContent = row[key];

        main.append(ele);
    }
}

main();