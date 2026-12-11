async function main() {
    await getData();
}

async function getData() {
    let products = await fetchGetBackend("/products");
    populateTable(products, "dyn-table")
}


async function newSearch() {
    let query = document.getElementById("prod_search_box").value;

    // if empty, default data
    if (query == "") {
        getData(); return;
    }

    let products = await fetchPostBackend("/products", {query});
    populateTable(products, "dyn-table")

    console.log(products)
}


function populateTable(data, table_id) {
    // get table
    let table = document.getElementById(table_id).querySelector("tbody");
    clearNotFound()
    deleteTableChildren("dyn-table");

    if(!data.length) {setNotFound(); return;}

    // iteratte data
    for (const row of data) {
        //console.log(row);
        const {name, id, barcode, brand_owner} = row;

        table.append(
            addRow(brand_owner, name, barcode)
        );
    }



    // for basic insert
    function addRow(...cell) {
        // create row
        let main = document.createElement("tr");

        for (const row of cell) {
            let cell = document.createElement("td");
            cell.textContent = row;

            main.append(cell);
        }

        return main;
    }
}

main();