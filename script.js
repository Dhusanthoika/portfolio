// 1. MULTI ROLE TYPING EFFECT
const roles = [
"ICT Undergraduate",
"Networking Enthusiast",
"Cloud Computing Learner",
"Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 80 : 150;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 1500;
        isDeleting = true;
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}


// 2. DARK / LIGHT MODE TOGGLE

const toggleBtn = document.getElementById("theme-toggle");

// load saved theme
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
}

toggleBtn.onclick = function(){

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem("theme","light");
    }else{
        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem("theme","dark");
    }

}


// 3. SKILLS TAB SYSTEM
function openTab(tabName) {

    const tabs = document.getElementsByClassName("tab-btn");
    for (let tab of tabs) {
        tab.classList.remove("active");
    }

    const contents = document.getElementsByClassName("tab-content");
    for (let content of contents) {
        content.classList.remove("active");
    }

    event.currentTarget.classList.add("active");
    document.getElementById(tabName).classList.add("active");
}


// 4. MOBILE MENU
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("show");
}


// Close menu when link clicked
document.querySelectorAll('#menu li a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById("menu").classList.remove("show");
  });
});


// Start typing effect
document.addEventListener("DOMContentLoaded", typeEffect);