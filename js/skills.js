
// =====================================
// SKILL PROGRESS BAR ANIMATION
// =====================================

// Read percentage from HTML data-level
document.querySelectorAll(".skill-item").forEach(item => {

    const level = Math.max(
        0,
        Math.min(100, Number(item.dataset.level) || 0)
    );

    item.style.setProperty("--skill-level", level);

    const percent = item.querySelector(".skill-percent");

    if (percent) {
        percent.textContent = `${level}%`;
    }

});


// Animate when skill enters screen
const skillItems = document.querySelectorAll(".skill-item");

if ("IntersectionObserver" in window) {

    const skillObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.25
        }
    );

    skillItems.forEach(item => {
        skillObserver.observe(item);
    });

} else {

    skillItems.forEach(item => {
        item.classList.add("is-visible");
    });

}
