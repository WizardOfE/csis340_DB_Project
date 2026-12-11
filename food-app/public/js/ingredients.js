async function main() {
    document.getElementById("prod_search_box").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            newSearch()
        }
    });   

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
        const {name, title, wikidata, is_vegan} = row;

        // create row
        let main = document.createElement("tr");

        let wikidata_ele = document.createElement("td");
        wikidata_ele.textContent = wikidata;

        let title_ele = document.createElement("td");
        title_ele.classList.add('title-element')
        let title_text = document.createElement("div")
        title_text.textContent = title;

        let svg_ele = document.createElement("div")
        svg_ele.classList.add("icon-vegan")
        svg_ele.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5.4,19.6Q4.28,18.48 3.64,17Q3,15.53 3,13.95q0-1.57 0.6-3.11T5.55,7.95q0.88-0.88 2.16-1.5t3.05-0.99t4.03-0.44T19.85,5.2q0.2,2.65 0.13,4.88t-0.41,4.01q-0.34,1.79-0.95,3.13T17.1,19.45q-1.33,1.32-2.81,1.94T11.25,22q-1.63,0-3.17-0.64T5.4,19.6Zm2.8-0.4q0.72,0.43 1.49,0.61T11.25,20q1.15,0 2.28-0.46t2.15-1.49q0.45-0.45 0.91-1.26t0.8-2.13q0.34-1.31 0.51-3.18q0.17-1.86 0.05-4.44Q16.73,7 15.19,7.01T12.13,7.25Q10.6,7.47 9.23,7.97Q7.85,8.48 6.98,9.35q-1.13,1.13-1.55,2.22T5,13.7q0,1.47 0.56,2.59t0.99,1.56q1.05-2 2.78-3.84T13.35,11q-1.8,1.57-3.14,3.56T8.2,19.2Zm0,0Zm0,0Z"/></svg>'

        title_ele.append(title_text)
        if(is_vegan) title_ele.append(svg_ele)

        main.append(title_ele, wikidata_ele)

        return main;
    }
}

main();