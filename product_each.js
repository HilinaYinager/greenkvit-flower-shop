document.addEventListener("DOMContentLoaded", function() {

    document.querySelectorAll(".detail").forEach(button => {

        button.addEventListener("click", function() {

            const id = Number(this.dataset.id);

            window.location.href = `product.html?id=${id}`;

        });

    });

});

document.addEventListener("DOMContentLoaded", () => {
    const menuIcon = document.getElementById("menu-icon");
    const navContainer = document.querySelector("#header > div");
    const navLinks = document.querySelectorAll("#nav a");

    // Open and close the menu
    menuIcon.addEventListener("click", () => {
        navContainer.classList.toggle("active");

        menuIcon.classList.toggle("fa-bars");
        menuIcon.classList.toggle("fa-xmark");
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navContainer.classList.remove("active");

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        });
    });
});
