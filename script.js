document.querySelector(".humberger").addEventListener("click", function () {
    document.querySelector(".nav_element").classList.toggle("active");
});
const fixed= document.querySelector("nav");
window.addEventListener("scroll", function(){
    if(window.scrollY > 80){
        fixed.classList.add("stick");
    } else {
        fixed.classList.remove("stick");
    }
});
const slider = document.getElementById("priceRange");
const price = document.getElementById("priceValue");

slider.oninput = function(){
  price.innerText = "$" + this.value;
}