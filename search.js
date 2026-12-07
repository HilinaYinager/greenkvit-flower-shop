const params = new URLSearchParams(window.location.search);

const keyword = params.get("q") || "";

const results = products.filter(product => {

    return (
        product.name.toLowerCase().includes(keyword.toLowerCase()) ||
        product.category.toLowerCase().includes(keyword.toLowerCase()) ||
        product.occasion.toLowerCase().includes(keyword.toLowerCase())
    );

});

const resultsContainer = document.getElementById("search-results");



if (results.length > 0) {

    results.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h5");
        name.textContent = product.name;

        const price = document.createElement("h4");
        price.textContent = `$${product.price}`;

        const detail_butt = document.createElement("button");
        detail_butt.textContent = "View Details";
        
        detail_butt.addEventListener("click", function() {
            window.location.href = `product.html?id=${product.id}`;
});

        card.append(image, name, price, detail_butt);

        resultsContainer.appendChild(card);

    });

} else {

    resultsContainer.textContent =
        "Sorry, no flowers found. Try another search.";

}