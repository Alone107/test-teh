const swiperHero = document.querySelector(".swiper-hero");

if (swiperHero) {
  const swiperHero = new Swiper(".swiper-hero", {
    // Optional parameters
    slidesPerView: 1,
    spaceBetween: 10,

    navigation: {
      nextEl: ".btn-swiper-hero-next",
      prevEl: ".btn-swiper-hero-prev",
    },
  });
}

const swiperServices = document.querySelector(".swiper-services");

if (swiperServices) {
  const swiperServices = new Swiper(".swiper-services", {
    // Optional parameters
    slidesPerView: 1.8,
    spaceBetween: 20,

    breakpoints: {
      656: {
        slidesPerView: 2.8,
        spaceBetween: 20,
      },
      992: {
        slidesPerView: 3.2,
        spaceBetween: 25,
      },
    },

    pagination: {
      el: ".swiper-pagination-services",
      type: "progressbar",
    },

    navigation: {
      nextEl: ".swiper-services-next",
      prevEl: ".swiper-services-prev",
    },
  });
}

const swiperSpecialists = document.querySelector(".swiper-specialists");

if (swiperSpecialists) {
  const swiperSpecialists = new Swiper(".swiper-specialists", {
    // Optional parameters
    slidesPerView: 1.8,
    spaceBetween: 20,
    enabled: true,

    breakpoints: {
      656: {
        slidesPerView: 2,
        spaceBetween: 20,
        enabled: true,
      },
      992: {
        enabled: false,
        spaceBetween: 0,
      },
    },

    pagination: {
      el: ".swiper-pagination-specialists",
      type: "progressbar",
    },

    navigation: {
      nextEl: ".swiper-specialists-next",
      prevEl: ".swiper-specialists-prev",
    },
  });
}

const swiperReviews = new Swiper(".mySwiper-reviews", {
  spaceBetween: 10,
  slidesPerView: 6,
  direction: "vertical",
  watchSlidesVisibility: true,
  watchSlidesProgress: true,
  navigation: {
    nextEl: ".swiper-button-next-reviews",
    prevEl: ".swiper-button-prev-reviews",
  },
});
var swiperReviews2 = new Swiper(".mySwiper2-reviews", {
  spaceBetween: 0,
  slidesPerView: 1,
  enabled: false,

  breakpoints: {
    // when window width is >= 320px

    // when window width is >= 640px
    656: {
      slidesPerView: 1,
      spaceBetween: 10,
      enabled: true,
    },
  },

  thumbs: {
    swiper: swiperReviews,
  },
});

document.addEventListener("DOMContentLoaded", function () {
  // Функция для проверки медиа-запроса
  const checkMediaQuery = () => {
    return window.matchMedia("(min-width: 992px)").matches;
  };

  // Проверяем разрешение при загрузке
  if (!checkMediaQuery()) {
    return;
  }

  const wrapperOverflow = document.querySelector(".swiper-wrapper-specialists");
  let overflowHeight =
    document.querySelector(".slide-specialists").clientHeight;

  // Создаем ResizeObserver для отслеживания изменений размера
  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      overflowHeight = entry.target.clientHeight;
      wrapperOverflow.style.maxHeight = overflowHeight + "px";
    }
  });

  // Начинаем отслеживание изменений размера
  resizeObserver.observe(document.querySelector(".slide-specialists"));

  const specialistsMore = document.getElementById("specialists-more");
  specialistsMore.addEventListener("click", () => {
    wrapperOverflow.classList.toggle("show");
    specialistsMore.textContent = wrapperOverflow.classList.contains("show")
      ? "Скрыть"
      : "Загрузить еще";
  });
});

const burgerMenu = document.getElementById("burgerMenu");
const burgerBtn = document.getElementById("burger");
const burgerClose = document.getElementById("closeBurger");
const shadowBurger = document.getElementById("shadowBurger");

if (burgerBtn) {
  burgerBtn.addEventListener("click", () => {
    burgerMenu.classList.add("show");
    shadowBurger.classList.add("show");
  });

  function CloseMenu() {
    burgerMenu.classList.remove("show");
    shadowBurger.classList.remove("show");
  }

  burgerClose.addEventListener("click", CloseMenu);
  shadowBurger.addEventListener("click", CloseMenu);
}
