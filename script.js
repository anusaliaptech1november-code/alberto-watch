
// Newsletter Subscription
document.getElementById("subscribeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    message.textContent = "Thank you for subscribing: " + email;
    message.style.color = "#c9a45c";

    this.reset();

});

// Close mobile navbar after clicking a link
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }

    });

});
