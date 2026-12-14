
const portraitColor = document.querySelector(".portrait-color");
const portraitBack = document.querySelector(".portrait-back");

let ticking = false;

function updatePortrait() {
    const scrollPosition = window.scrollY;

    if (scrollPosition > 120) {
        portraitColor.style.opacity = "0";
        portraitBack.style.opacity = "1";
    } else {
        portraitColor.style.opacity = "1";
        portraitBack.style.opacity = "0";
    }

    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(updatePortrait);
        ticking = true;
    }
});

updatePortrait();



/* ABOUT WORD-BY-WORD REVEAL */

const revealParagraphs = document.querySelectorAll(".reveal-text");

revealParagraphs.forEach(paragraph => {
    const words = paragraph.textContent.trim().split(/\s+/);

    paragraph.innerHTML = words
        .map(word => `<span class="reveal-word">${word}</span>`)
        .join(" ");
});

const revealWords = document.querySelectorAll(".reveal-word");

function updateTextReveal() {
    revealWords.forEach(word => {
        const rect = word.getBoundingClientRect();

        if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
            word.classList.add("active");
        } else {
            word.classList.remove("active");
        }
    });
}

window.addEventListener("scroll", updateTextReveal, { passive: true });
window.addEventListener("resize", updateTextReveal);

updateTextReveal();




/* WEBSITE-WIDE SCROLL REVEAL */

const revealElements = document.querySelectorAll(`
    .hero-text,
    #about > h2,
    .statement-content h2,
    .statement-content p,
    #exploring > h2,
    #exploring .eyebrow,
    .card,
    .education .section-heading,
    .education-card,
    .contact > .eyebrow,
    .contact > h2,
    .contact > p,
    .contact > a,
    #contact-form,
    .social-links,
    footer
`);

revealElements.forEach(element => {
    element.classList.add("scroll-reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
        } else {
            entry.target.classList.remove("is-visible");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
console.log("SCROLL ANIMATION JS LOADED");
console.log("Reveal elements:", revealElements.length);




/* NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.borderBottomColor = "#302e2b";
        navbar.style.background = "rgba(25, 25, 24, 0.72)";
    } else {
        navbar.style.borderBottomColor = "transparent";
        navbar.style.background = "rgba(25, 25, 24, 0.55)";
    }
}, { passive: true });

/* ACTIVE NAVBAR SECTION */

const sections = document.querySelectorAll(
    "#about, #exploring, #education, #contact"
);

const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.35
});

sections.forEach(section => {
    sectionObserver.observe(section);
});




/* CUSTOM CURSOR */
const customCursor = document.querySelector(".custom-cursor");

if (customCursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    window.addEventListener("mousemove", (e) => {
        customCursor.style.left = e.clientX + "px";
        customCursor.style.top = e.clientY + "px";
        customCursor.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
        customCursor.style.opacity = "0";
    });

    document.addEventListener("mouseenter", () => {
        customCursor.style.opacity = "1";
    });

    const clickableElements = document.querySelectorAll("a, button");

    clickableElements.forEach(element => {
        element.addEventListener("mouseenter", () => {
            customCursor.style.width = "42px";
            customCursor.style.height = "42px";
        });

        element.addEventListener("mouseleave", () => {
            customCursor.style.width = "28px";
            customCursor.style.height = "28px";
        });
    });
}


/* MAGNETIC BUTTON EFFECT */

const magneticButtons = document.querySelectorAll(".hero-button");

magneticButtons.forEach(button => {

    button.addEventListener("mousemove", (e) => {
        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translate(0, 0)";
    });

});


/* PAGE LOADER */

window.addEventListener("load", () => {
    const loader = document.querySelector(".page-loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 1900);
});


/* FORMSPREE AJAX SUBMISSION */

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "SENDING...";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {
            formStatus.textContent = "Message sent successfully!";
            formStatus.style.color = "#c87858";
            contactForm.reset();
        } else {
            formStatus.textContent = "Something went wrong. Please try again.";
            formStatus.style.color = "#ff6b6b";
        }

    } catch (error) {
        formStatus.textContent = "Network error. Please try again.";
        formStatus.style.color = "#ff6b6b";
    }

    submitButton.disabled = false;
    submitButton.textContent = "SUBMIT";
});