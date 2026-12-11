const params = new URLSearchParams(window.location.search);

// Retrieve specific parameters
const barcode = params.get('barcode'); // "Jonathan"

async function main() {
    console.log(barcode)
    let data = await fetchPostBackend("/product", {barcode})
    console.log(data)

    let title_head = document.getElementById("page-title")
    title_head.textContent = data.name;

    // brand owner
    document.getElementById("brand-owner").textContent = `Brand Owner: ${data.brand_owner}`;
    document.getElementById("serve-size").textContent = `Serving Size: ${data.serving_size}`;
}

main();