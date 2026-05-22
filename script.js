// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// PROJECT COUNTER

const counter = document.getElementById("projectCounter");

let count = 0;
let target = 25;

function updateCounter() {

    if (count < target) {

        count++;
        counter.innerText = count + "+";

        setTimeout(updateCounter, 70);
    }
}

updateCounter();

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

    contactForm.reset();
});