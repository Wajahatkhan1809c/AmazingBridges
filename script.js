// =========================
// NAVBAR
// =========================

const nav = document.querySelector(".nav");
const searchIcon = document.querySelector("#searchIcon");

const navOpenBtn = document.querySelector(".navOpenBtn");
const navCloseBtn = document.querySelector(".navCloseBtn");

// SEARCH TOGGLE

searchIcon.addEventListener("click", () => {

  nav.classList.toggle("openSearch");

  // close mobile menu if search opens
  nav.classList.remove("openNav");

  // icon change
  searchIcon.classList.toggle("uil-search");
  searchIcon.classList.toggle("uil-times");

});

// MOBILE MENU OPEN

navOpenBtn.addEventListener("click", () => {

  nav.classList.add("openNav");

  // close search when menu opens
  nav.classList.remove("openSearch");

  searchIcon.classList.remove("uil-times");
  searchIcon.classList.add("uil-search");

});

// MOBILE MENU CLOSE

navCloseBtn.addEventListener("click", () => {
  nav.classList.remove("openNav");
});

// CLOSE MENU WHEN LINK CLICKED

document.querySelectorAll(".nav-links a")
.forEach(link => {

  link.addEventListener("click", () => {
    nav.classList.remove("openNav");
  });

});


// =========================
// SWIPER SLIDER
// =========================

const swiper = new Swiper(".slider-wrapper", {

  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // PAGINATION

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // NAVIGATION

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // RESPONSIVE

  breakpoints: {

    0: {
      slidesPerView: 1,
    },

    768: {
      slidesPerView: 2,
    },

    1024: {
      slidesPerView: 3,
    },

  },

});


// =========================
// SEARCH FILTER
// =========================

const searchInput =
document.querySelector(".search-box input");

if(searchInput){

  searchInput.addEventListener("keyup", () => {

    const value =
    searchInput.value.toLowerCase();

    const cards =
    document.querySelectorAll(".bridge-card");

    cards.forEach(card => {

      const title =
      card.querySelector("h3")
      .textContent
      .toLowerCase();

      card.style.display =
      title.includes(value)
      ? "block"
      : "none";

    });

  });

}


// =========================
// AOS INIT
// =========================

AOS.init({
  duration: 1200,
  once: true,
});

// =========================
// GALLERY LIGHTBOX
// =========================

// CREATE LIGHTBOX

const lightbox =
document.createElement("div");

lightbox.classList.add("lightbox");

lightbox.innerHTML = `
  <span class="lightbox-close">&times;</span>
  <img src="" alt="Preview">
`;

document.body.appendChild(lightbox);

const lightboxImg =
lightbox.querySelector("img");

const lightboxClose =
lightbox.querySelector(".lightbox-close");

// OPEN LIGHTBOX

document
.querySelectorAll(".gallery-image")
.forEach(image => {

  image.addEventListener("click", () => {

    lightbox.classList.add("active");

    lightboxImg.src = image.src;

  });

});

// CLOSE LIGHTBOX

lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

// CLOSE WHEN CLICK OUTSIDE

lightbox.addEventListener("click", (e) => {

  if(e.target !== lightboxImg){
    lightbox.classList.remove("active");
  }

});


// =========================
// SCROLL PROGRESS BAR
// =========================

// CREATE BAR

const progressBar =
document.createElement("div");

progressBar.classList.add("scroll-progress");

document.body.appendChild(progressBar);

// UPDATE WIDTH

window.addEventListener("scroll", () => {

  const scrollTop =
  document.documentElement.scrollTop;

  const scrollHeight =
  document.documentElement.scrollHeight -
  document.documentElement.clientHeight;

  const progress =
  (scrollTop / scrollHeight) * 100;

  progressBar.style.width =
  `${progress}%`;

});

// =========================
// BACK TO TOP BUTTON
// =========================

// create button
const backToTop = document.createElement("div");
backToTop.classList.add("back-to-top");

// icon
backToTop.innerHTML = "↑";

document.body.appendChild(backToTop);

// show/hide on scroll
window.addEventListener("scroll", () => {

  if(window.scrollY > 300){
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

});

// scroll to top
backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

const navBar = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if(window.scrollY > 50){
    navBar.classList.add("scrolled");
  } else {
    navBar.classList.remove("scrolled");
  }
});