// Navbar: open and close the menu on phones and tablets.

const siteNav = document.querySelector(".site-nav");

const menuButton = siteNav.querySelector(".site-nav-toggle");

const menuLinks = siteNav.querySelectorAll(".site-nav-menu a");


function setMenuOpen(isOpen) {

    // site-nav-open shows the menu and the close icon (see the CSS).
    siteNav.classList.toggle("site-nav-open", isOpen);

    // Tell screen readers whether the menu is open.
    menuButton.setAttribute("aria-expanded", String(isOpen));

}


// The menu button opens the menu, or closes it if it is open.
menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
});


// Tapping a link closes the menu.
menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        setMenuOpen(false);
    });
});


// The Esc key closes the menu and returns to the menu button.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("site-nav-open")) {
        setMenuOpen(false);
        menuButton.focus();
    }
});
