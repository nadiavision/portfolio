
// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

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

} else {

    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });

}


// =========================================
// CURSOR GLOW EFFECT
// =========================================

const glow = document.querySelector(".cursor-glow");

if (
    glow &&
    window.matchMedia("(pointer: fine)").matches
) {

    window.addEventListener("pointermove", event => {

        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;

    });

}
