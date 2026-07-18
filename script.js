/* ======================================================
   KASHVI KUMAR PORTFOLIO
====================================================== */

/* =========================================
   CODE EDITOR TYPING EFFECT
========================================= */

const code = `const developer = {

    name: "Kashvi Kumar",

    university: "South Asian University",

    degree: "B.Tech Computer Science Engineering",

    year: "Second Year",

    skills: [

        "HTML",

        "CSS",

        "JavaScript",

        "Python",

        "Java"

    ],

    currentlyLearning: [

        "React",

        "Artificial Intelligence",

        "Game Development"

    ]

};

console.log("Welcome to my Portfolio 🚀");
`;

const codeElement = document.getElementById("codeTyping");

let index = 0;

function typeCode() {

    if (!codeElement) return;

    if (index < code.length) {

        codeElement.textContent += code.charAt(index);

        index++;

        setTimeout(typeCode, 20);

    }

}

typeCode();

/* ===========================
   STICKY NAVBAR
=========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.background = "rgba(3,7,18,.92)";
        navbar.style.boxShadow = "0 10px 35px rgba(0,0,0,.35)";
        navbar.style.padding = "18px 40px";

    }

    else {

        navbar.style.background = "rgba(3,7,18,.45)";
        navbar.style.boxShadow = "none";
        navbar.style.padding = "22px 40px";

    }

});


/* ===========================
   MOBILE MENU
=========================== */

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("showMenu");

});


/* ===========================
   ACTIVE NAV LINK
=========================== */

const sections = document.querySelectorAll("section");

const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        const height = section.clientHeight;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ===========================
   SCROLL REVEAL
=========================== */

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

revealItems.forEach(item => {

    revealObserver.observe(item);

});
/* =========================================
   COUNTER ANIMATION
========================================= */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target;

const target = +counter.dataset.target;

let count = 0;

const update = ()=>{

const increment = target/80;

if(count < target){

count += increment;

counter.innerText = Math.ceil(count);

requestAnimationFrame(update);

}

else{

counter.innerText = target;

}

};

update();

}

});

},{threshold:0.5});

counters.forEach(counter=>counterObserver.observe(counter));
/* =========================================
   SKILL BAR ANIMATION
========================================= */

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("animate");

        }

    });

},{threshold:0.4});

skillBars.forEach(bar=>skillObserver.observe(bar));
/* =========================================
   PROJECT CARD TILT EFFECT
========================================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 8;
        const rotateX = ((y / rect.height) - 0.5) * -8;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});
/* =========================================
   CARD HOVER GLOW
========================================= */

const certificateCards =
document.querySelectorAll(".certificate-card");

certificateCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow=
"0 0 40px rgba(56,189,248,.35)";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow="";

});

});
/* =========================================
   BACK TO TOP
========================================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/* =========================================
   CONTACT FORM
========================================= */

const form = document.querySelector(".contact-form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});