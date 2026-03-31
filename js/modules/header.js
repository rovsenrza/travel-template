"use strict";

/* Loading */
let initPreloader = function () {
  let preloader = document.querySelector(".preloader");
  if (preloader) {
    preloader.classList.add("preloader--loading");
    setTimeout(function () {
      preloader.classList.add("preloader--hidden");
      preloader.classList.remove("preloader--loading");
    }, 1000);
  }
};

window.addEventListener("load", initPreloader);

window.addEventListener("DOMContentLoaded", () => {
  const menuBtnClassActive = "menu-btn--active";
  const bodyNoScrollClass = "body--no-scroll";

  const menuBtns = document.querySelectorAll(".menu-btn");
  if (menuBtns.length > 0) {
    menuBtns.forEach((menuBtn) => {
      menuBtn.addEventListener("click", function () {
        this.classList.toggle(menuBtnClassActive);
      });
    });
  }

  const headerMain = document.querySelector(".header__main");
  const headerMenuBtn = document.querySelector(".header__menu-btn");
  if (headerMain && headerMenuBtn) {
    headerMenuBtn.addEventListener("click", () => {
      const isActive = headerMain.classList.contains("header__main--active");
      headerMain.classList.toggle("header__main--active", !isActive);
      document.body.classList.toggle(bodyNoScrollClass, !isActive);
    });
  }
});
