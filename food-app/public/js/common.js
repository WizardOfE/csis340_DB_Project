/**
 * Basic get api request
 * @param {String} link Link to fetch data from
 * @returns JSON
 */
async function fetchGet(link) {
    return new Promise ((res, rej)=>{
        fetch(link).then(responce => {
            if (!responce.ok) {console.log(`HTTP error! status: ${responce.status}`, link);}
			return responce.json();
        })
        .then(json => {
            res(json); // return result
        })
        .catch(e => {
            // reject result
            console.error(e)
            rej(e);
        })
    })
}

async function fetchGetBackend(route) {
    return await fetchGet(`${window.location.origin}/api` + route)
}

async function fetchPost(link, params) {
    const postData = JSON.stringify(params);
    return new Promise ((res, rej)=>{
        fetch(link, {
            method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: postData
        })
        .then(responce => {
            if (!responce.ok) {console.log(`HTTP error! status: ${responce.status}`, link);}
			return responce.json();
        })
        .then(json => {
            res(json); // return result
        })
        .catch(e => {
            // reject result
            console.error(e)
            rej(e);
        })
    })
}

async function fetchPostBackend(route, params) {
    return await fetchPost(`${window.location.origin}/api` + route, params)
}

async function deleteTableChildren(table_id){
    let table = document.getElementById(table_id).querySelector("tbody");
    table.innerHTML = ""
}

function setNotFound() {
    document.getElementById('mess-not-found').classList.remove("hide-element")
}

function clearNotFound() {
    document.getElementById('mess-not-found').classList.add("hide-element")
}