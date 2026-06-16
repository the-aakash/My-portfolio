// =======================
// TYPING ANIMATION
// =======================

const roles = [
    "Software Developer",
    "Java Developer",
    "Programming Instructor",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


// =======================
// THEME SWITCHER
// =======================

const themeSwitcher =
    document.getElementById("themeSwitcher");

// Load Saved Theme

const savedTheme =
    localStorage.getItem("portfolioTheme");

if (savedTheme) {

    document.body.classList.add(savedTheme);
    themeSwitcher.value = savedTheme;
}

// Change Theme

themeSwitcher.addEventListener("change", () => {

    document.body.classList.remove(
        "light",
        "blue"
    );

    const selectedTheme =
        themeSwitcher.value;

    if (selectedTheme !== "dark") {
        document.body.classList.add(selectedTheme);
    }

    localStorage.setItem(
        "portfolioTheme",
        selectedTheme
    );
});


// =======================
// SCROLL REVEAL EFFECT
// =======================

const revealElements =
    document.querySelectorAll(
        ".card, .skill-card"
    );

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {

            element.style.opacity = "1";
            element.style.transform =
                "translateY(0)";

        }
    });
}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


// =======================
// ACTIVE NAV LINK
// =======================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
        ) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }
    });
});


// =======================
// PROFILE IMAGE HOVER
// =======================

const profileImage =
    document.querySelector(".hero-image img");

if (profileImage) {

    profileImage.addEventListener(
        "mouseenter",
        () => {
            profileImage.style.transform =
                "scale(1.05)";
        }
    );

    profileImage.addEventListener(
        "mouseleave",
        () => {
            profileImage.style.transform =
                "scale(1)";
        }
    );
}


// =======================
// YEAR AUTO UPDATE
// =======================

const footer =
    document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} Aakash Kumar Verma. All Rights Reserved.`;
}