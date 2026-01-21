const btn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const links = document.querySelectorAll(".menu-link");

btn.onclick = () => menu.classList.toggle("active");
links.forEach(l=>l.onclick=()=>menu.classList.remove("active"));

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("show");
    }
  });
},{threshold:0.15});
reveals.forEach(r=>observer.observe(r));