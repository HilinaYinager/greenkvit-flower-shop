
const cart = JSON.parse(
    localStorage.getItem("greenkvitCart")
) || [];

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

let total = 0;

// Display order
function displayOrder() {

    checkoutItems.innerHTML = "";
    total = 0;

    if (cart.length === 0) {
        checkoutItems.textContent = "Your cart is empty.";
        document.getElementById("checkout-form").querySelector(
            'button[type="submit"]'
        ).disabled = true;
        return;
    }

    cart.forEach(item => {

        const product = products.find(
            p => p.id === item.id
        );

        if (!product) return;

        const itemTotal = product.price * item.quantity;

        total += itemTotal;

        const row = document.createElement("div");
        row.className = "summary-item";

        const name = document.createElement("span");
        name.textContent = `${product.name} × ${item.quantity}`;

        const price = document.createElement("span");
        price.textContent = itemTotal.toLocaleString() + " ETB";

        row.appendChild(name);
        row.appendChild(price);

        checkoutItems.appendChild(row);

    });

    checkoutTotal.textContent = total.toLocaleString() + " ETB";
}


// Handle order submission
document.getElementById("checkout-form").addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const order = {
        customer: document.getElementById("fullname").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        deliveryDate: document.getElementById("date").value,
        notes: document.getElementById("notes").value,
        items: cart,
        total: total
    };

    // Save order
    let orders = JSON.parse(
        localStorage.getItem("greenkvitOrders")
    ) || [];

    orders.push(order);

    localStorage.setItem(
        "greenkvitOrders",
        JSON.stringify(orders)
    );

    // Clear cart
    localStorage.removeItem("greenkvitCart");

    alert("Your order has been placed successfully! 🌷");

    window.location.href = "index.html";

});

displayOrder();
