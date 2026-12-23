/* =========================================
   SAI FITNESS STUDIO
   NAVBAR + HERO FORM + FOOTER JAVASCRIPT
========================================= */


/* =========================================
1. MOBILE NAVBAR FUNCTIONALITY
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    // Open or close mobile navigation menu
    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    // Close menu after clicking a navigation link
    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu using Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}



/* =========================================
1B. SMOOTH ENQUIRY SCROLL WITH HEADER OFFSET
========================================= */

const enquiryLinks = document.querySelectorAll('a[href="#heroEnquiryForm"]');

if (enquiryLinks.length > 0) {

    enquiryLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const target =
                document.querySelector(".hero") ||
                document.getElementById("heroEnquiryForm");

            if (target) {

                const header = document.querySelector(".site-header");
                const headerHeight = header ? header.getBoundingClientRect().height : 115;
                const extraGap = 15;
                const targetTop =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    (headerHeight + extraGap);

                window.scrollTo({
                    top: Math.max(0, targetTop),
                    behavior: "smooth"
                });

            }

            const firstInput = document.querySelector(
                "#heroEnquiryForm input, #heroEnquiryForm select"
            );

            if (firstInput) {

                setTimeout(function () {
                    firstInput.focus({ preventScroll: true });
                }, 400);

            }

        });

    });

}



/* =========================================
2. HERO ENQUIRY FORM
   WHATSAPP INTEGRATION
========================================= */

const heroForm = document.getElementById("heroEnquiryForm");

function resetHeroForm() {
    if (heroForm) {
        heroForm.reset();
    }
}

window.addEventListener("pageshow", resetHeroForm);

if (heroForm) {

    heroForm.addEventListener("submit", function (event) {

        // Prevent default form submission
        event.preventDefault();


        // India country code + gym's mobile number
        // Do not add spaces, + signs or hyphens

        const whatsappNumber = "919940412124";


        // Validate WhatsApp number format
        if (!/^\d{10,15}$/.test(whatsappNumber)) {

            alert("Please check the WhatsApp number in script.js.");

            return;

        }


        // Collect form data
        const formData = new FormData(heroForm);

        const name = String(formData.get("name") || "").trim();

        const phone = String(formData.get("phone") || "").trim();

        const enquiry = String(formData.get("enquiry") || "").trim();

        const message = String(formData.get("message") || "").trim();


        // Validate required fields
        if (!name || !/^\d{10}$/.test(phone) || !enquiry) {

            alert(
                "Please enter your name, a valid 10-digit mobile number and select an enquiry."
            );

            return;

        }


        // Prepare WhatsApp message
        const whatsappMessage = [

            "Hello Sai Fitness Studio!",

            "I would like to make an enquiry.",

            "",

            `Name: ${name}`,

            `Mobile Number: ${phone}`,

            `Enquiry: ${enquiry}`,

            `Message: ${message || "Not provided"}`,

            "",

            "Thank you!"

        ].join("\n");


        // Create WhatsApp URL
        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        // Open WhatsApp in a new tab
        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        // Clear form fields after opening WhatsApp
        resetHeroForm();

    });

}



/* =========================================
3. DYNAMIC FOOTER COPYRIGHT YEAR
========================================= */

const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {

    currentYearElement.textContent = String(new Date().getFullYear());

}

(function initGymLightbox() {
    const cards = Array.from(document.querySelectorAll(".gallery-card"));
    const lightbox = document.getElementById("gymLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const zoomLevelEl = document.getElementById("zoomLevel");
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const zoomResetBtn = document.getElementById("zoomResetBtn");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    if (!cards.length || !lightbox || !lightboxImg) return;

    let currentIndex = 0;
    let zoom = 1;

    function applyZoom() {
        lightboxImg.style.transform = `scale(${zoom})`;
        if (zoomLevelEl) zoomLevelEl.textContent = `${Math.round(zoom * 100)}%`;
    }

    function renderSlide(index) {
        currentIndex = (index + cards.length) % cards.length;
        const card = cards[currentIndex];
        const thumb = card.querySelector("img");
        const src = card.dataset.full || (thumb ? thumb.src : "");
        const caption = card.dataset.caption || (thumb ? thumb.alt : "");

        zoom = 1;
        applyZoom();
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
    }

    function openLightbox(index) {
        renderSlide(index);
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = "";
    }

    cards.forEach((card, idx) => card.addEventListener("click", () => openLightbox(idx)));
    zoomInBtn?.addEventListener("click", () => { zoom = Math.min(3, +(zoom + 0.25).toFixed(2)); applyZoom(); });
    zoomOutBtn?.addEventListener("click", () => { zoom = Math.max(0.6, +(zoom - 0.25).toFixed(2)); applyZoom(); });
    zoomResetBtn?.addEventListener("click", () => { zoom = 1; applyZoom(); });
    prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));
    closeBtn?.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox || e.target.id === "lightboxStage") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (lightbox.hidden) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") renderSlide(currentIndex - 1);
        if (e.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
})();

  if (window.location.pathname === "/index.html" || window.location.hash === "#home") {
    window.location.replace("https://saifitnessstudio.online/");
  }
