async function main() {
     document.getElementById("prod_search_box").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            newSearch()
        }
    });  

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

        table.append(
            addRow(row)
        );
    }



    // for basic insert
    function addRow(row) {

        const {name, id, barcode, brand_owner} = row;
        // create row
        let main = document.createElement("tr");

        let bo_ele = document.createElement("td");
        bo_ele.textContent = brand_owner;

        let n_ele = document.createElement("td");
        n_ele.textContent = name;

        let barcode_ele = document.createElement("td");
        let barcode_text = document.createElement('a');
        barcode_text.textContent = barcode;
        barcode_text.href = `${window.location.origin}/product?barcode=${barcode}`
        barcode_ele.append(barcode_text)


        main.append(bo_ele,n_ele,barcode_ele);

        return main;
    }
}

main();