
// Welcome message in browser console
console.log("Welcome to my portfolio!");

// Show a message when the page loads
window.addEventListener("load", function() {
    console.log("Portfolio loaded successfully");
});
// MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    // Change hamburger to close icon
    if (navMenu.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }
});

// Close menu when a navigation link is clicked
navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = "☰";
    });
});