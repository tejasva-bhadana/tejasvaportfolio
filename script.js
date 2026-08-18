/* =========================================================
   TEJASVA BHADANA
   PERSONAL PORTFOLIO
   Main JavaScript
========================================================= */


/* =========================================================
   DOM ELEMENTS
========================================================= */

const loader = document.getElementById("loader");

const navbar = document.getElementById("navbar");

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const mobileMenu =
    document.getElementById("mobileMenu");

const currentYear =
    document.getElementById("currentYear");

const projectModal =
    document.getElementById("projectModal");

const modalClose =
    document.getElementById("modalClose");


/* =========================================================
   LOADER
========================================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 500);

});


/* =========================================================
   CURRENT YEAR
========================================================= */

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   NAVBAR SCROLL
========================================================= */

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================================================
   MOBILE MENU
========================================================= */

mobileMenuButton.addEventListener("click", () => {

    const isOpen =
        mobileMenu.classList.toggle("open");

    mobileMenuButton.classList.toggle(
        "active",
        isOpen
    );

    mobileMenuButton.setAttribute(
        "aria-expanded",
        isOpen
    );

    document.body.style.overflow =
        isOpen ? "hidden" : "";

});


/* Close mobile menu after clicking a link */

const mobileLinks =
    mobileMenu.querySelectorAll("a");

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("open");

        mobileMenuButton.classList.remove("active");

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.style.overflow = "";

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   PROJECT MODAL
========================================================= */

const projectCards =
    document.querySelectorAll(".project-card");


function openProject(projectKey) {

    const project =
        siteData.projects[projectKey];

    if (!project) return;


    document.getElementById(
        "modalCategory"
    ).textContent =
        project.category;


    document.getElementById(
        "modalTitle"
    ).textContent =
        project.title;


    document.getElementById(
        "modalDescription"
    ).textContent =
        project.description;


    document.getElementById(
        "modalProblem"
    ).textContent =
        project.problem;


    document.getElementById(
        "modalIdea"
    ).textContent =
        project.idea;


    document.getElementById(
        "modalRole"
    ).textContent =
        project.role;


    document.getElementById(
        "modalLearning"
    ).textContent =
        project.learning;


    document.getElementById(
        "modalStatus"
    ).textContent =
        project.status;


    projectModal.classList.add("open");

    document.body.classList.add("modal-open");

}


projectCards.forEach(card => {

    card.addEventListener("click", () => {

        const projectKey =
            card.dataset.project;

        openProject(projectKey);

    });

});


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

    projectModal.classList.remove("open");

    document.body.classList.remove("modal-open");

}


modalClose.addEventListener(
    "click",
    closeModal
);


/* Close by clicking background */

projectModal
    .querySelector(".modal-backdrop")
    .addEventListener(
        "click",
        closeModal
    );


/* Close with Escape */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        projectModal.classList.contains("open")
    ) {

        closeModal();

    }

});


/* =========================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) return;


        const target =
            document.querySelector(targetId);

        if (!target) return;


        event.preventDefault();

        const navbarHeight =
            navbar.offsetHeight;


        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight;


        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("main section[id]");

const navLinks =
    document.querySelectorAll(
        ".desktop-nav a"
    );


const activeObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId =
                        entry.target.getAttribute("id");


                    navLinks.forEach(link => {

                        link.style.color = "";

                    });


                    const activeLink =
                        document.querySelector(
                            `.desktop-nav a[href="#${currentId}"]`
                        );


                    if (activeLink) {

                        activeLink.style.color =
                            "var(--black)";

                    }

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );


sections.forEach(section => {

    activeObserver.observe(section);

});


/* =========================================================
   SUBTLE MOUSE EFFECT ON HERO
========================================================= */

const hero =
    document.querySelector(".hero");

const heroGrid =
    document.querySelector(".hero-grid");


if (
    hero &&
    heroGrid &&
    window.matchMedia(
        "(pointer: fine)"
    ).matches
) {

    hero.addEventListener(
        "mousemove",
        event => {

            const x =
                (event.clientX / window.innerWidth - .5) * 12;

            const y =
                (event.clientY / window.innerHeight - .5) * 12;


            heroGrid.style.transform =
                `translate(${x}px, ${y}px)`;

        }
    );


    hero.addEventListener(
        "mouseleave",
        () => {

            heroGrid.style.transform =
                "translate(0, 0)";

        }
    );

}


/* =========================================================
   CONTACT PLACEHOLDER PROTECTION
========================================================= */

document.querySelectorAll(
    'a[href^="[YOUR"]'
).forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        alert(
            "Add your real contact link in data.js or index.html first."
        );

    });

});