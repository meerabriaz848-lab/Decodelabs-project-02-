const menu=document.getElementById("menu");
const nav=document.getElementById("navLinks");

menu.onclick=()=>{
nav.classList.toggle("show");
}

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

const links=document.querySelectorAll("nav a");

links.forEach(link=>{

link.addEventListener("click",function(){

links.forEach(l=>l.classList.remove("active"));

this.classList.add("active");

nav.classList.remove("show");

});

});
/* ============================
   ADD TO CART FUNCTIONALITY
============================ */
let cartCount = 0;
const cartCountEl = document.getElementById("cartCount");
const addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartCountEl.textContent = cartCount;

    btn.textContent = "Added ✓";
    btn.classList.add("added");

    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.classList.remove("added");
    }, 1200);
  });
});

/* ============================
   DARK MODE TOGGLE
============================ */
const modeToggle = document.getElementById("modeToggle");

modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    modeToggle.textContent = "☀️";
  } else {
    modeToggle.textContent = "🌙";
  }
});