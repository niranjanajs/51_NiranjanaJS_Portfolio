/* =========================================================
   NIRANJANA J S - PERSONAL PORTFOLIO
   JavaScript / DOM
   ========================================================= */


/* =========================================================
   1. PROJECT DATA
   B1 - Store projects in an array of objects
   ========================================================= */

const projects = [
    {
        id: 1,
        title: "AI Based Answer Sheet Evaluation System",
        description:
            "An AI-based answer evaluation system that automatically scores descriptive answers and generates personalized feedback.",
        technologies: ["Python", "AI APIs", "NLP"],
        image: "images/project1.jpg",
        github: "https://github.com/"
    },

    {
        id: 2,
        title: "Blood Bank Token Management WebApp",
        description:
            "A full-stack healthcare asset and ticket management system with authentication, role-based access, real-time communication and analytics dashboards.",
        technologies: ["React", "Node.js", "Express.js", "MongoDB"],
        image: "images/project2.jpg",
        github: "https://github.com/niranjanajs/tokenmanagement"
    },

    {
        id: 3,
        title: "Government ID to JSON Converter",
        description:
            "A Flask-based Government ID extractor using AI APIs, image processing and prompt engineering to automate identity document data extraction.",
        technologies: ["Python", "Flask", "FastAPI", "AI APIs"],
        image: "images/project3.jpg",
        github: "https://github.com/"
    },

    {
        id: 4,
        title: "E-Canteen Management System",
        description:
            "A full-stack E-Canteen Management System providing food ordering, live order tracking, authentication and menu management.",
        technologies: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Socket.IO"
        ],
        image: "images/project4.jpg",
        github: "https://github.com/"
    }
];


/* =========================================================
   2. DOM ELEMENTS
   ========================================================= */

const projectContainer =
    document.getElementById("projectContainer");

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navbar");

const themeToggle =
    document.getElementById("themeToggle");

const contactForm =
    document.getElementById("contactForm");

const modal =
    document.getElementById("projectModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalTechnologies =
    document.getElementById("modalTechnologies");

const modalGithub =
    document.getElementById("modalGithub");

const modalDemo =
    document.getElementById("modalDemo");

const closeModal =
    document.getElementById("closeModal");


/* =========================================================
   3. DYNAMICALLY RENDER PROJECTS
   B1 - DOM MANIPULATION
   ========================================================= */

const renderProjects = () => {

    if (!projectContainer) {
        return;
    }

    projectContainer.innerHTML = projects
        .map(
            ({ id, title, description, technologies, image, github }) => {

                return `
                    <article class="project-card">

                        <div class="project-content">

                            <h3>${title}</h3>

                            <p>
                                ${description}
                            </p>

                            <div class="tech-tags">

                                ${technologies
                                    .map(
                                        technology =>
                                            `<span class="tech-tag">
                                                ${technology}
                                            </span>`
                                    )
                                    .join("")}

                            </div>

                            <div class="project-buttons">

                                <button
                                    type="button"
                                    class="btn btn-small details-btn"
                                    data-id="${id}"
                                >
                                    View Details
                                </button>

                                <a
                                    href="${github}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="btn btn-small"
                                >
                                    GitHub
                                </a>

                            </div>

                        </div>

                    </article>
                `;
            }
        )
        .join("");

    addDetailsButtonEvents();
};


/* =========================================================
   4. PROJECT DETAILS MODAL
   B2 - Interactive UI behaviour
   ========================================================= */

const addDetailsButtonEvents = () => {

    const detailsButtons =
        document.querySelectorAll(".details-btn");

    detailsButtons.forEach(button => {

        button.addEventListener("click", () => {

            const projectId =
                Number(button.dataset.id);

            const selectedProject =
                projects.find(
                    project => project.id === projectId
                );

            if (!selectedProject) {
                return;
            }

            openProjectModal(selectedProject);
        });
    });
};


/* =========================================================
   5. OPEN PROJECT MODAL
   ========================================================= */

const openProjectModal = (project) => {

    if (!modal) {
        return;
    }

    const {
        title,
        description,
        technologies,
        github
    } = project;

    if (modalTitle) {
        modalTitle.textContent = title;
    }

    if (modalDescription) {
        modalDescription.textContent = description;
    }

    if (modalTechnologies) {

        modalTechnologies.innerHTML =
            technologies
                .map(
                    technology =>
                        `<span class="tech-tag">
                            ${technology}
                        </span>`
                )
                .join("");
    }

    if (modalGithub) {
        modalGithub.href = github;
    }

    /*
       If your HTML has a Demo button,
       keep it hidden because no real demo
       URLs have been provided yet.
    */

    if (modalDemo) {
        modalDemo.style.display = "none";
    }

    modal.classList.add("show");

    document.body.classList.add("modal-open");
};


/* =========================================================
   6. CLOSE PROJECT MODAL
   ========================================================= */

const closeProjectModal = () => {

    if (!modal) {
        return;
    }

    modal.classList.remove("show");

    document.body.classList.remove("modal-open");
};


if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeProjectModal
    );
}


if (modal) {

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeProjectModal();
        }

    });
}


/* Close modal using ESC key */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeProjectModal();
    }

});


/* =========================================================
   7. MOBILE NAVIGATION
   B2 - Hamburger menu
   ========================================================= */

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        menuToggle.classList.toggle("active");

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

    });


    /* Close menu after selecting a link */

    const navLinks =
        navMenu.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================================
   8. DARK / LIGHT THEME
   B2 + B4 - Event handling + localStorage
   ========================================================= */


/* Get previously saved theme */

const savedTheme =
    localStorage.getItem("portfolioTheme");


/* Apply saved theme */

if (savedTheme === "dark") {

    document.body.classList.add("dark");

}


/* =========================================================
   9. UPDATE THEME BUTTON
   ========================================================= */

const updateThemeIcon = () => {

    if (!themeToggle) {
        return;
    }

    if (
        document.body.classList.contains("dark")
    ) {

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeToggle.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }
};


updateThemeIcon();


/* =========================================================
   10. THEME TOGGLE EVENT
   ========================================================= */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");


        const currentTheme =
            document.body.classList.contains("dark")
                ? "dark"
                : "light";


        /* Save theme preference */

        localStorage.setItem(
            "portfolioTheme",
            currentTheme
        );


        updateThemeIcon();

    });

}


/* =========================================================
   11. CONTACT FORM VALIDATION
   B3 - Regex validation
   ========================================================= */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        event => {

            /* Prevent page reload */

            event.preventDefault();


            clearFormMessages();


            /* Get form fields */

            const name =
                document.getElementById("name");

            const email =
                document.getElementById("email");

            const message =
                document.getElementById("message");


            /* Get error elements */

            const nameError =
                document.getElementById("nameError");

            const emailError =
                document.getElementById("emailError");

            const messageError =
                document.getElementById("messageError");

            const formStatus =
                document.getElementById("formStatus");


            /* =================================================
               REGULAR EXPRESSIONS
               ================================================= */

            const nameRegex =
                /^[A-Za-z]+(?:\s[A-Za-z]+)+$/;

            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

            const messageRegex =
                /^[\s\S]{10,500}$/;


            let isValid = true;


            /* =================================================
               NAME VALIDATION
               ================================================= */

            if (
                !name ||
                !nameRegex.test(name.value.trim())
            ) {

                if (nameError) {

                    nameError.textContent =
                        "Please enter your full name.";

                }

                if (name) {
                    name.classList.add("input-error");
                }

                isValid = false;

            } else {

                name.classList.add(
                    "input-success"
                );

            }


            /* =================================================
               EMAIL VALIDATION
               ================================================= */

            if (
                !email ||
                !emailRegex.test(email.value.trim())
            ) {

                if (emailError) {

                    emailError.textContent =
                        "Please enter a valid email address.";

                }

                if (email) {
                    email.classList.add("input-error");
                }

                isValid = false;

            } else {

                email.classList.add(
                    "input-success"
                );

            }


            /* =================================================
               MESSAGE VALIDATION
               ================================================= */

            if (
                !message ||
                !messageRegex.test(message.value.trim())
            ) {

                if (messageError) {

                    messageError.textContent =
                        "Message must contain at least 10 characters.";

                }

                if (message) {
                    message.classList.add("input-error");
                }

                isValid = false;

            } else {

                message.classList.add(
                    "input-success"
                );

            }


            /* =================================================
               FORM SUCCESS
               ================================================= */

            if (isValid) {

                if (formStatus) {

                    formStatus.textContent =
                        "Thank you! Your message has been validated successfully.";

                    formStatus.classList.add("show");

                }


                contactForm.reset();


                /* Remove success message after 5 seconds */

                setTimeout(() => {

                    if (formStatus) {

                        formStatus.classList.remove(
                            "show"
                        );

                        formStatus.textContent = "";

                    }

                }, 5000);

            }

        }
    );

}


/* =========================================================
   12. CLEAR FORM VALIDATION MESSAGES
   ========================================================= */

const clearFormMessages = () => {

    /* Clear error messages */

    const errorElements =
        document.querySelectorAll(
            ".error-message"
        );


    errorElements.forEach(element => {

        element.textContent = "";

    });


    /* Remove input status classes */

    const inputElements =
        document.querySelectorAll(
            "#contactForm input, #contactForm textarea"
        );


    inputElements.forEach(input => {

        input.classList.remove(
            "input-error",
            "input-success"
        );

    });


    /* Clear success message */

    const formStatus =
        document.getElementById("formStatus");


    if (formStatus) {

        formStatus.classList.remove("show");

        formStatus.textContent = "";

    }

};


/* =========================================================
   13. REAL-TIME NAME VALIDATION
   B3 - Validate while typing
   ========================================================= */

const validateName = () => {

    const name =
        document.getElementById("name");

    const error =
        document.getElementById("nameError");


    if (!name || !error) {
        return;
    }


    const nameRegex =
        /^[A-Za-z]+(?:\s[A-Za-z]+)+$/;


    if (name.value.trim() === "") {

        error.textContent = "";

        name.classList.remove(
            "input-error",
            "input-success"
        );

    }

    else if (
        !nameRegex.test(
            name.value.trim()
        )
    ) {

        error.textContent =
            "Enter your first and last name.";

        name.classList.add(
            "input-error"
        );

        name.classList.remove(
            "input-success"
        );

    }

    else {

        error.textContent = "";

        name.classList.add(
            "input-success"
        );

        name.classList.remove(
            "input-error"
        );

    }

};


/* =========================================================
   14. REAL-TIME EMAIL VALIDATION
   ========================================================= */

const validateEmail = () => {

    const email =
        document.getElementById("email");

    const error =
        document.getElementById("emailError");


    if (!email || !error) {
        return;
    }


    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


    if (email.value.trim() === "") {

        error.textContent = "";

        email.classList.remove(
            "input-error",
            "input-success"
        );

    }

    else if (
        !emailRegex.test(
            email.value.trim()
        )
    ) {

        error.textContent =
            "Enter a valid email address.";

        email.classList.add(
            "input-error"
        );

        email.classList.remove(
            "input-success"
        );

    }

    else {

        error.textContent = "";

        email.classList.add(
            "input-success"
        );

        email.classList.remove(
            "input-error"
        );

    }

};


/* =========================================================
   15. REAL-TIME MESSAGE VALIDATION
   ========================================================= */

const validateMessage = () => {

    const message =
        document.getElementById("message");

    const error =
        document.getElementById("messageError");


    if (!message || !error) {
        return;
    }


    if (message.value.trim() === "") {

        error.textContent = "";

        message.classList.remove(
            "input-error",
            "input-success"
        );

    }

    else if (
        message.value.trim().length < 10
    ) {

        error.textContent =
            "Message must contain at least 10 characters.";

        message.classList.add(
            "input-error"
        );

        message.classList.remove(
            "input-success"
        );

    }

    else if (
        message.value.trim().length > 500
    ) {

        error.textContent =
            "Message cannot exceed 500 characters.";

        message.classList.add(
            "input-error"
        );

        message.classList.remove(
            "input-success"
        );

    }

    else {

        error.textContent = "";

        message.classList.add(
            "input-success"
        );

        message.classList.remove(
            "input-error"
        );

    }

};


/* =========================================================
   16. REAL-TIME VALIDATION EVENTS
   ========================================================= */

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const messageInput =
    document.getElementById("message");


if (nameInput) {

    nameInput.addEventListener(
        "input",
        validateName
    );

}


if (emailInput) {

    emailInput.addEventListener(
        "input",
        validateEmail
    );

}


if (messageInput) {

    messageInput.addEventListener(
        "input",
        validateMessage
    );

}


/* =========================================================
   17. SCROLL-TO-TOP BUTTON
   ========================================================= */

const scrollTopButton =
    document.getElementById("scrollTop");


if (scrollTopButton) {

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 400) {

                scrollTopButton.classList.add(
                    "show"
                );

            } else {

                scrollTopButton.classList.remove(
                    "show"
                );

            }

        }
    );


    scrollTopButton.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   18. ACTIVE NAVIGATION LINK
   ========================================================= */

const sections =
    document.querySelectorAll(
        "main section"
    );


const navigationLinks =
    document.querySelectorAll(
        ".navbar a"
    );


window.addEventListener(
    "scroll",
    () => {

        let currentSection = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;


            if (
                window.scrollY >= sectionTop
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navigationLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            const target =
                link.getAttribute("href");


            if (
                target === `#${currentSection}`
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);


/* =========================================================
   19. CURRENT YEAR
   ========================================================= */

const currentYear =
    document.getElementById(
        "currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   20. INITIAL PROJECT RENDER
   B1 - DOM Rendering
   ========================================================= */

renderProjects();


/* =========================================================
   21. CONSOLE MESSAGE
   ========================================================= */

console.log(
    "Niranjana J S Portfolio loaded successfully."
);
// =================================
// CUTE MOUSE SPARKLE EFFECT
// =================================

const cursorSparkle = document.createElement("div");
cursorSparkle.className = "cursor-sparkle";
document.body.appendChild(cursorSparkle);

let lastTrailTime = 0;

document.addEventListener("mousemove", (event) => {
    const { clientX, clientY } = event;

    cursorSparkle.style.left = `${clientX}px`;
    cursorSparkle.style.top = `${clientY}px`;

    // Create small trail particles
    const currentTime = Date.now();

    if (currentTime - lastTrailTime > 80) {
        const trail = document.createElement("div");
        trail.className = "cursor-trail";

        trail.style.left = `${clientX}px`;
        trail.style.top = `${clientY}px`;

        document.body.appendChild(trail);

        setTimeout(() => {
            trail.remove();
        }, 700);

        lastTrailTime = currentTime;
    }
});