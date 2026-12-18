
// =========================================
// MOBILE NAVIGATION
// =========================================

const menuButton = document.querySelector(".menu-toggle");

const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// =========================================
// CONTACT FORM
// =========================================

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = formData.get("name");

        const email = formData.get("email");

        const message = formData.get("message");

        // CHANGE TO YOUR REAL EMAIL
        const recipient = "yourname@email.com";

        const subject = encodeURIComponent(
            `Portfolio enquiry from ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        );

        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;

        const note = document.querySelector("#formNote");

        if (note) {

            note.textContent =
                "Your email app should open with the message ready to send.";

        }

    });

}
