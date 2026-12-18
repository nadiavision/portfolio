/* =====================================
   RESEARCH PAPER COLLECTION
===================================== */

const papers = [
    {
        title: "Node Mobility Control",

        description:
            "Performance comparison of Random Waypoint (RWP) and Reference Point Group Mobility (RPGM) using AODV routing protocol in MANET.",

        pdf: "research/NETSIMULATION.pdf"
    }
];


/* =====================================
   SELECT ELEMENTS
===================================== */

const filterButtons =
    document.querySelectorAll(".project-filters .filter-btn");

const projectCards =
    document.querySelectorAll(".projects-grid .project-card");


// Graphic Design Portfolio

const graphicPortfolio =
    document.getElementById("graphicPortfolio");

const graphicImagePreview =
    document.getElementById("graphicImagePreview");

const graphicFilters =
    document.querySelectorAll(".graphic-filter");

const graphicCategories =
    document.querySelectorAll(".graphic-category");

const graphicItems =
    document.querySelectorAll(".graphic-item");


// Research Portfolio

const researchModal =
    document.getElementById("researchModal");

const researchGallery =
    document.getElementById("researchGallery");


// Image Preview

const graphicPreviewImage =
    document.getElementById("graphicPreviewImage");

const graphicPreviewTitle =
    document.getElementById("graphicPreviewTitle");

const graphicPreviewDescription =
    document.getElementById("graphicPreviewDescription");

const graphicImageCounter =
    document.getElementById("graphicImageCounter");


// Image Navigation

let currentGraphicIndex = 0;

let visibleGraphicItems = [];


/* =====================================
   PROJECT CATEGORY FILTER
===================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory =
            button.dataset.filter;

        // Remove previous active state

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        // Activate selected filter

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Filter main project cards

        projectCards.forEach(card => {

            const cardCategory =
                card.dataset.category;

            const isVisible =
                selectedCategory === "all" ||
                selectedCategory === cardCategory;

            card.classList.toggle(
                "hidden",
                !isVisible
            );

            card.hidden = !isVisible;

        });

    });

});


/* =====================================
   OPEN POPUP
===================================== */

function openModal(modal) {

    if (!modal) {

        console.error(
            "Popup HTML element not found."
        );

        return;

    }

    if (!modal.open) {

        modal.showModal();

        document.body.classList.add(
            "modal-open"
        );

        document.body.classList.add(
            "graphic-modal-open"
        );

        modal.scrollTop = 0;

    }

}


/* =====================================
   CLOSE POPUP
===================================== */

function closeModal(modal) {

    if (modal && modal.open) {

        modal.close();

    }

}


/* =====================================
   RESTORE BODY SCROLL
===================================== */

function restoreBodyScroll() {

    const openedModal =
        document.querySelector("dialog[open]");

    if (!openedModal) {

        document.body.classList.remove(
            "modal-open"
        );

        document.body.classList.remove(
            "graphic-modal-open"
        );

    }

}


/* =====================================
   POPUP EVENT LISTENERS
===================================== */

const allModals = [

    graphicPortfolio,

    graphicImagePreview,

    researchModal

];


allModals.forEach(modal => {

    if (!modal) return;


    // Close button for research modal

    const closeButton =
        modal.querySelector(".modal-close");

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            () => closeModal(modal)
        );

    }


    // Close when clicking outside popup

    modal.addEventListener("click", event => {

        if (event.target !== modal) {

            return;

        }

        const rect =
            modal.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;

        if (outside) {

            closeModal(modal);

        }

    });


    // Restore scrolling when popup closes

    modal.addEventListener(
        "close",
        restoreBodyScroll
    );

});


/* =====================================
   OPEN GRAPHIC DESIGN PORTFOLIO
===================================== */

window.openGraphicPortfolio = function () {

    if (!graphicPortfolio) {

        console.error(
            "graphicPortfolio modal not found."
        );

        return;

    }

    openModal(graphicPortfolio);

};


/* =====================================
   CLOSE GRAPHIC DESIGN PORTFOLIO
===================================== */

window.closeGraphicPortfolio = function () {

    closeModal(graphicImagePreview);

    closeModal(graphicPortfolio);

};


/* =====================================
   GRAPHIC DESIGN CATEGORY FILTER
===================================== */

graphicFilters.forEach(button => {

    button.setAttribute(

        "aria-pressed",

        String(
            button.classList.contains("active")
        )

    );


    button.addEventListener("click", () => {

        const selectedCategory =
            button.dataset.designFilter;


        // Remove active state

        graphicFilters.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute(
                "aria-pressed",
                "false"
            );

        });


        // Activate selected category

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );


        // Show selected design category

        graphicCategories.forEach(category => {

            const categoryName =
                category.dataset.designCategory;

            category.hidden =

                selectedCategory !== "all" &&

                selectedCategory !== categoryName;

        });

    });

});


/* =====================================
   OPEN FULL-SIZE ARTWORK
===================================== */

graphicItems.forEach(item => {

    const imageContainer =
        item.querySelector(".graphic-image");

    const image =
        item.querySelector("img");

    const title =
        item.querySelector("h4");

    if (!imageContainer || !image || !title) {

        return;

    }


    // Accessibility

    imageContainer.setAttribute(
        "tabindex",
        "0"
    );

    imageContainer.setAttribute(
        "role",
        "button"
    );

    imageContainer.setAttribute(

        "aria-label",

        "View artwork: " + title.textContent

    );


    // Open selected artwork

    function openArtwork() {

        if (!graphicImagePreview) {

            return;

        }


        // Get artworks from visible categories

        visibleGraphicItems =
            Array.from(graphicItems).filter(card => {

                const category =
                    card.closest(".graphic-category");

                return category && !category.hidden;

            });


        // Find selected artwork

        currentGraphicIndex =
            visibleGraphicItems.indexOf(item);

        if (currentGraphicIndex === -1) {

            return;

        }


        // Update image preview

        updateGraphicPreview();


        // Open image popup

        openModal(graphicImagePreview);

    }


    // Mouse click

    imageContainer.addEventListener(
        "click",
        openArtwork
    );


    // Keyboard accessibility

    imageContainer.addEventListener(
        "keydown",
        event => {

            if (

                event.key === "Enter" ||

                event.key === " "

            ) {

                event.preventDefault();

                openArtwork();

            }

        }
    );

});


/* =====================================
   UPDATE FULL IMAGE PREVIEW
===================================== */

function updateGraphicPreview() {

    const currentItem =
        visibleGraphicItems[currentGraphicIndex];

    if (!currentItem) {

        return;

    }

    const image =
        currentItem.querySelector("img");

    const title =
        currentItem.querySelector("h4");

    const description =
        currentItem.querySelector(
            ".graphic-caption p"
        );


    // Update artwork image

    if (graphicPreviewImage && image) {

        graphicPreviewImage.src =
            image.currentSrc || image.src;

        graphicPreviewImage.alt =
            image.alt;

    }


    // Update artwork title

    if (graphicPreviewTitle && title) {

        graphicPreviewTitle.textContent =
            title.textContent;

    }


    // Update artwork description

    if (graphicPreviewDescription) {

        graphicPreviewDescription.textContent =
            description
                ? description.textContent.trim()
                : "";

    }


    // Update image counter

    if (graphicImageCounter) {

        graphicImageCounter.textContent =

            `${currentGraphicIndex + 1} / ${visibleGraphicItems.length}`;

    }

}


/* =====================================
   NEXT & PREVIOUS ARTWORK
===================================== */

window.changeGraphicImage = function (direction) {

    if (visibleGraphicItems.length === 0) {

        return;

    }

    currentGraphicIndex =

        (

            currentGraphicIndex +

            direction +

            visibleGraphicItems.length

        ) % visibleGraphicItems.length;


    updateGraphicPreview();

};


/* =====================================
   CLOSE FULL IMAGE PREVIEW
===================================== */

window.closeGraphicImage = function () {

    closeModal(graphicImagePreview);

};


/* =====================================
   KEYBOARD IMAGE NAVIGATION
===================================== */

document.addEventListener("keydown", event => {

    if (

        !graphicImagePreview ||

        !graphicImagePreview.open

    ) {

        return;

    }


    // Next image

    if (event.key === "ArrowRight") {

        event.preventDefault();

        window.changeGraphicImage(1);

    }


    // Previous image

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        window.changeGraphicImage(-1);

    }

});


/* =====================================
   GENERATE RESEARCH PAPER GALLERY
===================================== */

function loadResearchGallery() {

    if (!researchGallery) {

        return;

    }

    researchGallery.innerHTML = "";


    papers.forEach(paper => {

        const item =
            document.createElement("article");

        item.className = "research-item";

        item.innerHTML = `

            <div class="research-icon">

                <i class="fa-solid fa-file-pdf"></i>

            </div>

            <h3>${paper.title}</h3>

            <p>${paper.description}</p>

            <iframe
                class="pdf-preview"
                src="${paper.pdf}"
                title="${paper.title}"
                loading="lazy">
            </iframe>

            <div class="research-actions">

                <a
                    href="${paper.pdf}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pdf-button">

                    <i class="fa-solid fa-eye"></i>

                    OPEN FULL PDF

                </a>

                <a
                    href="${paper.pdf}"
                    download
                    class="pdf-button">

                    <i class="fa-solid fa-download"></i>

                    DOWNLOAD PDF

                </a>

            </div>

        `;

        researchGallery.appendChild(item);

    });

}


/* =====================================
   SHOW RESEARCH POPUP
===================================== */

function showResearch() {

    // Open PDF directly if research modal
    // is not available in projects.html

    if (!researchModal || !researchGallery) {

        if (papers.length > 0) {

            window.open(

                papers[0].pdf,

                "_blank",

                "noopener,noreferrer"

            );

        }

        return;

    }


    loadResearchGallery();

    openModal(researchModal);

}


/* =====================================
   GRAPHIC DESIGN PROJECT CARD
===================================== */

projectCards.forEach(card => {

    const category =
        card.dataset.category;


    if (category === "design") {

        card.style.cursor = "pointer";


        // Click anywhere on Graphic Design card

        card.addEventListener("click", event => {

            // Existing HTML buttons already
            // call openGraphicPortfolio()

            if (

                event.target.closest(
                    ".project-open, .graphic-view-btn, a, button"
                )

            ) {

                return;

            }

            window.openGraphicPortfolio();

        });

    }


    /* =====================================
       RESEARCH PROJECT CARD
    ===================================== */

    if (category === "research") {

        const openButton =
            card.querySelector(".project-open");

        card.style.cursor = "pointer";


        if (openButton) {

            openButton.setAttribute(

                "aria-label",

                "View research papers"

            );


            openButton.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    showResearch();

                }
            );

        }


        // Open research when clicking card

        card.addEventListener("click", event => {

            if (

                event.target.closest(
                    ".project-open, a, button"
                )

            ) {

                return;

            }

            showResearch();

        });

    }

});


/* =====================================
   INITIAL ACTIVE FILTER STATE
===================================== */

filterButtons.forEach(button => {

    button.setAttribute(

        "aria-pressed",

        String(
            button.classList.contains("active")
        )

    );

});