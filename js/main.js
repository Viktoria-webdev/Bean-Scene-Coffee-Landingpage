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

const slidesArr = document.querySelectorAll('.slider-item');
const sliderContainer = document.querySelector(".slider-container");

let count = 0;

document.querySelector(".slider-prev").addEventListener('click', function() {
    count--;

    if (count < 0) {
        count = slidesArr.length - 1;
    }

    rollSlider();
});

document.querySelector(".slider-next").addEventListener('click', function() {
    count++;

    if (count >= slidesArr.length) {
        count = 0;
    }

    rollSlider();
});

function rollSlider() {
    sliderContainer.style.transform = `translateX(-${count * 100}%)`;
}
