async function main() {
    await getData();
}

async function getData() {
    let data = await fetchGetBackend("/ingredients");
    populateTable(data, "dyn-table")

    console.log(data)
}


async function newSearch() {
    let query = document.getElementById("prod_search_box").value;

    // if empty, default data
    if (query == "") {
        getData(); return;
    }

    let data = await fetchPostBackend("/ingredients", {query});
    populateTable(data, "dyn-table")

    console.log(data)
}



function populateTable(data, table_id) {
    console.log(data)
    // get table
    let table = document.getElementById(table_id).querySelector("tbody");
    deleteTableChildren("dyn-table");

    // iteratte data
    for (const row of data) {
        //console.log(row);
        const {name, title, wikidata} = row;

        table.append(
            addRow(title, wikidata)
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