document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const formNote = document.getElementById("formNote");

    if (!form) return;

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name")
                             .value.trim();

        const email = document.getElementById("email")
                              .value.trim();

        const message = document.getElementById("message")
                                .value.trim();

        const recipient = "n4diatulakma@gmail.com";

        const subject = encodeURIComponent(
            "Portfolio Enquiry from " + name
        );

        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;

        if (formNote) {
            formNote.textContent =
                "Please complete and send your message " +
                "through your email application.";
        }

    });

});