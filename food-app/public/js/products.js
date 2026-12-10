async function main() {
    let ingredients = await fetchGetBackend("/products");
    console.log(ingredients)

    populateTable(ingredients, "dyn-table")
}

function populateTable(data, table_id) {
    // get table
    let table = document.getElementById(table_id);

    // iteratte data
    for (const row of data) {
        console.log(row);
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