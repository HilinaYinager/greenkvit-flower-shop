
const cartContainer = document.getElementById("cart-items");

function displayCart() {

    let cart = JSON.parse(
        localStorage.getItem("greenkvitCart")
    ) || [];

    cartContainer.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <h2>Your cart is empty 🌷</h2>
        `;

        document.getElementById("subtotal").textContent = "0 ETB";
        return;
    }

    cart.forEach(item => {

        // Find product details
        const product = products.find(
            p => p.id === item.id
        );

        if (!product) return;

        const total = product.price * item.quantity;
        subtotal += total;

        // Create product row
        const row = document.createElement("div");
        row.className = "cart-item";

        // Product image
        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        // Product name
        const name = document.createElement("h3");
        name.textContent = product.name;

        // Product price
        const price = document.createElement("p");
        price.textContent = product.price + " ETB";

        // Quantity
        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        // Decrease button
        const decrease = document.createElement("button");
        decrease.textContent = "−";

        decrease.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        // Increase button
        const increase = document.createElement("button");
        increase.textContent = "+";

        increase.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            removeItem(item.id);
        });

        // Item total
        const itemTotal = document.createElement("p");
        itemTotal.textContent = total + " ETB";

        // Quantity controls
        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        controls.appendChild(decrease);
        controls.appendChild(quantity);
        controls.appendChild(increase);

        // Add everything to row
        row.appendChild(img);
        row.appendChild(name);
        row.appendChild(price);
        row.appendChild(controls);
        row.appendChild(itemTotal);
        row.appendChild(deleteBtn);

        cartContainer.appendChild(row);

    });

    document.getElementById("subtotal").textContent =
        subtotal.toLocaleString() + " ETB";
}


// Change quantity
function changeQuantity(id, amount) {

    let cart = JSON.parse(
        localStorage.getItem("greenkvitCart")
    ) || [];

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity < 1) {
        item.quantity = 1;
    }

    localStorage.setItem(
        "greenkvitCart",
        JSON.stringify(cart)
    );

    displayCart();
}


// Delete product
function removeItem(id) {

    let cart = JSON.parse(
        localStorage.getItem("greenkvitCart")
    ) || [];

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem(
        "greenkvitCart",
        JSON.stringify(cart)
    );

    displayCart();
}


// Display cart when page loads
displayCart();


document.getElementById("checkout-btn").addEventListener("click", () => {

    const cart = JSON.parse(
        localStorage.getItem("greenkvitCart")
    ) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";

});