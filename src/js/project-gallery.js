/* =========================================================
   HELAN | PROJECT GALLERY SYSTEM
   ---------------------------------------------------------
   6 Independent Project Galleries
   Up to 20 Images Per Project

   FEATURES:
   - Independent project galleries
   - Dynamic slide generation
   - Lazy loading for gallery images
   - Lazy loading for thumbnails
   - Controlled next-image preloading
   - Shared fullscreen lightbox
   - Keyboard navigation
   - Touch swipe navigation
   - Focus management
   - Accessibility support
   - Persian / English support
   - Short image captions
   - Image loading error handling
========================================================= */

(() => {
    "use strict";

    /* =====================================================
       CONFIGURATION
    ===================================================== */

    const CONFIG = {
        MAX_IMAGES_PER_PROJECT: 20, SWIPE_THRESHOLD: 50,

        GALLERY_ROOT_MARGIN: "300px 0px", THUMBNAIL_ROOT_MARGIN: "0px 160px",

        PRELOAD_NEXT_IMAGE: true,

        PROJECT_IMAGES: {
            "modern-villa": [{
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9454.webp",
                alt: "Modern Villa exterior view in Ramsar, Iran",
                title: "Main Exterior View"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9455.webp",
                alt: "Modern Villa exterior perspective",
                title: "Exterior Perspective"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9456.webp",
                alt: "Modern Villa architectural composition",
                title: "Architectural Composition"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9457.webp",
                alt: "Modern Villa exterior architectural view",
                title: "Exterior View"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9465.webp",
                alt: "Modern Villa architectural perspective",
                title: "Architectural Perspective"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9466.webp",
                alt: "Modern Villa building design",
                title: "Building Design"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9467.webp",
                alt: "Modern Villa exterior detail",
                title: "Exterior Detail"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9468.webp",
                alt: "Modern Villa architectural view",
                title: "Architectural View"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9469.webp",
                alt: "Modern Villa exterior design",
                title: "Exterior Design"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9470.webp",
                alt: "Modern Villa spatial composition",
                title: "Spatial Composition"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9471.webp",
                alt: "Modern Villa architectural detail",
                title: "Architectural Detail"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9472.webp",
                alt: "Modern Villa building perspective",
                title: "Building Perspective"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9473.webp",
                alt: "Modern Villa exterior composition",
                title: "Exterior Composition"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9474.webp",
                alt: "Modern Villa architectural presentation",
                title: "Architectural Presentation"
            }, {
                src: "./assets/images/projects/01%20-%20Modern%20Villa%20Project/IMG_9475.webp",
                alt: "Modern Villa final exterior view",
                title: "Final Exterior View"
            }],

            "pearl-museum": [{
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9807.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9806.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9805.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9804.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9803.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9802.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9801.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9800.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9799.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9798.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9797.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9796.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9795.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9794.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9793.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            }, {
                src: "./assets/images/projects/02%20-%20The%20Pearl%20Museum%20Project/IMG_9792.webp",
                alt: "The Pearl Museum architecture project in Tabriz",
                title: "Main Architectural View"
            },],

            "elementary-school": [
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9965.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9966.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9967.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9968.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9969.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9970.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9971.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9972.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9973.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9974.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9975.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9980.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9979.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9976.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9977.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },
                {
                src: "./assets/images/projects/03%20-%20Elementary%20School%20Project/IMG_9978.webp",
                alt: "Elementary School architecture project in Astara",
                title: "Main Exterior View"
            },

            ],

            "residential-building": [
                {
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0095.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0099.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0101.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0102.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0103.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0100.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0098.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0097.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0096.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0088.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0087.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0089.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0090.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0091.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0092.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            },{
                src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0093.webp",
                alt: "Residential Building architecture project in Tabriz",
                title: "Main Exterior View"
            }, {
                    src: "./assets/images/projects/04%20-%20Residential%20Building%20Project/IMG_0094.webp",
                    alt: "Residential Building architecture project in Tabriz",
                    title: "Main Exterior View"
                },
            ],

            "project-five": [], "project-six": []
        }
    };


    /* =====================================================
       SELECTORS
    ===================================================== */

    const SELECTORS = {
        gallery: "[data-project-gallery]",
        viewport: "[data-gallery-viewport]",
        controls: "[data-gallery-controls]",
        counter: "[data-gallery-counter]",
        previous: "[data-gallery-prev]",
        next: "[data-gallery-next]",
        thumbnails: "[data-gallery-thumbnails]",

        lightbox: "#project-gallery-lightbox",
        lightboxImage: "[data-lightbox-image]",
        lightboxCaption: "[data-lightbox-caption]",
        lightboxCounter: "[data-lightbox-counter]",
        lightboxClose: "[data-lightbox-close]",
        lightboxPrevious: "[data-lightbox-prev]",
        lightboxNext: "[data-lightbox-next]"
    };


    /* =====================================================
       STATE
    ===================================================== */

    const state = {
        galleries: new Map(), activeGallery: null, lightboxOpen: false, returnFocus: null, previousBodyOverflow: ""
    };


    /* =====================================================
       HELPERS
    ===================================================== */

    function $(selector, root = document) {
        if (typeof selector !== "string") {
            console.error("HELAN Gallery: Invalid selector:", selector);

            return null;
        }

        if (!root || typeof root.querySelector !== "function") {
            console.error("HELAN Gallery: Invalid query root:", root);

            return null;
        }

        return root.querySelector(selector);
    }


    function $all(selector, root = document) {
        if (typeof selector !== "string" || !root || typeof root.querySelectorAll !== "function") {
            return [];
        }

        return [...root.querySelectorAll(selector)];
    }


    const pad = value => String(value).padStart(2, "0");


    const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;


    const isPersianPage = () => {
        const lang = (document.documentElement.lang || document.querySelector("section[lang]")?.lang || "en").toLowerCase();

        return lang.startsWith("fa");
    };


    const getMessages = () => {
        if (isPersianPage()) {
            return {
                image: "تصویر",
                open: "نمایش تصویر",
                previous: "تصویر قبلی",
                next: "تصویر بعدی",
                close: "بستن نمایش تصویر",
                show: "نمایش تصویر شماره",
                of: "از"
            };
        }

        return {
            image: "Image",
            open: "Open image",
            previous: "Previous image",
            next: "Next image",
            close: "Close image preview",
            show: "Show image",
            of: "of"
        };
    };


    /* =====================================================
       GALLERY CSS
       -----------------------------------------------------
       Ensures hidden slides cannot overlap.
    ===================================================== */

    function initializeGalleryStyles() {
        if (document.getElementById("helan-gallery-styles")) {
            return;
        }

        const style = document.createElement("style");

        style.id = "helan-gallery-styles";

        style.textContent = `
            [data-gallery-viewport] {
                position: relative;
                overflow: hidden;
                isolation: isolate;
            }

            [data-gallery-viewport] [data-gallery-slide] {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
            }

            [data-gallery-viewport] [data-gallery-slide][hidden],
            [data-gallery-controls][hidden],
            [data-gallery-thumbnails] [hidden] {
                display: none !important;
            }

            [data-gallery-viewport] [data-gallery-slide]:not([hidden]) {
                display: block;
            }

            [data-gallery-viewport] [data-gallery-slide] img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            #project-gallery-lightbox[hidden] {
                display: none !important;
            }
        `;

        document.head.appendChild(style);
    }


    /* =====================================================
       IMAGE PATH
    ===================================================== */

    function resolveImagePath(source) {
        const path = String(source || "").trim();

        if (!path) return "";

        if (/^(https?:|data:|blob:)/i.test(path)) {
            return path;
        }

        if (path.startsWith("/")) {
            return path;
        }

        if (path.startsWith("./assets/")) {
            return path.replace("./assets/", "/assets/");
        }

        if (path.startsWith("../assets/")) {
            return path.replace("../assets/", "/assets/");
        }

        if (path.startsWith("assets/")) {
            return `/${path}`;
        }

        return path;
    }


    /* =====================================================
       NORMALIZE IMAGES
    ===================================================== */

    function normalizeImages(rawImages, root) {
        if (!Array.isArray(rawImages)) {
            return [];
        }

        return rawImages
            .slice(0, CONFIG.MAX_IMAGES_PER_PROJECT)
            .map((item, index) => {
                const source = typeof item === "string" ? item : item?.src;

                if (typeof source !== "string" || !source.trim()) {
                    return null;
                }

                const messages = getMessages();

                return {
                    src: resolveImagePath(source),

                    alt: item?.alt || `${root.dataset.galleryTitle || "Project"} ${messages.image} ${index + 1}`,

                    title: String(item?.title || "").trim()
                };
            })
            .filter(Boolean);
    }


    /* =====================================================
       IMAGE LOADER
    ===================================================== */

    function loadImageElement(img) {
        if (!img || !img.dataset.src) {
            return;
        }

        if (img.hasAttribute("src")) {
            return;
        }

        const source = img.dataset.src;

        // Register listeners BEFORE assigning src.
        img.addEventListener("error", () => {
            console.error("HELAN Gallery: Image could not be loaded:", source);
        }, {once: true});

        img.addEventListener("load", () => {
            img.classList.add("is-loaded");
        }, {once: true});

        img.loading = "eager";
        img.src = source;

        img.removeAttribute("data-src");
    }


    /* =====================================================
       CREATE IMAGE
    ===================================================== */

    function createImageElement(image, index) {
        const img = document.createElement("img");

        img.alt = image.alt;
        img.loading = index === 0 ? "eager" : "lazy";
        img.decoding = "async";
        img.draggable = false;

        img.className = "absolute inset-0 h-full w-full object-cover";

        img.dataset.galleryImageIndex = String(index);
        img.dataset.src = image.src;

        return img;
    }


    /* =====================================================
       CREATE SLIDE
    ===================================================== */

    function createGallerySlide(gallery, image, index) {
        const button = document.createElement("button");
        const messages = getMessages();

        button.type = "button";

        button.className = ["absolute inset-0 block h-full w-full cursor-zoom-in", "focus-visible:outline focus-visible:outline-2", "focus-visible:outline-offset-[-4px]", "focus-visible:outline-brand-primary"].join(" ");

        button.hidden = index !== 0;

        button.dataset.gallerySlide = String(index);

        button.setAttribute("aria-label", `${messages.open}: ${image.title || gallery.title}, ` + `${messages.image} ${index + 1} ${messages.of} ${gallery.images.length}`);

        button.setAttribute("aria-haspopup", "dialog");

        button.append(createImageElement(image, index));

        button.addEventListener("click", () => {
            openLightbox(gallery, index);
        });

        return button;
    }


    /* =====================================================
       CREATE THUMBNAIL
    ===================================================== */

    function createThumbnail(gallery, image, index) {
        const button = document.createElement("button");
        const messages = getMessages();

        button.type = "button";

        button.className = ["h-16 w-24 shrink-0 overflow-hidden", "border border-brand-secondary/25", "transition-opacity duration-200", "hover:opacity-80", "focus-visible:outline focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-brand-primary"].join(" ");

        button.dataset.thumbnailIndex = String(index);

        button.setAttribute("aria-label", `${messages.show} ${index + 1}: ${image.title || image.alt}`);

        button.setAttribute("aria-pressed", String(index === 0));

        const img = document.createElement("img");

        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.draggable = false;

        img.dataset.src = image.src;

        img.className = "h-full w-full object-cover";

        button.append(img);

        button.addEventListener("click", () => {
            activateGallery(gallery);
            setActiveImage(gallery, index, true);
        });

        return button;
    }


    /* =====================================================
       LOAD ACTIVE IMAGE
    ===================================================== */

    function loadActiveImage(gallery) {
        if (!gallery) return;

        const slide = gallery.slides[gallery.activeIndex];

        if (!slide) return;

        loadImageElement($("img", slide));
    }


    /* =====================================================
       THUMBNAIL LAZY LOADING
    ===================================================== */

    function initializeThumbnailLazyLoading(gallery) {
        const container = gallery.thumbnailContainer;

        if (!container || gallery.thumbnailObserver) {
            return;
        }

        const images = $all("img[data-src]", container);

        if (!images.length) return;

        if (!("IntersectionObserver" in window)) {
            images.forEach(loadImageElement);
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                loadImageElement(entry.target);

                observer.unobserve(entry.target);
            });
        }, {
            root: container, rootMargin: CONFIG.THUMBNAIL_ROOT_MARGIN, threshold: 0.01
        });

        images.forEach(img => {
            observer.observe(img);
        });

        gallery.thumbnailObserver = observer;
    }


    /* =====================================================
       ACTIVATE GALLERY
    ===================================================== */

    function activateGallery(gallery) {
        if (!gallery || gallery.activated) {
            return;
        }

        gallery.activated = true;

        loadActiveImage(gallery);

        initializeThumbnailLazyLoading(gallery);
    }


    /* =====================================================
       PRELOAD NEXT IMAGE
    ===================================================== */

    function preloadNextImage(gallery) {
        if (!CONFIG.PRELOAD_NEXT_IMAGE || !gallery || gallery.images.length < 2) {
            return;
        }

        const nextIndex = (gallery.activeIndex + 1) % gallery.images.length;

        const nextSlide = gallery.slides[nextIndex];

        if (!nextSlide) return;

        loadImageElement($("img", nextSlide));
    }


    /* =====================================================
       THUMBNAIL SCROLL
    ===================================================== */

    function scrollThumbnailIntoView(container, button) {
        if (!container || !button) return;

        const containerRect = container.getBoundingClientRect();

        const buttonRect = button.getBoundingClientRect();

        let delta = 0;

        if (buttonRect.left < containerRect.left) {
            delta = buttonRect.left - containerRect.left - 12;
        } else if (buttonRect.right > containerRect.right) {
            delta = buttonRect.right - containerRect.right + 12;
        }

        if (delta) {
            container.scrollBy({
                left: delta, behavior: prefersReducedMotion() ? "auto" : "smooth"
            });
        }
    }


    /* =====================================================
       UPDATE COUNTER
    ===================================================== */

    function updateGalleryCounter(gallery) {
        if (!gallery.counter) return;

        gallery.counter.textContent = `${pad(gallery.activeIndex + 1)} / ${pad(gallery.images.length)}`;
    }


    /* =====================================================
       SET ACTIVE IMAGE
    ===================================================== */

    function setActiveImage(gallery, index, userInitiated = false) {
        if (!gallery || !gallery.images.length) {
            return;
        }

        activateGallery(gallery);

        const total = gallery.images.length;

        gallery.activeIndex = ((index % total) + total) % total;

        gallery.slides.forEach((slide, slideIndex) => {
            const active = slideIndex === gallery.activeIndex;

            slide.hidden = !active;

            if (active) {
                loadImageElement($("img", slide));
            }
        });

        gallery.thumbnails.forEach((thumbnail, thumbnailIndex) => {
            const active = thumbnailIndex === gallery.activeIndex;

            thumbnail.setAttribute("aria-pressed", String(active));

            thumbnail.classList.toggle("opacity-50", !active);

            thumbnail.classList.toggle("opacity-100", active);
        });

        updateGalleryCounter(gallery);

        const disabled = total < 2;

        if (gallery.previous) {
            gallery.previous.disabled = disabled;

            gallery.previous.setAttribute("aria-disabled", String(disabled));
        }

        if (gallery.next) {
            gallery.next.disabled = disabled;

            gallery.next.setAttribute("aria-disabled", String(disabled));
        }

        scrollThumbnailIntoView(gallery.thumbnailContainer, gallery.thumbnails[gallery.activeIndex]);

        if (userInitiated) {
            preloadNextImage(gallery);
        }

        if (state.lightboxOpen && state.activeGallery === gallery) {
            renderLightbox();
        }
    }


    /* =====================================================
       GALLERY NAVIGATION
    ===================================================== */

    function moveGallery(gallery, direction) {
        if (!gallery || gallery.images.length < 2) {
            return;
        }

        setActiveImage(gallery, gallery.activeIndex + direction, true);
    }


    /* =====================================================
       LIGHTBOX ELEMENTS
    ===================================================== */

    function getLightboxElements() {
        const root = document.querySelector(SELECTORS.lightbox);

        if (!root) return null;

        return {
            root,

            image: $(SELECTORS.lightboxImage, root),
            caption: $(SELECTORS.lightboxCaption, root),
            counter: $(SELECTORS.lightboxCounter, root),

            close: $(SELECTORS.lightboxClose, root),
            previous: $(SELECTORS.lightboxPrevious, root),
            next: $(SELECTORS.lightboxNext, root)
        };
    }


    /* =====================================================
       RENDER LIGHTBOX
    ===================================================== */

    function renderLightbox() {
        const elements = getLightboxElements();
        const gallery = state.activeGallery;

        if (!elements || !gallery) return;

        const image = gallery.images[gallery.activeIndex];

        if (!image || !elements.image) return;

        if (elements.image.getAttribute("src") !== image.src) {
            elements.image.src = image.src;
        }

        elements.image.alt = image.alt;

        if (elements.caption) {
            elements.caption.textContent = image.title || "";

            elements.caption.hidden = !image.title;
        }

        if (elements.counter) {
            elements.counter.textContent = `${pad(gallery.activeIndex + 1)} / ${pad(gallery.images.length)}`;
        }

        const disabled = gallery.images.length < 2;

        if (elements.previous) {
            elements.previous.disabled = disabled;

            elements.previous.setAttribute("aria-disabled", String(disabled));
        }

        if (elements.next) {
            elements.next.disabled = disabled;

            elements.next.setAttribute("aria-disabled", String(disabled));
        }
    }


    /* =====================================================
       OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(gallery, index) {
        const elements = getLightboxElements();

        if (!elements || !elements.image) {
            console.error("HELAN Gallery: Lightbox HTML is missing or incomplete.");

            return;
        }

        state.activeGallery = gallery;

        state.returnFocus = document.activeElement;

        state.previousBodyOverflow = document.body.style.overflow;

        state.lightboxOpen = true;

        activateGallery(gallery);

        setActiveImage(gallery, index);

        elements.root.hidden = false;

        elements.root.classList.remove("hidden");
        elements.root.classList.add("flex");

        elements.root.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        renderLightbox();

        elements.close?.focus();
    }


    /* =====================================================
       CLOSE LIGHTBOX
    ===================================================== */

    function closeLightbox() {
        const elements = getLightboxElements();

        if (!elements || !state.lightboxOpen) {
            return;
        }

        state.lightboxOpen = false;

        elements.root.classList.add("hidden");
        elements.root.classList.remove("flex");

        elements.root.hidden = true;

        elements.root.setAttribute("aria-hidden", "true");

        if (elements.image) {
            elements.image.removeAttribute("src");
            elements.image.alt = "";
        }

        if (elements.caption) {
            elements.caption.textContent = "";
            elements.caption.hidden = true;
        }

        if (elements.counter) {
            elements.counter.textContent = "";
        }

        document.body.style.overflow = state.previousBodyOverflow;

        const target = state.returnFocus;

        state.returnFocus = null;
        state.activeGallery = null;

        if (target instanceof HTMLElement && target.isConnected) {
            target.focus();
        }
    }


    /* =====================================================
       LIGHTBOX NAVIGATION
    ===================================================== */

    function moveLightbox(direction) {
        if (!state.lightboxOpen || !state.activeGallery) {
            return;
        }

        moveGallery(state.activeGallery, direction);
    }


    /* =====================================================
       FOCUS MANAGEMENT
    ===================================================== */

    function getFocusableElements(root) {
        return $all(["button:not([disabled])", "a[href]", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", '[tabindex]:not([tabindex="-1"])'].join(","), root).filter(element => (!element.hidden && element.getAttribute("aria-hidden") !== "true" && element.getClientRects().length > 0));
    }


    /* =====================================================
       KEYBOARD NAVIGATION
    ===================================================== */

    function handleDocumentKeydown(event) {
        if (!state.lightboxOpen) return;

        if (event.key === "Escape") {
            event.preventDefault();
            closeLightbox();
            return;
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            moveLightbox(-1);
            return;
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            moveLightbox(1);
            return;
        }

        if (event.key === "Tab") {
            const elements = getLightboxElements();

            if (!elements) return;

            const focusable = getFocusableElements(elements.root);

            if (!focusable.length) {
                event.preventDefault();
                elements.root.focus();
                return;
            }

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    }


    /* =====================================================
       TOUCH SWIPE
    ===================================================== */

    function addSwipeNavigation(element, onPrevious, onNext) {
        if (!element) return;

        let startX = 0;
        let startY = 0;

        element.addEventListener("touchstart", event => {
            const touch = event.changedTouches[0];

            startX = touch.clientX;
            startY = touch.clientY;
        }, {passive: true});

        element.addEventListener("touchend", event => {
            const touch = event.changedTouches[0];

            const deltaX = touch.clientX - startX;

            const deltaY = touch.clientY - startY;

            if (Math.abs(deltaX) < CONFIG.SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) {
                return;
            }

            if (deltaX > 0) {
                onPrevious();
            } else {
                onNext();
            }
        }, {passive: true});
    }


    /* =====================================================
       INITIALIZE GALLERY
    ===================================================== */

    function initializeGallery(root) {
        const key = root.dataset.projectGallery;

        // Prevent duplicate initialization.
        if (state.galleries.has(key)) {
            return state.galleries.get(key);
        }

        // IMPORTANT:
        // Correct order is $(selector, root).
        const viewport = $(SELECTORS.viewport, root);
        const controls = $(SELECTORS.controls, root);
        const thumbnailContainer = $(SELECTORS.thumbnails, root);

        const counter = $(SELECTORS.counter, root);
        const previous = $(SELECTORS.previous, root);
        const next = $(SELECTORS.next, root);

        if (!viewport) {
            console.error(`HELAN Gallery: Viewport not found for "${key}".`, root);

            return null;
        }

        const images = normalizeImages(CONFIG.PROJECT_IMAGES[key], root);

        if (!images.length) {
            if (controls) {
                controls.hidden = true;
                controls.classList.add("hidden");
            }

            root.hidden = true;

            root.setAttribute("aria-hidden", "true");

            return null;
        }

        root.hidden = false;
        root.removeAttribute("aria-hidden");

        const gallery = {
            key,
            root,

            title: root.dataset.galleryTitle || key,
            number: root.dataset.galleryNumber || "",
            category: root.dataset.galleryCategory || "",
            location: root.dataset.galleryLocation || "",

            images,
            activeIndex: 0,

            viewport,
            controls,

            counter,
            previous,
            next,

            thumbnailContainer,

            slides: [],
            thumbnails: [],

            thumbnailObserver: null,
            activated: false
        };


        /* CREATE SLIDES */

        const slideFragment = document.createDocumentFragment();

        images.forEach((image, index) => {
            const slide = createGallerySlide(gallery, image, index);

            gallery.slides.push(slide);

            slideFragment.append(slide);
        });

        viewport.append(slideFragment);


        /* CREATE THUMBNAILS */

        if (thumbnailContainer) {
            const thumbnailFragment = document.createDocumentFragment();

            images.forEach((image, index) => {
                const thumbnail = createThumbnail(gallery, image, index);

                gallery.thumbnails.push(thumbnail);

                thumbnailFragment.append(thumbnail);
            });

            thumbnailContainer.append(thumbnailFragment);
        }


        /* SHOW CONTROLS */

        if (controls) {
            controls.hidden = false;
            controls.classList.remove("hidden");
        }


        /* NAVIGATION BUTTONS */

        gallery.previous?.addEventListener("click", () => moveGallery(gallery, -1));

        gallery.next?.addEventListener("click", () => moveGallery(gallery, 1));


        /* KEYBOARD NAVIGATION */

        viewport.addEventListener("keydown", event => {
            if (state.lightboxOpen) return;

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                moveGallery(gallery, -1);
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();
                moveGallery(gallery, 1);
            }
        });


        /* TOUCH NAVIGATION */

        addSwipeNavigation(viewport, () => moveGallery(gallery, -1), () => moveGallery(gallery, 1));


        /* INITIAL STATE */

        gallery.slides.forEach((slide, index) => {
            slide.hidden = index !== 0;
        });

        gallery.thumbnails.forEach((thumbnail, index) => {
            thumbnail.setAttribute("aria-pressed", String(index === 0));

            thumbnail.classList.toggle("opacity-50", index !== 0);

            thumbnail.classList.toggle("opacity-100", index === 0);
        });

        updateGalleryCounter(gallery);

        const disabled = images.length < 2;

        if (gallery.previous) {
            gallery.previous.disabled = disabled;

            gallery.previous.setAttribute("aria-disabled", String(disabled));
        }

        if (gallery.next) {
            gallery.next.disabled = disabled;

            gallery.next.setAttribute("aria-disabled", String(disabled));
        }

        state.galleries.set(key, gallery);

        return gallery;
    }


    /* =====================================================
       GALLERY OBSERVER
    ===================================================== */

    function initializeGalleryObserver(galleries) {
        if (!galleries.length) return;

        if (!("IntersectionObserver" in window)) {
            galleries.forEach(activateGallery);
            return;
        }

        const galleryByElement = new Map(galleries.map(gallery => [gallery.root, gallery]));

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }

                const gallery = galleryByElement.get(entry.target);

                if (gallery) {
                    activateGallery(gallery);
                }

                observer.unobserve(entry.target);
            });
        }, {
            root: null, rootMargin: CONFIG.GALLERY_ROOT_MARGIN, threshold: 0.01
        });

        galleries.forEach(gallery => {
            observer.observe(gallery.root);
        });
    }


    /* =====================================================
       INITIALIZE LIGHTBOX
    ===================================================== */

    function initializeLightbox() {
        const elements = getLightboxElements();

        if (!elements) {
            console.error("HELAN Gallery: Shared lightbox was not found.");

            return;
        }

        // Ensure lightbox starts closed.
        elements.root.hidden = true;

        elements.root.classList.add("hidden");
        elements.root.classList.remove("flex");

        elements.root.setAttribute("aria-hidden", "true");

        elements.close?.addEventListener("click", closeLightbox);

        elements.previous?.addEventListener("click", () => moveLightbox(-1));

        elements.next?.addEventListener("click", () => moveLightbox(1));

        elements.root.addEventListener("click", event => {
            if (event.target === elements.root) {
                closeLightbox();
            }
        });

        addSwipeNavigation(elements.root, () => moveLightbox(-1), () => moveLightbox(1));

        document.addEventListener("keydown", handleDocumentKeydown);
    }


    /* =====================================================
       INITIALIZE ALL GALLERIES
    ===================================================== */

    function initialize() {
        initializeGalleryStyles();

        const roots = document.querySelectorAll(SELECTORS.gallery);

        const galleries = [];

        roots.forEach(root => {
            const gallery = initializeGallery(root);

            if (gallery) {
                galleries.push(gallery);
            }
        });

        initializeGalleryObserver(galleries);

        initializeLightbox();

        console.info(`HELAN Gallery: ${galleries.length} galleries initialized.`);

        galleries.forEach(gallery => {
            console.info(`HELAN Gallery: "${gallery.key}" — ` + `${gallery.images.length} images registered.`);
        });
    }


    /* =====================================================
       DOM READY
    ===================================================== */

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {once: true});
    } else {
        initialize();
    }

})();
