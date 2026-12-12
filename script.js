const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Abrir menú" : "Cerrar menú";
  siteNav.classList.toggle("is-open", !isExpanded);
  siteHeader.classList.toggle("menu-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Abrir menú";
    siteNav.classList.remove("is-open");
    siteHeader.classList.remove("menu-open");
    document.body.classList.remove("menu-open");
  });
});

const galleryButtons = Array.from(document.querySelectorAll(".gallery-art--open"));
const lightbox = document.querySelector("#image-lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxPrevious = lightbox.querySelector(".lightbox-previous");
const lightboxNext = lightbox.querySelector(".lightbox-next");
const lightboxTitle = lightbox.querySelector(".lightbox-title");
const lightboxDescription = lightbox.querySelector(".lightbox-description");
let lastGalleryButton;
let currentGalleryIndex = -1;

function showGalleryImage(index) {
  const button = galleryButtons[index];
  const image = button.querySelector("img");
  currentGalleryIndex = index;
  lastGalleryButton = button;
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  const card = button.closest(".gallery-card");
  lightboxTitle.textContent = card.querySelector("h3").textContent;
  lightboxDescription.textContent = button.dataset.lightboxDescription || "";
}

galleryButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showGalleryImage(index);
    lightbox.showModal();
    lightboxClose.focus();
  });
});

function moveGalleryImage(direction) {
  const nextIndex = (currentGalleryIndex + direction + galleryButtons.length) % galleryButtons.length;
  showGalleryImage(nextIndex);
}

lightboxPrevious.addEventListener("click", () => moveGalleryImage(-1));
lightboxNext.addEventListener("click", () => moveGalleryImage(1));
lightboxClose.addEventListener("click", () => lightbox.close());

lightbox.addEventListener("close", () => {
  if (lastGalleryButton) lastGalleryButton.focus();
  lastGalleryButton = null;
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "Escape") lightbox.close();
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveGalleryImage(-1);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveGalleryImage(1);
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
