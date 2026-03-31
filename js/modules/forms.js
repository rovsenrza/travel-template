"use strict";

window.addEventListener("DOMContentLoaded", () => {
  const TABLET_WIDTH = 720;
  const bodyNoScrollClass = "body--no-scroll";

  let headerForm = document.querySelector(".header-form");
  let headerFormCloseWrap = document.querySelector(
    ".header-form__formclose-wrap",
  );

  if (!(headerFormCloseWrap && headerForm)) return;

  let headerFormClassClosed = "header-form--closed";
  let headerFormClassIndex = "header-form--index";
  let headerFormCloseBtn = document.querySelector(
    ".header-form__formclose-btn",
  );
  let headerFormWrapper = headerForm.querySelector(".header-form__container");
  let headerFormInner = headerForm.querySelector(".header-form__inner");
  let headerFormCloseBtnText = headerFormCloseBtn.querySelector(".btn__text");
  let headerFormHeight = window.getComputedStyle(headerFormInner).height;
  headerFormWrapper.style.height = headerFormHeight;

  let lockBodyScroll = () => document.body.classList.add(bodyNoScrollClass);
  let unlockBodyScroll = () =>
    document.body.classList.remove(bodyNoScrollClass);

  let toggleForm = function () {
    headerFormHeight = window.getComputedStyle(headerFormInner).height;

    if (headerForm.classList.contains(headerFormClassClosed)) {
      headerFormCloseBtnText.textContent = "РЎРєСЂС‹С‚СЊ С„РѕСЂРјСѓ";
      headerFormWrapper.style.height = headerFormHeight;
      headerForm.classList.remove(headerFormClassClosed);
      lockBodyScroll();
    } else {
      headerFormCloseBtnText.textContent = "Р‘С‹СЃС‚СЂС‹Р№ РїРѕРёСЃРє С‚СѓСЂР°";
      headerFormWrapper.style.height = "0px";
      headerForm.classList.add(headerFormClassClosed);
      unlockBodyScroll();
    }
  };

  let setFormCondition = function () {
    let isDesktop = window.innerWidth > TABLET_WIDTH - 1;
    headerFormHeight = window.getComputedStyle(headerFormInner).height;

    if (!headerForm.classList.contains(headerFormClassIndex)) {
      headerForm.classList.add(headerFormClassClosed);
    }

    if (headerForm.classList.contains(headerFormClassClosed) && !isDesktop) {
      headerFormCloseBtnText.textContent = "Р‘С‹СЃС‚СЂС‹Р№ РїРѕРёСЃРє С‚СѓСЂР°";
      headerFormWrapper.style.height = "0px";
      unlockBodyScroll();
    } else {
      headerFormCloseBtnText.textContent = "РЎРєСЂС‹С‚СЊ С„РѕСЂРјСѓ";
      headerFormWrapper.style.height = "auto";
    }
  };

  setFormCondition();
  headerFormCloseBtn.addEventListener("click", toggleForm);
  window.addEventListener("resize", setFormCondition);
});
