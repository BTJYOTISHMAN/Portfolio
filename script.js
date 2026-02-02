
const roles = ["Full Stack Developer","Python Developer","Web Designer"];
let i=0,j=0, current="";
const typingEl=document.querySelector(".typing");

function type(){
 if(j<roles[i].length){
   current+=roles[i][j];
   typingEl.textContent=current;
   j++;
   setTimeout(type,100);
 }else{
   setTimeout(erase,1500);
 }
}
function erase(){
 if(j>0){
   current=current.slice(0,-1);
   typingEl.textContent=current;
   j--;
   setTimeout(erase,50);
 }else{
   i=(i+1)%roles.length;
   setTimeout(type,200);
 }
}
type();

document.getElementById("themeToggle").onclick=()=>{
 document.body.classList.toggle("light-mode");
};




// Typing Effect
const text = ["Full Stack Developer", "Python Developer", "Web Designer"];
let index = 0;
let charIndex = 0;

function typeEffect() {
  const typingElement = document.querySelector(".typing");
  if (charIndex < text[index].length) {
    typingElement.textContent += text[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(() => {
      typingElement.textContent = "";
      charIndex = 0;
      index = (index + 1) % text.length;
      typeEffect();
    }, 1500);
  }
}
typeEffect();

// Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
});
