const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
const navLinks = document.querySelectorAll(".nav-link");

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    }
  }
});

const galleryLinks = document.querySelectorAll('.lightbox-link');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeButton = document.querySelector('.lightbox-close');

galleryLinks.forEach(link =>{
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const imagePath = link.getAttribute('href');
    lightboxImage.src = imagePath;
    lightbox.style.display = 'flex';
  });
});

closeButton.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (event) => {
  if(event.target === lightbox){
    lightbox.style.display = 'none';
  }
});

menuOpenButton.addEventListener('click', () => {
  document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener('click', () => menuOpenButton.click());

navLinks.forEach(link => {
  link.addEventListener('click', () => menuOpenButton.click())
});

