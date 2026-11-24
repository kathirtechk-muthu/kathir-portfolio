
// Run after the HTML page loads
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // 1. Scroll Reveal Animation
    // ==============================

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealItems.forEach(function (item) {
            revealObserver.observe(item);
        });

    } else {

        revealItems.forEach(function (item) {
            item.classList.add("visible");
        });

    }


    // ==============================
    // 2. Mobile Navbar Close
    // ==============================

    const navbarMenu = document.getElementById("navbarMenu");

    const navLinks = document.querySelectorAll(
        "#navbarMenu .nav-link"
    );

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navbarMenu.classList.contains("show")) {

                bootstrap.Collapse
                    .getOrCreateInstance(navbarMenu)
                    .hide();

            }

        });

    });


    // ==============================
    // 3. Back To Top Button
    // ==============================

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {

        if (window.scrollY > 450) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ==============================
    // 4. Automatic Footer Year
    // ==============================

    const currentYear = document.getElementById("currentYear");

    currentYear.textContent = new Date().getFullYear();


    // ==============================
    // 5. Contact Form
    // ==============================

    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check required fields
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Get form values
        const name = document.getElementById("contactName").value.trim();

        const email = document.getElementById("contactEmail").value.trim();

        const subject = document.getElementById("contactSubject").value.trim();

        const message = document.getElementById("contactMessage").value.trim();


        // Prevent empty spaces
        if (!name || !email || !subject || !message) {

            formMessage.textContent = "Please fill in all fields.";

            return;

        }


        // Prepare email
        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


        formMessage.textContent =
            "Opening your default email application...";


        // Open visitor's email application
        window.location.href =
            "mailto:kathirtech.k@gmail.com" +
            "?subject=" + mailSubject +
            "&body=" + mailBody;

    });

});
