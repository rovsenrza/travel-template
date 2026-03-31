"use strict";

window.addEventListener("DOMContentLoaded", () => {
  const DESKTOP_WIDTH = 980;
  const sidebarClass = "sidebar";
  const sidebarClassActive = `${sidebarClass}--active`;
  const menuBtnClassActive = "menu-btn--active";

  let sidebar = document.querySelector(`.${sidebarClass}`);
  if (!sidebar) return;

  let sidebarMenuBtn = sidebar.querySelector(`.${sidebarClass}__toggle`);
  if (!sidebarMenuBtn) return;

  let sidebarLinks = document.querySelectorAll(`.sidebar__link`);
  let isSidebarActive = sidebar.classList.contains(sidebarClassActive);

  function closeSidebarMenu() {
    sidebar.classList.remove(sidebarClassActive);
    sidebarMenuBtn.classList.remove(menuBtnClassActive);
    isSidebarActive = false;
  }

  function openSidebarMenu() {
    sidebar.classList.add(sidebarClassActive);
    sidebarMenuBtn.classList.add(menuBtnClassActive);
    isSidebarActive = true;
  }

  function toggleSidebarMenu() {
    if (isSidebarActive) closeSidebarMenu();
    else openSidebarMenu();
  }

  if (isSidebarActive) sidebarMenuBtn.classList.add(menuBtnClassActive);

  sidebarMenuBtn.addEventListener("click", toggleSidebarMenu);

  sidebarLinks.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth >= DESKTOP_WIDTH && !isSidebarActive) {
        openSidebarMenu();
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.code == "Escape") closeSidebarMenu();
  });

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (
      !target.closest(`.${sidebarClass}`) ||
      target.closest(`.${sidebarClass} a`)
    ) {
      closeSidebarMenu();
    }
  });

  document.addEventListener("mouseover", (e) => {
    const target = e.target;
    if (
      !target.closest(`.${sidebarClass}`) &&
      window.innerWidth >= DESKTOP_WIDTH &&
      isSidebarActive
    ) {
      closeSidebarMenu();
    }
  });
});
