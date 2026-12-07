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

const slidesArr=document.querySelectorAll('.slider-item');
const sliderContainer=document.querySelector(".slider-container");
let count=0;
let width;

function init(){
    // console.log("resize");
    width=document.querySelector(".slider").offsetWidth;
    sliderContainer.style.width=width*slidesArr.length+"px";
    slidesArr.forEach(item=>{
        item.style.width=width+"px";
        item.style.height="auto";
    });
    // console.log(width);
        rollSlider();
}
window.addEventListener('resize',init);
init();
document.querySelector(".slider-prev").addEventListener('click',function(){
        count--;
    if(count<0){
        count=slidesArr.length-1;
    }
    rollSlider();
})
document.querySelector(".slider-next").addEventListener('click',function(){
    count++;
    if(count>=slidesArr.length){
        count=0;
    }
    rollSlider();
})

function rollSlider(){
    sliderContainer.style.transform='translate(-'+count*width+'px)';
}
