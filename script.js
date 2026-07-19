/* ==========================================================================
   Aura Gallery - Core Logic & Interactions
   ========================================================================== */

// Gallery Dataset
const galleryData = [
    {
        id: 1,
        title: "Whispering Pines",
        category: "nature",
        src: "assets/images/nature_forest.jpg",
        photographer: "Arthur Pendelton",
        description: "An ethereal capturing of the early morning sun cutting through thick mountain fog. The ancient pines stand silent, witnessing the birth of a new day in the Pacific Northwest.",
        aspect: "landscape"
    },
    {
        id: 2,
        title: "Glacial Reflection",
        category: "nature",
        src: "assets/images/nature_lake.jpg",
        photographer: "Elena Rostova",
        description: "A crystal-clear alpine lake mirroring the stark, dramatic cliffs of the northern rocky mountains. The turquoise hue is caused by light scattering off glacial flour.",
        aspect: "landscape"
    },
    {
        id: 3,
        title: "The Minimalist Villa",
        category: "architecture",
        src: "assets/images/architecture_villa.jpg",
        photographer: "Kenzo Sato",
        description: "A study in sleek geometric structures and functional minimalism. This residential marvel harmonizes straight angles, curving concrete overhangs, and natural light.",
        aspect: "landscape-wide"
    },
    {
        id: 4,
        title: "Concrete Ascension",
        category: "architecture",
        src: "assets/images/architecture_stairs.jpg",
        photographer: "Zaha Foster",
        description: "A raw, brutalist spiral staircase shot from below. The dramatic overhead light highlights the textured wood-grained concrete formwork, drawing the eyes upward.",
        aspect: "portrait"
    },
    {
        id: 5,
        title: "Holographic Ripples",
        category: "abstract",
        src: "assets/images/abstract_hologram.jpg",
        photographer: "Neo Wave",
        description: "A mesmerizing 3D abstract visualization of liquid chrome reflecting a vibrant spectrum of shifting holographic colors. An exploration of digital fluidity and iridescence.",
        aspect: "landscape"
    },
    {
        id: 6,
        title: "Neon Refractions",
        category: "abstract",
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        photographer: "Chroma Lab",
        description: "An artistic rendering of light bending through thick geometric glass prisms. The dispersion generates sharp neon boundaries against a deep, velvety negative space.",
        aspect: "landscape"
    },
    {
        id: 7,
        title: "Electric Soul",
        category: "portrait",
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
        photographer: "Sarah Jenkins",
        description: "A dramatic portrait capturing cinematic neon keylighting and reflective eyeshadow. The subject's gaze forms an immediate, intimate connection with the observer.",
        aspect: "portrait"
    },
    {
        id: 8,
        title: "Golden Hour Glow",
        category: "portrait",
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
        photographer: "Michael Vane",
        description: "A warm, aesthetic portrait captured during the peak of golden hour. Highlighting textures of skin, hair, and soft background flare that invokes nostalgic warmth.",
        aspect: "landscape"
    }
];

// App State
let currentFilter = "all";
let filteredData = [...galleryData];
let currentLightboxIndex = 0;

// DOM Elements
const galleryGrid = document.getElementById("gallery-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCategory = document.getElementById("lightbox-category");
const lightboxAuthor = document.getElementById("lightbox-author");
const lightboxDesc = document.getElementById("lightbox-description");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxLoader = document.getElementById("lightbox-loader");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxPrevBtn = document.getElementById("lightbox-prev");
const lightboxNextBtn = document.getElementById("lightbox-next");

// Initialize Gallery Grid
function initGallery() {
    galleryGrid.innerHTML = "";
    
    galleryData.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = `gallery-card ${item.aspect}`;
        card.setAttribute("data-category", item.category);
        card.setAttribute("data-id", item.id);
        card.setAttribute("tabindex", "0"); // Accessibility keyboard navigation
        
        card.innerHTML = `
            <div class="gallery-card-inner">
                <img class="gallery-img" src="${item.src}" alt="${item.title}" loading="lazy">
                <div class="card-overlay">
                    <div class="card-details">
                        <span class="card-category">${item.category}</span>
                        <h3 class="card-title">${item.title}</h3>
                    </div>
                </div>
            </div>
        `;
        
        // Open lightbox on click
        card.addEventListener("click", () => {
            const currentItemIndex = filteredData.findIndex(d => d.id === item.id);
            openLightbox(currentItemIndex);
        });

        // Open lightbox on keyboard Enter key
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const currentItemIndex = filteredData.findIndex(d => d.id === item.id);
                openLightbox(currentItemIndex);
            }
        });
        
        galleryGrid.appendChild(card);
    });
}

// Category Filter Controller
function filterGallery(category) {
    currentFilter = category;
    
    // Update active class on filter buttons
    filterBtns.forEach(btn => {
        if (btn.getAttribute("data-filter") === category) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    const cards = document.querySelectorAll(".gallery-card");
    
    // Filter array data for lightbox cycling
    if (category === "all") {
        filteredData = [...galleryData];
    } else {
        filteredData = galleryData.filter(item => item.category === category);
    }
    
    // Animate filtering transitions on DOM elements
    cards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
            card.classList.remove("hidden");
            // Delay scaling to allow display toggle to sync
            setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "scale(1)";
            }, 50);
        } else {
            card.style.opacity = "0";
            card.style.transform = "scale(0.9)";
            // Add hidden display class after fade transition completes
            setTimeout(() => {
                card.classList.add("hidden");
            }, 400);
        }
    });
}

// Lightbox Open Controller
function openLightbox(index) {
    if (index < 0 || index >= filteredData.length) return;
    
    currentLightboxIndex = index;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.focus(); // Move focus to dialog
    document.body.style.overflow = "hidden"; // Prevent background body scroll
    
    updateLightboxContent();
}

// Lightbox Close Controller
function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Restore background body scroll
    
    // Unload src to prevent layout shifts/stale images next time
    setTimeout(() => {
        lightboxImg.src = "";
        lightboxImg.classList.remove("loaded");
    }, 300);
}

// Update Lightbox Content
function updateLightboxContent() {
    const item = filteredData[currentLightboxIndex];
    if (!item) return;

    // Show Loader & Hide Image during load
    lightboxLoader.style.display = "block";
    lightboxImg.classList.remove("loaded");
    
    // Set text elements
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxAuthor.textContent = `by ${item.photographer}`;
    lightboxDesc.textContent = item.description;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${filteredData.length}`;
    
    // Preload image source
    const imgPreloader = new Image();
    imgPreloader.src = item.src;
    imgPreloader.onload = () => {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
        lightboxImg.classList.add("loaded");
        lightboxLoader.style.display = "none";
    };
    imgPreloader.onerror = () => {
        // Fallback for failed image loads
        lightboxImg.src = "https://images.unsplash.com/photo-1594322436404-5a0526db4d13?auto=format&fit=crop&w=1200&q=80";
        lightboxImg.alt = "Error loading image";
        lightboxImg.classList.add("loaded");
        lightboxLoader.style.display = "none";
        lightboxTitle.textContent = `${item.title} (Failed to Load)`;
    };
}

// Navigate Lightbox
function navigateLightbox(direction) {
    if (filteredData.length <= 1) return;
    
    if (direction === "next") {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredData.length;
    } else if (direction === "prev") {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredData.length) % filteredData.length;
    }
    
    updateLightboxContent();
}

// Bind Even Listeners
function bindEvents() {
    // Filter buttons clicks
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const filterValue = btn.getAttribute("data-filter");
            filterGallery(filterValue);
        });
    });

    // Lightbox triggers
    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightboxNextBtn.addEventListener("click", () => navigateLightbox("next"));
    lightboxPrevBtn.addEventListener("click", () => navigateLightbox("prev"));

    // Close lightbox clicking on backdrop (not details/media overlay)
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") {
            closeLightbox();
        } else if (e.key === "ArrowRight") {
            navigateLightbox("next");
        } else if (e.key === "ArrowLeft") {
            navigateLightbox("prev");
        }
    });
}

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    initGallery();
    bindEvents();
});
