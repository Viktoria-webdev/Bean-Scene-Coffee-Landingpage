const hamburgerIcon = document.querySelector(".menu-mob-icon"), hamburgerIconOff = document.querySelector(".menu-mob-icon-offnen"), menuItems = document.querySelector(".menu-mob-list");
hamburgerIcon.addEventListener("click", (function() {
    menuItems.classList.toggle("show");
    hamburgerIcon.classList.toggle("show");
}
)),
hamburgerIconOff.addEventListener("click", (function() {
    menuItems.classList.toggle("show");
    hamburgerIcon.classList.toggle("show");
}
));