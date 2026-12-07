const params = new URLSearchParams(
    window.location.search
);

const id = Number(params.get("id"));

const product = products.find(p => p.id === id);


const container = document.getElementById("product-details");

if (product) {

    // Main container
    const productDetail = document.createElement("div");
    productDetail.className = "product-detail";

    // Image
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    // Product information
    const info = document.createElement("div");

    const name = document.createElement("h1");
    name.textContent = product.name;

    const category = document.createElement("p");
    category.textContent = product.category;

    const price = document.createElement("h2");
    price.textContent = product.price + " ETB";

    // Quantity
    const label = document.createElement("label");
    label.textContent = "Quantity:";

    const quantity = document.createElement("input");
    quantity.type = "number";
    quantity.id = "quantity";
    quantity.value = 1;
    quantity.min = 1;

    // Add to cart button
    const cartButton = document.createElement("button");
    cartButton.textContent = "Add to Cart";

    cartButton.addEventListener("click", function() {
        addToCart(product.id);
    });

    // Append elements to info
    info.appendChild(name);
    info.appendChild(category);
    info.appendChild(price);
    info.appendChild(label);
    info.appendChild(quantity);
    info.appendChild(cartButton);

    // Append elements to main container
    productDetail.appendChild(img);
    productDetail.appendChild(info);

    container.appendChild(productDetail);

} else {

    const error = document.createElement("h2");
    error.textContent = "Product not found";

    container.appendChild(error);
}

function addToCart(productId) {

    // Get existing cart
    let cart = JSON.parse(
        localStorage.getItem("greenkvitCart")
    ) || [];

    // Get selected quantity
    const quantity = Number(
        document.getElementById("quantity").value
    );

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        return;
    }

    // Check if product already exists in cart
    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        // Increase existing quantity
        existingItem.quantity += quantity;

    } else {

        // Add new product
        cart.push({
            id: productId,
            quantity: quantity
        });
    }

    // Save updated cart
    localStorage.setItem(
        "greenkvitCart",
        JSON.stringify(cart)
    );

    alert("Product added to cart successfully!");
}
