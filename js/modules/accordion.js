"use strict";

window.addEventListener("DOMContentLoaded", () => {
  function initAccordionItems() {
    let accordionItems = document.querySelectorAll(`.accordion>li`);

    accordionItems.forEach(function (item) {
      let itemClassActive = `active`;
      let itemBtn = item.querySelector(`a`);
      let itemBody = item.querySelector(`div.content`);
      let itemBodyHeight;
      let itemBtnHeight;
      let itemHeight;

      function checkHeights() {
        itemBodyHeight = window.getComputedStyle(itemBody).height;
        itemBtnHeight = window.getComputedStyle(itemBtn).height;
        itemHeight =
          parseFloat(itemBodyHeight) + parseFloat(itemBtnHeight) + "px";
      }

      function setHidden() {
        checkHeights();
        item.style.height = itemBtnHeight;
        if (item.getAttribute("class")) item.removeAttribute("class");
      }

      function setVisible() {
        checkHeights();
        item.style.height = itemHeight;
        item.classList.add(itemClassActive);
      }

      function setHeight() {
        let isActive = item.classList.contains(itemClassActive);
        !isActive ? setHidden() : setVisible();
      }

      function toggleHeight(e) {
        let isActive = item.classList.contains(itemClassActive);
        isActive ? setHidden() : setVisible();
        e.preventDefault();
      }

      setHeight();
      itemBtn.addEventListener("click", toggleHeight);
      window.addEventListener("resize", setHeight);
    });
  }

  window.addEventListener("load", initAccordionItems);
});
