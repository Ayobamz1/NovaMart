
function toggleMenu() {

    let menu = document.getElementById("nav-links");
    let button = document.getElementById("menu-toggle");

    menu.classList.toggle("show-menu");
    button.classList.toggle("active");

    let isOpen = menu.classList.contains("show-menu");

    button.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        button.setAttribute("aria-label", "Close navigation menu");
    } else {
        button.setAttribute("aria-label", "Open navigation menu");
    }

}


// Close menu when a navigation link is clicked
let navLinks = document.querySelectorAll("#nav-links a");

navLinks.forEach(function(link) {

    link.onclick = function() {

        document.getElementById("nav-links").classList.remove("show-menu");
        document.getElementById("menu-toggle").classList.remove("active");

        document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");

    };

});
