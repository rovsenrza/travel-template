"use strict";

window.addEventListener("DOMContentLoaded", () => {
  const TABLET_WIDTH = 720;
  const DESKTOP_WIDTH = 980;
  const RESIZE_DEBOUNCE = 120;
  const SCROLL_THROTTLE = 80;

  const hiddenClass = "visually-hidden";
  const menuBtnClassActive = "menu-btn--active";
  const bodyNoScrollClass = "body--no-scroll";
  const pageClass = "page";
  const pageHeaderClass = "page__header";
  const pageFormClass = "page__form";
  const siteNoticeClass = "site-notice";
  const submenutabsWrapClass = "main__submenutabs-wrap";
  const headerMainClass = "header__main";
  const headerMainClassActive = "header__main--active";
  const headerMenuBtnClass = "header__menu-btn";
  const sidebarClass = "sidebar";

  let sidebar = document.querySelector(`.${sidebarClass}`);
  let pageHeader = document.querySelector(`.${pageHeaderClass}`);
  let siteNotice = document.querySelector(`.${siteNoticeClass}`);
  let siteNoticeIsHidden = siteNotice
    ? siteNotice.classList.contains(hiddenClass)
    : true;
  let pageForm = document.querySelector(`.${pageFormClass}`);
  let submenutabsWrap = document.querySelector(`.${submenutabsWrapClass}`);
  let headerMain = document.querySelector(`.${headerMainClass}`);
  let headerMenuBtn = document.querySelector(`.${headerMenuBtnClass}`);
  let body = document.body;

  let windowWidth;
  let windowHeight;
  let pageHeaderHeight;

  function debounce(fn, wait) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function throttle(fn, wait) {
    let waiting = false;
    return function (...args) {
      if (waiting) return;
      waiting = true;
      fn.apply(this, args);
      setTimeout(() => {
        waiting = false;
      }, wait);
    };
  }

  function unlockBodyScroll() {
    body.classList.remove(bodyNoScrollClass);
  }

  const onResize = debounce(() => {
    updateSizes();
  }, RESIZE_DEBOUNCE);

  const onScroll = throttle(() => {
    setSubmenuTabsStickyClass();
    setHeaderFormStickyClass();
  }, SCROLL_THROTTLE);

  window.addEventListener("load", updateSizes);
  window.addEventListener("resize", onResize);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Р°РЅРёРјР°С†РёСЏ РїРѕСЏРІР»РµРЅРёСЏ Р±Р»РѕРєРѕРІ */
  initScrollAnimation(".animated");

  function initScrollAnimation(itemsName, type, delay) {
    let nodeList = document.querySelectorAll(itemsName);
    if (window.innerWidth < DESKTOP_WIDTH || nodeList.length == 0) return;

    // setup animate
    function setScrollAnimation() {
      let windowThreshold = window.innerHeight;
      let itemTopPast,
        itemTop,
        count = 0;
      for (let index = 0; index < nodeList.length; index++) {
        const item = nodeList[index];
        itemTop = item.getBoundingClientRect().top;

        if (itemTop >= windowThreshold) {
          if (delay || itemTop === itemTopPast) {
            count++;
            item.style.transitionDelay = count * 2 + "00ms";
            itemTopPast = itemTop;
          } else {
            count = 0;
            item.style.transitionDelay = "0ms";
            itemTopPast = itemTop;
          }

          item.classList.add("animated-ready");
        }

        // if (type) item.classList.add('animated-' + type);
      }
    }

    // animate
    function scrollAnimation() {
      let windowThreshold = window.innerHeight;

      nodeList.forEach((item) => {
        if (!item.classList.contains("animated-ready")) return;
        let scrollOffset =
          item.getBoundingClientRect().top + item.offsetHeight / 2;

        if (windowThreshold >= scrollOffset) {
          item.classList.add("animated-active");
          let delay =
            parseFloat(window.getComputedStyle(item).transitionDelay) * 1000;
          let duration =
            parseFloat(window.getComputedStyle(item).transitionDuration) * 1000;

          setTimeout(() => {
            item.removeAttribute("style");
            item.classList.remove(
              "animated-active",
              "animated-ready",
              "animated-form-right",
              "animated-form-left",
              "animated-form-bottom",
            );
          }, delay + duration);
        }
      });
    }

    window.addEventListener("load", () => {
      setScrollAnimation();
      scrollAnimation();
    });

    window.addEventListener("scroll", () => {
      scrollAnimation();
    });
  }

  /* РѕР±РЅРѕРІР»РµРЅРёРµ РіР»РѕР±Р°Р»СЊРЅС‹С… РїР°СЂР°РјРµС‚СЂРѕРІ */
  function updateSizes() {
    windowHeight = window.innerHeight;
    windowWidth = window.innerWidth;
    document.querySelector(`.${pageClass}`).style.minHeight =
      `${windowHeight}px`;
    pageHeaderHeight = window.getComputedStyle(
      document.querySelector(`.${pageHeaderClass}`),
    ).height;
    setPageFormTop();
    headerMain.classList.remove(headerMainClassActive);
    headerMenuBtn.classList.remove(menuBtnClassActive);
    headerMain.style.maxHeight = `${window.innerHeight - parseFloat(pageHeaderHeight)}px`;
    unlockBodyScroll();
  }

  /*  */
  function checkWindowInnerWidth(condition, size) {
    switch (condition) {
      case ">":
        return window.innerWidth > size;
      case "<":
        return window.innerWidth < size;
      default:
        break;
    }
  }

  /* Р›РёРїРєРёРµ СЌР»РµРјРµРЅС‚С‹ РІ РІРµСЂС…РЅРµР№ С‡Р°СЃС‚Рё СЌРєСЂР°РЅР° */
  function setPageFormTop() {
    if (pageForm === null) return false;

    if (windowWidth >= TABLET_WIDTH) {
      pageForm.style.top = "0px";
      pageForm.style.maxHeight = "none";
    } else {
      let sidebarHeight = sidebar
        ? parseFloat(
            window.getComputedStyle(document.querySelector(`.${sidebarClass}`))
              .height,
          )
        : 0;
      let isIndexForm = document
        .querySelector(`.header-form`)
        .classList.contains("header-form--index");
      pageForm.style.top = pageHeaderHeight;
      headerMain.style.maxHeight = `${window.innerHeight - parseFloat(pageHeaderHeight)}px`;
      if (!isIndexForm)
        pageForm.style.maxHeight =
          windowHeight - sidebarHeight - parseFloat(pageHeaderHeight) + `px`;
      else pageForm.style.maxHeight = "none";
    }
  }

  function setSubmenuTabsStickyClass() {
    let elem = document.querySelector(".main__submenutabs-wrap");
    let elemInner = document.querySelector(".submenu-tabs");

    if (elem && elemInner) {
      let elemPos = window.getComputedStyle(elem).top;
      let elemTop = elem.getBoundingClientRect().top;
      let elemIsSticky = parseFloat(elemPos) == elemTop;

      elemIsSticky
        ? elemInner.classList.add("submenu-tabs--is-sticky")
        : elemInner.classList.remove("submenu-tabs--is-sticky");
    }
  }

  function setHeaderFormStickyClass() {
    let elem = document.querySelector(".header-form");
    if (elem) {
      let elemPos = window.getComputedStyle(elem).top;
      let elemTop = elem.getBoundingClientRect().top;
      let elemIsSticky = parseFloat(elemPos) == elemTop;
      elemIsSticky
        ? elem.classList.add("header-form--is-sticky")
        : elem.classList.remove("header-form--is-sticky");
    }
  }

  /* Р—Р°РєСЂС‹С‚СЊ СѓРІРµРґРѕРјР»РµРЅРёРµ РІ С€Р°РїРєРµ СЃР°Р№С‚Р° */
  if (siteNotice && !siteNoticeIsHidden) {
    let siteNoticeBtn = siteNotice.querySelector(`.${siteNoticeClass}__btn`);

    siteNoticeBtn.addEventListener("click", function (e) {
      let expires = new Date(),
        hide = parseInt(this.getAttribute("data-hide"));
      hide = isNaN(hide) ? 0 : Math.max(0, hide);
      expires.setTime(expires.getTime() + hide * 24 * 60 * 60 * 1000);
      document.cookie =
        "informer_hide=1" +
        (hide ? "; expires=" + expires.toUTCString() : "") +
        "; path=/";
      siteNotice.classList.add(hiddenClass);
      pageHeaderHeight = window.getComputedStyle(
        document.querySelector(`.${pageHeaderClass}`),
      ).height;
      setPageFormTop();
    });
  }

  /* РџР»Р°РІРЅС‹Р№ СЃРєСЂРѕР»Р» Рє СЌР»РµРјРµРЅС‚Сѓ */
  /*
    document.querySelectorAll('a[href^="#"').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            let href = this.getAttribute('href').substring(1);
            const scrollTarget = document.getElementById(href);
            // const topOffset = document.querySelector('.scrollto').offsetHeight; // РµСЃР»Рё РЅСѓР¶РµРЅ РѕС‚СЃС‚СѓРї СЃРІРµСЂС…Сѓ
            const topOffset = 0;
            const elementPosition = scrollTarget.getBoundingClientRect().top;
            const offsetPosition = elementPosition - topOffset;

            window.scrollBy({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });
    */

  /* РџР°СЂР°Р»Р»Р°РєСЃ С„РѕРЅРѕРІРѕРіРѕ РёР·РѕР±СЂР°Р¶РµРЅРёСЏ */

  let parallaxItems = document.querySelectorAll(".parallax");
  if (parallaxItems.length > 0) {
    parallaxItems.forEach((item) => {
      item = new Rellax(".parallax", {
        center: true,
      });
    });
  }

  /* РљРЅРѕРїРєРё РјРµРЅСЋ/С…РµРґРµСЂ/СЃР°Р№РґР±Р°СЂ РІС‹РЅРµСЃРµРЅС‹ РІ js/modules/header.js Рё js/modules/sidebar.js */

  /* Р›РёС‡РЅС‹Р№ РєР°Р±РёРЅРµС‚ РІ С€Р°РїРєРµ РґР»СЏ РјРѕР±РёР»СЊРЅС‹С… */
  const headerLkLink = document.querySelector(".header__lk.lk-link");

  if (headerLkLink) {
    function replaceItem() {
      const replacedItem = headerLkLink;

      if (checkWindowInnerWidth("<", DESKTOP_WIDTH)) {
        document.querySelector(".header__mobilelk-wrap").append(replacedItem);
      } else {
        document.querySelector(".header__lk-wrap").append(replacedItem);
      }
    }

    window.addEventListener("load", replaceItem);
    window.addEventListener("resize", replaceItem);
  }

  /* РЎСЃС‹Р»РєРё РІ С€Р°РїРєРµ РґР»СЏ РїР»Р°РЅС€РµС‚РѕРІ */
  let headerNavMovableLinks = document.querySelectorAll(
    ".nav-item.nav-item--movable",
  );

  if (headerNavMovableLinks) {
    function replaceMovableLink() {
      let navList = document.querySelector(".nav__list");

      headerNavMovableLinks.forEach((item) => {
        if (
          checkWindowInnerWidth("<", DESKTOP_WIDTH) &&
          checkWindowInnerWidth(">", TABLET_WIDTH - 1)
        ) {
          item.classList.remove("nav__item");
          item.classList.add("header__tabletlinks-item");
          item.classList.add("nav-item--tablets-blue-head");
          document.querySelector(".header__tabletlinks-list").append(item);
        } else {
          let navListNotMovableItem = navList.querySelector(
            ".nav__item.nav-item:not(.nav-item--movable)",
          );

          item.classList.remove("header__tabletlinks-item");
          item.classList.remove("nav-item--tablets-blue-head");
          item.classList.add("nav__item");

          if (!navListNotMovableItem) navList.append(item);
          else navListNotMovableItem.before(item);
        }
      });
    }

    window.addEventListener("load", replaceMovableLink);
    window.addEventListener("resize", replaceMovableLink);
  }

  /* РџРѕРґРјРµРЅСЋ С€Р°РїРєРё */
  const navItemClass = "nav-item";
  const navItemClassActive = `${navItemClass}--active`;
  const navItemBtnClass = `${navItemClass}__btn`;
  const navItemBodyClass = `${navItemClass}__body`;
  const navItemBodyInnerClass = `${navItemClass}__body-inner`;
  const navItems = document.querySelectorAll(`.${navItemClass}`);
  const navItemBtns = document.querySelectorAll(`.${navItemBtnClass}`);
  const navItemBodys = document.querySelectorAll(`.${navItemBodyClass}`);

  if (navItemBtns.length > 0) {
    function navItemBodyHidden(elem) {
      if (windowWidth < DESKTOP_WIDTH) {
        elem.style.height = "0";
      } else {
        elem.style.height = "auto";
      }
    }

    function navItemBodyVisible(elem, height) {
      if (windowWidth < DESKTOP_WIDTH) {
        elem.style.height = height;
      }
    }

    function changeNavItemActive() {
      if (windowWidth < DESKTOP_WIDTH) {
        let item = this.closest(`.${navItemClass}`);
        let itemBody = item.querySelector(`.${navItemBodyClass}`);

        let isItemActive = item.classList.contains(navItemClassActive);
        let itemBodyInner = item.querySelector(`.${navItemBodyInnerClass}`);
        let itemBodyNeedyHeight = window.getComputedStyle(itemBodyInner).height;

        if (!isItemActive) {
          navItemBodys.forEach((item) => {
            navItemBodyHidden(item);
          });
          navItems.forEach((item) => {
            item.classList.remove(navItemClassActive);
          });
          navItemBodyVisible(itemBody, itemBodyNeedyHeight);
          item.classList.add(navItemClassActive);
        } else {
          navItemBodyHidden(itemBody);
          item.classList.remove(navItemClassActive);
        }
      }
    }

    navItemBodys.forEach((item) => navItemBodyHidden(item));
    navItemBtns.forEach((item) => {
      item.addEventListener("click", changeNavItemActive);
    });

    window.addEventListener("resize", function () {
      navItemBodys.forEach((item) => navItemBodyHidden(item));
      navItems.forEach((item) => item.classList.remove(navItemClassActive));
    });
  }
  /* Р¤РѕСЂРјР° СЃС‚СЂР°РЅРёС†С‹ РІС‹РЅРµСЃРµРЅР° РІ js/modules/forms.js */
  /* РЎРјРµРЅР° СЃС‚РёР»СЏ Р°РєС‚РёРІРЅРѕР№ РєРЅРѕРїРєРё РґР»СЏ СЃРїРёСЃРєР° РєРЅРѕРїРѕРє */
  const btns = document.querySelectorAll(".btns");

  const switchStyleActiveForListsOfButtons = (lists) => {
    lists.forEach((list) => {
      const itemClass = "btn";
      const itemClassActive = `${itemClass}--active`;
      const items = list.querySelectorAll(`.${itemClass}`);

      let itemsActive = list.querySelectorAll(`.${itemClassActive}`);
      let itemActive;

      if (itemsActive.length == 0) {
        items[0].classList.add(itemClassActive);
      } else if (itemsActive.length > 1) {
        itemsActive.length = 1;
      }

      itemActive = items[0];

      items.forEach((item) => {
        item.addEventListener("click", (e) => {
          if (!item.classList.contains(itemClassActive)) {
            itemActive.classList.remove(itemClassActive);
            item.classList.add(itemClassActive);
            itemActive = item;
          }
          if (item.closest(".js-news-filter")) {
            location.href = "?" + item.name + "=" + item.value;
          } else if (item.closest(".js-tours-list")) {
            location.href =
              "?townfrom_id=" +
              item
                .closest(".js-tours-list")
                .querySelector('input[name="townfrom_id"]')
                .getAttribute("data-value") +
              "&" +
              item.name +
              "=" +
              item.value;
          }
        });
      });
    });
  };

  if (btns.length > 0) switchStyleActiveForListsOfButtons(btns);

  // select-input
  const searchBlockClass = `select-input`;
  const searchBlockActiveClass = `${searchBlockClass}--active`;
  const searchInputClass = `${searchBlockClass}__input`;
  const searchInputActiveClass = `${searchBlockClass}__input--active`;
  const searchBtnClass = `${searchBlockClass}__icon-wrap`;
  const searchOverlayClass = `${searchBlockClass}__list-wrap`;
  const searchOverlayActiveClass = `${searchBlockClass}__list-wrap--opened`;
  const searchItemClass = `${searchBlockClass}__item`;
  const searchItemActiveClass = `${searchBlockClass}__item--active`;

  let searchBlocks = document.querySelectorAll(`.${searchBlockClass}`);

  if (searchBlocks.length > 0) {
    searchBlocks.forEach((item) => {
      let searchBlock = item;
      let searchInput = searchBlock.querySelector(`.${searchInputClass}`);
      let searchBtn = searchBlock.querySelector(`.${searchBtnClass}`);
      let searchItems = searchBlock.querySelectorAll(`.${searchItemClass}`);

      let onSearchItemClick = function () {
        let item = this;
        let itemListWrap = item.closest("." + searchOverlayClass);
        let itemName = item.querySelector("." + searchItemClass + "-top");
        let itemNameText = itemName.textContent;
        let closestFilter = item.closest("." + searchBlockClass);
        let closestInput = closestFilter.querySelector("." + searchInputClass);
        closestInput.value = itemNameText;
        closestInput.setAttribute("data-value", item.getAttribute("data-id"));
        itemListWrap.classList.remove(searchOverlayActiveClass);
        searchItems.forEach((item) =>
          item.classList.remove(searchItemActiveClass),
        );
        item.classList.add(searchItemActiveClass);
        if (
          item.closest(".js-select-townfrom") &&
          item.getAttribute("data-id")
        ) {
          let expires = new Date();
          expires.setTime(expires.getTime() + 365 * 24 * 60 * 60 * 1000);
          document.cookie =
            "townfrom=" +
            (item.getAttribute("data-id") || "") +
            "; expires=" +
            expires.toUTCString() +
            "; path=/";
          /*
                    document.querySelectorAll('.js-phone-a1').forEach((phone) => {
                        phone.href = 'tel:' + item.getAttribute('data-phone-a1t');
                        phone.innerHTML = item.getAttribute('data-phone-a1');
                    });
                    document.querySelectorAll('.js-phone-a2').forEach((phone) => {
                        phone.href = 'tel:' + item.getAttribute('data-phone-a2t');
                        phone.innerHTML = item.getAttribute('data-phone-a2');
                    });
                    document.querySelectorAll('.js-phone-t1').forEach((phone) => {
                        phone.href = 'tel:' + item.getAttribute('data-phone-t1t');
                        phone.innerHTML = item.getAttribute('data-phone-t1');
                    });
                    document.querySelectorAll('.js-phone-t2').forEach((phone) => {
                        phone.href = 'tel:' + item.getAttribute('data-phone-t2t');
                        phone.innerHTML = item.getAttribute('data-phone-t2');
                    });
*/
          location.reload(true);
        }
        if (
          item.closest(".js-news-filter") ||
          item.closest(".js-tours-list") ||
          item.closest(".js-seminars-archive")
        ) {
          location.href =
            "?" + closestInput.name + "=" + item.getAttribute("data-id");
        } else if (item.closest(".js-currencies-archive")) {
          item
            .closest(".js-currencies-archive")
            .querySelectorAll(`.js-currencies-archive-list tr`)
            .forEach((tr) => {
              if (tr.getAttribute("data-month")) {
                if (
                  tr.getAttribute("data-month") == item.getAttribute("data-id")
                ) {
                  tr.classList.remove("hidden");
                } else {
                  tr.classList.add("hidden");
                }
              }
            });
          history.pushState(null, "", "?month=" + item.getAttribute("data-id"));
        } else if (item.closest(".js-hottours-section")) {
          var id = item.getAttribute("data-id");
          item
            .closest(".js-hottours-section")
            .querySelectorAll(".js-hottours-list")
            .forEach((block) => {
              if (block.classList.contains("hidden")) {
                if (block.getAttribute("data-id") == id) {
                  block.classList.remove("hidden");
                  block.classList.add("visible");
                }
              } else if (block.getAttribute("data-id") != id) {
                block.classList.add("hidden");
                block.classList.remove("visible");
              }
            });
          window.dispatchEvent(new Event("scroll"));
        }
      };

      let showSearchOverlay = function () {
        searchBlocks.forEach((item) =>
          item.classList.remove(searchBlockActiveClass),
        );
        searchBlock.classList.add(searchBlockActiveClass);
      };

      let toggleSearchOverlay = function (e) {
        let thisSearch = e.target.closest(`.${searchBlockClass}`);
        let thisSearchIsActive = thisSearch.classList.contains(
          searchBlockActiveClass,
        );
        searchBlocks.forEach((item) =>
          item.classList.remove(searchBlockActiveClass),
        );

        if (!thisSearchIsActive) {
          thisSearch.classList.add(searchBlockActiveClass);
        } else {
          thisSearch.classList.remove(searchBlockActiveClass);
        }
      };

      let onOutsideSearchOverlayClick = function (evt) {
        let e = evt.target;
        let isInsideSearchClick =
          e.closest("." + searchOverlayActiveClass) ||
          e.closest("." + searchInputClass) ||
          e.closest("." + searchBtnClass);

        if (isInsideSearchClick) {
          return;
        }

        searchBlock.classList.remove(searchBlockActiveClass);
        evt.stopPropagation();
      };

      searchInput.addEventListener("focus", showSearchOverlay);
      searchInput.addEventListener("input", showSearchOverlay);
      searchBtn.addEventListener("click", toggleSearchOverlay);
      document.addEventListener("click", onOutsideSearchOverlayClick);
      searchItems.forEach((item) =>
        item.addEventListener("click", onSearchItemClick),
      );
    });
  }

  // РіРѕСЂСЏС‰РёРµ РЅР° РіР»Р°РІРЅРѕР№
  if ($(".js-hottours-section .cards-grid--4-4").length) {
    let getMainpageHottours = function () {
      return windowWidth < 1200
        ? windowWidth < 980
          ? windowWidth < 720
            ? 9999
            : 2
          : 3
        : 4;
    };

    let mainpageHottours = getMainpageHottours();

    $(".js-hottours-section .cards-grid--4-4").each(function () {
      let $this = $(this),
        $hide = $this.find(".card-img").slice(mainpageHottours /* * 2*/);
      if ($hide.length) {
        $hide.addClass("cards-grid__item--hidden");
        //                $this.find('.cards-grid__btn-wrap').removeClass('hidden');
      }
    });

    $(".js-hottours-section .cards-grid--4-4 .cards-grid__btn").click(
      function () {
        let mainpageHottours = getMainpageHottours(),
          $list = $(this)
            .closest(".cards-grid--4-4")
            .find(".card-img")
            .not(".cards-grid__item--hidden");
        mainpageHottours +=
          mainpageHottours - ($list.length % mainpageHottours);
        $list = $(this)
          .closest(".cards-grid--4-4")
          .find(".card-img.cards-grid__item--hidden");
        if ($list.length > mainpageHottours) {
          $list
            .slice(0, mainpageHottours)
            .removeClass("cards-grid__item--hidden");
        } else {
          $list.removeClass("cards-grid__item--hidden");
          $(this).closest(".cards-grid__btn-wrap").addClass("hidden");
        }
      },
    );
  }

  // select РІ С„РѕСЂРјРµ РѕС‚Р·С‹РІР°
  let selectN = function () {
    const selectBlockClass = `select`;
    const selectBlockActiveClass = `${selectBlockClass}--active`;
    const selectInputClass = `${selectBlockClass}__input`;
    const selectBtnClass = `${selectBlockClass}__btn`;
    const selectOverlayClass = `${selectBlockClass}__body`;
    const selectLinkClass = `${selectBlockClass}__link`;
    const selectLinkActiveClass = `active`;

    let selectBlocks = document.querySelectorAll(`.${selectBlockClass}`);

    if (selectBlocks.length < 1) return;

    for (let i = 0; i < selectBlocks.length; i++) {
      let thisItem = selectBlocks[i];
      let selectBtn = thisItem.querySelector(`.${selectBtnClass}`);
      let selectItems = thisItem.querySelectorAll(`.${selectLinkClass}`);

      let onSelectItemClick = function (e) {
        e.preventDefault();
        let itemNameText = e.target.textContent;
        let closestFilter = e.target.closest("." + selectBlockClass);
        let closestInput = closestFilter.querySelector("." + selectInputClass);
        closestInput.value = itemNameText;
        selectItems.forEach((item) =>
          item.classList.remove(selectLinkActiveClass),
        );
        e.target.classList.add(selectLinkActiveClass);
        closestFilter.classList.remove(selectBlockActiveClass);

        if (closestFilter.classList.contains("js-subscribe-type")) {
          closestFilter.querySelector('input[name="type"]').value =
            e.target.getAttribute("data-id");
          if (e.target.getAttribute("data-id") == "agency") {
            document
              .querySelector("#subscribe-lists")
              .classList.remove("hidden");
          } else {
            document.querySelector("#subscribe-lists").classList.add("hidden");
          }
        }
      };

      let toggleSelect = function (e) {
        let thisSelect = e.target.closest(`.${selectBlockClass}`);
        let thisSelectIsActive = thisSelect.classList.contains(
          selectBlockActiveClass,
        );
        selectBlocks.forEach((item) =>
          item.classList.remove(selectBlockActiveClass),
        );

        if (!thisSelectIsActive) {
          thisSelect.classList.add(selectBlockActiveClass);
        } else {
          thisSelect.classList.remove(selectBlockActiveClass);
        }
      };

      let checkActiveItem = function () {
        let activeLink = thisItem.querySelector(
          `.${selectLinkClass}.${selectLinkActiveClass}`,
        );
        if (activeLink) {
          let activeLinkText = activeLink.textContent;
          let closestFilter = activeLink.closest("." + selectBlockClass);
          let closestInput = closestFilter.querySelector(
            "." + selectInputClass,
          );
          closestInput.value = activeLinkText;
        }
      };

      checkActiveItem();
      selectBtn.addEventListener("click", toggleSelect);
      selectItems.forEach((item) =>
        item.addEventListener("click", onSelectItemClick),
      );
    }

    let onOutsideSelectClick = function (evt) {
      let e = evt.target;
      let isInsideSelectClick =
        e.closest("." + selectOverlayClass) || e.closest("." + selectBtnClass);

      if (isInsideSelectClick) {
        return;
      }

      selectBlocks.forEach((item) =>
        item.classList.remove(selectBlockActiveClass),
      );
      evt.stopPropagation();
    };

    document.addEventListener("click", onOutsideSelectClick);
  };

  selectN();

  // input-number
  let inputNumbers = document.querySelectorAll(".input-number");

  if (inputNumbers.length > 0) {
    const inputNumberBlockClass = `input-number`;
    const inputNumberClass = `${inputNumberBlockClass}__input`;
    const inputPlusClass = `${inputNumberBlockClass}__btn--plus`;
    const inputMinusClass = `${inputNumberBlockClass}__btn--minus`;
    const inputNumberChildrenClass = `js-search__block--children`;
    const inputChildrenBlockClass = `members__add`;
    const inputChildrenItemClass = `members__row`;

    inputNumbers.forEach((item) => {
      let block = item;
      let input = block.querySelector(`.${inputNumberClass}`);
      let inputVal = +input.value;
      let inputDataVal = inputVal;
      let inputMin = +input.dataset.min;
      let inputMax = +input.dataset.max;
      let plus = block.querySelector(`.${inputPlusClass}`);
      let minus = block.querySelector(`.${inputMinusClass}`);

      let plusHandler = function (evt) {
        evt.preventDefault();
        if (inputVal >= inputMax) return;
        inputVal = Math.min(inputVal + 1, inputMax);
        input.value = inputVal;
        input.dataset.value = inputVal;
        if (inputVal >= inputMin) minus.removeAttribute("disabled");
        if (inputVal >= inputMax) plus.setAttribute("disabled", true);
        touristsBlockDisplay(input);
        childrenBlockDisplay(input, inputVal);
      };

      let minusHandler = function (evt) {
        evt.preventDefault();
        if (inputVal <= inputMin) return;
        inputVal = Math.max(inputVal - 1, inputMin);
        input.value = inputVal;
        input.dataset.value = inputVal;
        if (inputVal <= inputMin) minus.setAttribute("disabled", true);
        if (inputVal <= inputMax) plus.removeAttribute("disabled");
        touristsBlockDisplay(input);
        childrenBlockDisplay(input, inputVal);
      };

      let touristsBlockDisplay = function (input) {
        if (!input.closest(".form-item--members")) return;

        let number =
          parseInt(
            block.closest("form").querySelector(".js-search__input_adults")
              .value,
          ) +
          parseInt(
            block.closest("form").querySelector(".js-search__input_childs")
              .value,
          );
        block
          .closest("form")
          .querySelector(".js-search__input_tourists").value =
          number +
          (number > 1 && number < 5 ? " С‡РµР»РѕРІРµРєР°" : " С‡РµР»РѕРІРµРє");
      };

      let childrenBlockDisplay = function (input, inputVal) {
        if (input.closest(`.${inputNumberChildrenClass}`)) {
          let index = 0,
            block = document.querySelector(`.${inputChildrenBlockClass}`);
          block
            .querySelectorAll(`.${inputChildrenItemClass}`)
            .forEach((item) => {
              index++;
              if (index <= inputVal && item.style.display == "none") {
                if (index == 1 && block.style.display == "none")
                  $(block).slideDown();
                $(item).slideDown();
              } else if (index > inputVal && item.style.display != "none") {
                if (index == 1 && block.style.display != "none")
                  $(block).slideUp();
                $(item).slideUp();
              }
            });
        }
      };

      plus.addEventListener("click", plusHandler);
      minus.addEventListener("click", minusHandler);
    });
  }

  // РєРЅРѕРїРєР° "РџРѕРєР°Р·Р°С‚СЊ РµС‰С‘" - btn--load
  let btnLoadInit = function () {
    let btns = document.querySelectorAll(".btn--load");
    if (btns.length > 0) {
      btns.forEach((item) => {
        let btn = item;
        btn.addEventListener("click", function () {
          if (btn.tagName === "A") {
            return;
          }

          btn.classList.add("btn--load-loading");

          if ($(btn).attr("id") === "more_review_list") {
            $.ajax({
              url: $(btn).data("url"),
              data: {
                page: $(btn).data("page") + 1,
              },
              cache: false,
              dataType: "html",
              type: "post",
              error: function (xhr, status, err) {
                alert(
                  "РћС€РёР±РєР° РїРѕР»СѓС‡РµРЅРёСЏ РґР°РЅРЅС‹С…! РџРѕРїСЂРѕР±СѓР№С‚Рµ РїРµСЂРµР·Р°РіСЂСѓР·РёС‚СЊ СЃС‚СЂР°РЅРёС†Сѓ",
                );

                btn.classList.remove("btn--load-loading");
              },
              success: function (data) {
                var page = parseInt($(btn).data("page")) + 1;

                if (page >= parseInt($(btn).data("pages"))) {
                  $(btn).parent().remove();
                } else {
                  $(btn).data("page", page);
                }

                $(data).appendTo(".reviews-list__inner");

                btn.classList.remove("btn--load-loading");
              },
            });
          }
          /*
                    setTimeout(
                        () => {
                            btn.classList.remove('btn--load-loading');
                        },
                        1500
                    );
*/
        });
      });
    }
  };

  btnLoadInit();

  // РџРѕРєР°Р·Р°С‚СЊ РµС‰С‘ РєР°СЂС‚РѕС‡РєРё
  let btnCardsInit = function () {
    let btn = document.querySelector(".cards-grid__btn");

    if (btn) {
      let block = btn.closest(".cards-grid");
      let listItems = block.querySelectorAll(".cards-grid__item");
      let btnWrap = document.querySelector(".cards-grid__btn-wrap");
      let listItemsHidden = block.querySelectorAll(".cards-grid__item--hidden");
      let cardsToShow;

      if (block.classList.contains("cards-grid--promos")) {
        cardsToShow = btn.getAttribute("data-step")
          ? parseInt(btn.getAttribute("data-step"))
          : 12;
      } else if (block.closest(".js-tours-list")) {
        cardsToShow = btn.getAttribute("data-step")
          ? parseInt(btn.getAttribute("data-step")) + 2
          : 8;
      } else if (block.classList.contains("cards-grid--3-3")) {
        cardsToShow = 6;
      } else if (block.classList.contains("cards-grid--2-3x4")) {
        cardsToShow = 14;
      } else if (block.classList.contains("cards-grid--2-3-3")) {
        cardsToShow = 8;
      }

      hideItems();

      function hideItems() {
        for (let i = cardsToShow; i < listItems.length; i++) {
          listItems[i].classList.add("cards-grid__item--hidden");
        }
        listItemsHidden = block.querySelectorAll(".cards-grid__item--hidden");
      }

      btn.addEventListener("click", function () {
        if (
          $(btn).attr("id") === "more_regions_list" ||
          btn.closest(".js-hottours-section")
        ) {
          return;

          /*
                    $.ajax({
                        url: $(btn).data('url'),
                        data: {
                            country_id: $(btn).data('country_id'),
                            page: $(btn).data('page')
                        },
                        cache: false,
                        dataType: 'html',
                        type: 'get',
                        error: function(xhr,status,err) {

                            alert('РћС€РёР±РєР° РїРѕР»СѓС‡РµРЅРёСЏ РґР°РЅРЅС‹С…! РџРѕРїСЂРѕР±СѓР№С‚Рµ РїРµСЂРµР·Р°РіСЂСѓР·РёС‚СЊ СЃС‚СЂР°РЅРёС†Сѓ');

                            btn.classList.remove('btn--load-loading');
                        },
                        success: function(data) {

                            var page = parseInt($(btn).data('page')) + 1;

                            if (page >= $(btn).data('pages')) {

                                $(btn).parent().remove();
                            }
                            else {

                                $(btn).data('page', page);
                            }

                            $(data).appendTo('.cards-grid__list');
                        }
                    });
                    */
        } else {
          for (let i = 0; i < cardsToShow && listItemsHidden.length > i; i++) {
            let item = listItemsHidden[i];

            item.classList.remove("cards-grid__item--hidden");
          }

          listItemsHidden = block.querySelectorAll(".cards-grid__item--hidden");

          if (listItemsHidden.length) {
            btn.classList.remove("btn--load-loading");
          } else {
            btn.parentNode.style.transition = "height 0.5s 0.5s ease-in";
            btn.parentNode.style.overflow = "hidden";
            btn.parentNode.style.height = 0;
          }
        }
      });
    }
  };

  btnCardsInit();

  // РџРѕРєР°Р·Р°С‚СЊ РµС‰С‘ РЅРѕРІРѕСЃС‚Рё
  let btnNewsInit = function () {
    let btn = document.querySelector(".news-list__btn");
    if (btn) {
      let step = parseInt(btn.getAttribute("data-step"));
      let block = document.querySelector(".news-list");
      let list = block.querySelector(".news-list__inner");
      let listHeight = window.getComputedStyle(list).height;
      let listHeightNew = listHeight;
      list.style.height = listHeight;
      list.style.transition = "height 0.5s 0.5s ease-in";

      btn.addEventListener("click", function () {
        let listItems = block.querySelectorAll(".news-list__item.hidden");
        if (listItems.length > step) {
          btn.classList.remove("btn--load-loading");
        } else {
          btn.parentNode.style.transition = "height 0.5s 0.5s ease-in";
          btn.parentNode.style.overflow = "hidden";
          btn.parentNode.style.height = 0;
        }
        let index = 0;
        listItems.forEach((item) => {
          index++;
          if (index > step) {
            return;
          }
          item.classList.remove("hidden");
          item.classList.add("news-list__item--hidden");
          listHeightNew =
            parseFloat(listHeightNew) +
            parseFloat(window.getComputedStyle(item).height);
        });

        let listItemsHidden = block.querySelectorAll(
          ".news-list__item--hidden",
        );

        list.style.height = listHeightNew + "px";
        setTimeout(() => {
          listItemsHidden.forEach((item) =>
            item.classList.remove("news-list__item--hidden"),
          );
        }, 800);
      });

      window.addEventListener("resize", function () {
        list.style.height = "auto";
        listHeightNew = window.getComputedStyle(list).height;
        list.style.height = listHeightNew;
      });
    }
  };

  btnNewsInit();

  // РџРѕРєР°Р·Р°С‚СЊ РµС‰С‘ РІРµР±РёРЅР°СЂС‹
  let btnWebinarsInit = function () {
    let btn = document.querySelector(".webinars-list__btn");
    if (btn) {
      let step = parseInt(btn.getAttribute("data-step"));
      let block = document.querySelector(".webinars-list");
      let list = block.querySelector(".webinars-list__inner");
      let listHeight = window.getComputedStyle(list).height;
      let listHeightNew = listHeight;
      list.style.height = listHeight;
      list.style.transition = "height 0.5s 0.5s ease-in";

      btn.addEventListener("click", function () {
        let listItems = block.querySelectorAll(".webinars-list__item.hidden");
        if (listItems.length > step) {
          btn.classList.remove("btn--load-loading");
        } else {
          btn.parentNode.style.transition = "height 0.5s 0.5s ease-in";
          btn.parentNode.style.overflow = "hidden";
          btn.parentNode.style.height = 0;
        }
        let index = 0;
        listItems.forEach((item) => {
          index++;
          if (index > step) {
            return;
          }
          item.classList.remove("hidden");
          item.classList.add("webinars-list__item--hidden");
          listHeightNew =
            parseFloat(listHeightNew) +
            parseFloat(window.getComputedStyle(item).height);
        });

        let listItemsHidden = block.querySelectorAll(
          ".webinars-list__item--hidden",
        );

        list.style.height = listHeightNew + "px";
        setTimeout(() => {
          listItemsHidden.forEach((item) =>
            item.classList.remove("webinars-list__item--hidden"),
          );
        }, 800);
      });

      window.addEventListener("resize", function () {
        list.style.height = "auto";
        listHeightNew = window.getComputedStyle(list).height;
        list.style.height = listHeightNew;
      });
    }
  };

  btnWebinarsInit();

  /* Р­Р»РµРјРµРЅС‚С‹ РіР»Р°РІРЅРѕР№ С„РѕСЂРјС‹ РїРѕРёСЃРєР° С‚СѓСЂРѕРІ */
  let calendarID = "header-form-dates";
  let calendarInput = $("#" + calendarID);
  let formCalendarProps = {
    parentEl: ".form-item--calendar .form-item__body",
    opens: "center",
    autoApply: true,
    minDate: moment(),
    startDate: moment(calendarInput.attr("data-start"), "YYMMDD"),
    endDate: moment(calendarInput.attr("data-end"), "YYMMDD"),
    locale: {
      format: "DD MMM",
      applyLabel: "РџСЂРёРјРµРЅРёС‚СЊ",
      cancelLabel: "РћС‚РјРµРЅР°",
      fromLabel: "РЎ",
      daysOfWeek: ["Р’СЃ", "РџРЅ", "Р’С‚", "РЎСЂ", "Р§С‚", "РџС‚", "РЎР±"],
      monthNames: [
        "РЇРЅРІР°СЂСЊ",
        "Р¤РµРІСЂР°Р»СЊ",
        "РњР°СЂС‚",
        "РђРїСЂРµР»СЊ",
        "РњР°Р№",
        "РСЋРЅСЊ",
        "РСЋР»СЊ",
        "РђРІРіСѓСЃС‚",
        "РЎРµРЅС‚СЏР±СЂСЊ",
        "РћРєС‚СЏР±СЂСЊ",
        "РќРѕСЏР±СЂСЊ",
        "Р”РµРєР°Р±СЂСЊ",
      ],
      monthNamesShort: [
        "РЇРЅРІ",
        "Р¤РµРІ",
        "РњР°СЂ",
        "РђРїСЂ",
        "РњР°Р№",
        "РСЋРЅ",
        "РСЋР»",
        "РђРІРі",
        "РЎРµРЅ",
        "РћРєС‚",
        "РќРѕСЏ",
        "Р”РµРє",
      ],
      firstDay: 1,
    },
    isInvalidDate: function (date) {
      let list = (
          this.container[0]
            .closest(".form-item--calendar")
            .querySelector("#header-form-dates")
            .getAttribute("data-list") || ""
        ).split(","),
        cur = moment(date).format("YYMMDD"),
        x;
      for (x = list.length - 1; x >= 0; x--) {
        if (list[x] == cur) return false;
      }
      return true;
    },
  };

  moment.updateLocale("ru", {
    months: formCalendarProps.locale.monthNames,
    monthsShort: formCalendarProps.locale.monthNamesShort,
  });
  moment.locale("ru");

  // init form-items
  let initFormItems = function () {
    const formItemClass = `form-item`;
    const formItemActiveClass = `${formItemClass}--active`;

    let formItems = document.querySelectorAll(".form-item");
    if (formItems.length == 0) return;

    formItems.forEach((item) => {
      let block = item;
      let blockEmptyClass = "form-item--empty";
      let blockActiveClass = "form-item--active";
      let blockInput = block.querySelector("input");
      let blockBtnToggle = block.querySelector(".form-item__btn");

      function checkInput() {
        let blockInputVal = blockInput.value;

        blockInputVal == false
          ? block.classList.add(blockEmptyClass)
          : block.classList.remove(blockEmptyClass);
      }

      function closeActiveItems() {
        let activeBlocks = document.querySelectorAll(".form-item--active");
        if (activeBlocks.length > 0)
          activeBlocks.forEach((item) => {
            item.classList.remove(blockActiveClass);
            item.querySelector("input").blur();
          });
      }

      function setActive() {
        if (windowWidth >= DESKTOP_WIDTH) {
          closeActiveItems();
          block.classList.add(blockActiveClass);
          block.setAttribute("data-set", true);
          setTimeout(function () {
            block.removeAttribute("data-set");
          }, 300);
          if (block.classList.contains("form-item--nights")) {
            block.setAttribute("data-first", true);
          }
        }
      }

      function checkActiveMobile(e) {
        let thisFormItem = e.target.closest(`.${formItemClass}`);
        let thisFormItemIsActive =
          thisFormItem.classList.contains(formItemActiveClass);
        if (thisFormItemIsActive && !block.getAttribute("data-set")) {
          closeActiveItems();
        } else if (windowWidth < DESKTOP_WIDTH) {
          pageHeader.style.zIndex = 1;
          if (sidebar) sidebar.style.zIndex = 0;
          block.classList.add(blockActiveClass);
          if (block.classList.contains("form-item--nights")) {
            block.setAttribute("data-first", true);
          }
        }
      }

      function changeActive(e) {
        let thisFormItem = e.target.closest(`.${formItemClass}`);
        let thisFormItemIsActive =
          thisFormItem.classList.contains(formItemActiveClass);
        formItems.forEach((item) => item.classList.remove(formItemActiveClass));

        if (!thisFormItemIsActive) {
          thisFormItem.classList.add(formItemActiveClass);

          if (windowWidth < DESKTOP_WIDTH) {
            pageHeader.style.zIndex = 1;
            if (sidebar) sidebar.style.zIndex = 0;
          }
          if (block.classList.contains("form-item--nights")) {
            block.setAttribute("data-first", true);
          }
        } else {
          thisFormItem.classList.remove(formItemActiveClass);

          if (windowWidth < DESKTOP_WIDTH) {
            pageHeader.removeAttribute("style");
            if (sidebar) sidebar.removeAttribute("style");
          }
        }
      }

      function СЃlickOutside(evt) {
        let e = evt.target;
        let isInsideClick =
          e.closest(".form-item__body") ||
          e.closest("input") ||
          e.closest(".daterangepicker") ||
          e.closest(".available") ||
          e.closest(".form-item__btn");

        if (isInsideClick) return;

        closeActiveItems();
        evt.stopPropagation();
      }

      window.addEventListener("load", checkInput);
      blockInput.addEventListener("focusin", checkInput);
      blockInput.addEventListener("focusout", checkInput);
      blockInput.addEventListener("focusin", setActive);
      blockInput.addEventListener("click", checkActiveMobile);
      blockBtnToggle.addEventListener("click", changeActive);
      document.addEventListener("click", СЃlickOutside);
      document.addEventListener("keydown", function (e) {
        if (e.code == "Escape") closeActiveItems();
      });
    });

    let initCalendar = function () {
      const fieldActiveClass = "form-item--active";
      const calendarBtn = document.querySelector(
        ".form-item--calendar .form-item__btn",
      );
      const label = document.querySelector(
        ".form-item--calendar .form-item__label",
      );

      calendarInput.on({
        "apply.daterangepicker": function (evt, picker) {
          $(this)
            .closest("." + fieldActiveClass)
            .removeClass(fieldActiveClass);
          pageHeader.removeAttribute("style");
          if (sidebar) sidebar.removeAttribute("style");
        },
        "hideCalendar.daterangepicker": function (evt, picker) {
          $(this)
            .closest("." + fieldActiveClass)
            .removeClass(fieldActiveClass);
          pageHeader.removeAttribute("style");
          if (sidebar) sidebar.removeAttribute("style");
        },
        change: function () {
          let $this = $(this),
            picker = $this.data("daterangepicker");
          if (picker) {
            $this.val(
              picker.startDate.format("DD") +
                " " +
                formCalendarProps.locale.monthNamesShort[
                  picker.startDate.format("M") - 1
                ] +
                " - " +
                picker.endDate.format("DD MMM"),
            );
            $this.attr("data-start", picker.startDate.format("YYMMDD"));
            $this.attr("data-end", picker.endDate.format("YYMMDD"));
            $this
              .closest(".form-item--active")
              .removeClass("form-item--active");
          }
        },
      });

      calendarInput.daterangepicker(formCalendarProps);

      calendarBtn.addEventListener("click", function () {
        if (
          calendarBtn
            .closest(".form-item")
            .classList.contains("form-item--active")
        ) {
          label.click();
        }
      });
    };

    initCalendar();
  };

  initFormItems();

  /* subscribe */
  function successSubscribeMessage(form) {
    let formBlock = form.closest(".subscribe");
    formBlock.classList.add("subscribe--message");

    setTimeout(() => {
      formBlock.classList.remove("subscribe--message");
    }, 3300);
  }

  /* РЈСЃС‚Р°РЅРѕРІРєР° СЃРѕСЃС‚РѕСЏРЅРёСЏ indeterminate РґР»СЏ СЌР»РµРјРµРЅС‚РѕРІ С„РѕСЂРј */
  document
    .querySelectorAll('[data-indeterminate="indeterminate"')
    .forEach((item) => {
      item.indeterminate = true;
    });

  /* РР·РѕР±СЂР°Р¶РµРЅРёРµ РЅР° 100% С€РёСЂРёРЅС‹ СЌРєСЂР°РЅР°, РЅР°С…РѕРґСЏС‰РµРіРѕСЃСЏ РІРЅСѓС‚СЂРё content-block. Р‘РѕР»РµРµ С‚РѕС‡РЅРѕРµ РѕРїСЂРµРґРµР»РµРЅРёРµ РІС‹СЃРѕС‚С‹ РґРѕРїРѕР»РЅРёС‚РµР»СЊРЅРѕР№ РѕР±С‘СЂС‚РєРё "img-100" */
  /*
    function imgSectionWrapSetHeight() {
        $('.img-100').each(function(i) {
            let imgHeight = $(this).children('.img-section').find('img').height();
            $(this).css({'padding-bottom':'0'});
            $(this).height(imgHeight);
        });
    }
    imgSectionWrapSetHeight();
    $(window).on('resize', imgSectionWrapSetHeight);
    */

  /*  */
  let searchFormFieldsAjax = function ($form, data, selects_init) {
    if ($form.attr("data-process")) return;
    $form.find(".form-item--error").removeClass("form-item--error");
    $form.attr("data-process", 1);
    $.ajax({
      url: $form.attr("data-action-ajax"),
      data: data,
      cache: false,
      dataType: "json",
      timeout: 10000,
      type: "post",
      error: function (xhr, status, err) {
        if (typeof console != "undefined")
          console.log(
            status || err
              ? "Error sending search from: " +
                  (status ? status + (status && err ? " / " : "") : "") +
                  (err ? err : "")
              : "Unknown error sending search from",
          );
      },
      success: function (data) {
        let $cur, $items, $tpl, x;
        if (selects_init > 1) {
          $items = $form
            .find(".js-search__input_from")
            .val("")
            .attr("data-value", "")
            .closest(".js-search__block")
            .find(".form-item__body ul");
          $tpl = $items.find("li").first();
          $items.find("li").slice(1).remove();
          for (x = 0; x < data["townfroms"].length; x++) {
            $cur = $tpl.clone();
            $cur
              .find(".search-list__link_active")
              .removeClass("search-list__link_active");
            $cur.attr("data-id", data["townfroms"][x]["id"]);
            if ($cur.hasClass("js-element-text"))
              $cur.text(data["townfroms"][x]["name"]);
            else
              $cur.find(".js-element-text").text(data["townfroms"][x]["name"]);
            $items.append($cur);
            if (data["townfroms"][x]["sel"]) $cur.trigger("click");
          }
        }
        if (selects_init > 0) {
          $items = $form
            .find(".js-search__input_where")
            .val("")
            .attr("data-value", "")
            .closest(".js-search__block")
            .find(".form-item__body ul");
          $tpl = $items.find("li.hidden").first();
          $items.find("li:not(.hidden)").remove();
          $items.find("li").slice(1).remove();
          for (x = 0; x < data["countries"].length; x++) {
            $cur = $tpl.clone().removeClass("hidden");
            $cur.attr("data-id", data["countries"][x]["id"]);
            if ($cur.hasClass("js-element-text"))
              $cur.text(data["countries"][x]["name"]);
            else
              $cur.find(".js-element-text").text(data["countries"][x]["name"]);
            $items.append($cur);
            if (data["countries"][x]["sel"]) $cur.trigger("click");
          }
        }
        $items = data["datesList"] ? data["datesList"].split(",") : [];
        $cur = formCalendarProps;
        $cur["startDate"] = moment(data["dateStart"], "YYMMDD");
        $cur["endDate"] = moment(data["dateEnd"], "YYMMDD");
        $cur["minDate"] = moment(
          $items ? $items[0] : data["dateStart"],
          "YYMMDD",
        );
        $cur["maxDate"] = moment(
          $items ? $items[$items.length - 1] : data["dateEnd"],
          "YYMMDD",
        );
        $form
          .find(".js-search__input_dates")
          .val(data["dates"])
          .attr({
            "data-start": data["dateStart"],
            "data-end": data["dateEnd"],
            "data-list": data["datesList"],
          })
          .addClass("search-field__input_value")
          .daterangepicker($cur)
          .trigger("change");
        let $nights = $form.find(".js-search__input_nights"),
          y;
        $items = $nights
          .closest(".js-search__block")
          .find(".form-item__body .nights__grid");
        $tpl = $items.find(".nights__item.hidden").first();
        $nights.val("").attr("data-value", "");
        $items
          .find(".nights__item-inner")
          .removeClass("nights__item-inner--active")
          .prop("disabled", true);
        for (x = 0, y = 0; x < data["nights"].length; x++) {
          $cur = $items.find(
            '.nights__item-inner[data-id="' + data["nights"][x]["id"] + '"]',
          );
          $cur.prop("disabled", null);
          if (data["nights"][x]["sel"]) {
            if (y === 0) {
              $nights.closest(".js-search__block").attr("data-first", true);
              $cur.trigger("click");
              y = false;
            } else y = $cur;
          }
        }
        if (y) y.trigger("click");
      },
      complete: function () {
        $form.find(".js-search__input_from").prop("disabled", null);
        $form.find(".js-search__input_where").prop("disabled", null);
        $form.find(".js-search__input_dates").prop("disabled", null);
        $form.find(".js-search__input_nights").prop("disabled", null);
        $form.attr("data-process", null);
      },
    });
  };

  let onSearchSelectItemClick = function (evt) {
    evt.preventDefault();

    let $this = $(this);

    if ($this.closest(".members__add").length) return;

    let $block = $this.closest(".js-search__block"),
      $form = $this.closest("form"),
      $inp = $block.find(".form-item__input");
    $inp
      .val($.trim($this.text()))
      .attr("data-value", $this.attr("data-id") || "");
    if ($inp.val()) $block.removeClass("form-item--empty form-item--error");
    else $block.addClass("form-item--empty");

    //        $block.removeClass(fieldActiveClass);

    if (
      $inp.hasClass("js-search__input_from") ||
      ($inp.hasClass("js-search__input_where") && !$form.attr("data-process"))
    ) {
      $form.find(".js-search__input_from").prop("disabled", true);
      $form.find(".js-search__input_where").prop("disabled", true);
      $form.find(".js-search__input_dates").prop("disabled", true);
      $form.find(".js-search__input_nights").prop("disabled", true);
      let is_from = $inp.hasClass("js-search__input_from") ? 1 : "",
        data = [
          {
            name: "from",
            value: $form.find(".js-search__input_from").attr("data-value"),
          },
          {
            name: "where",
            value:
              $form.find(".js-search__input_where").attr("data-value") ||
              $form.attr("data-where"),
          },
          { name: "is_from", value: is_from },
        ],
        hotel_id = $form.attr("data-hotel");
      if (hotel_id) data.push({ name: "hotel", value: hotel_id });

      $block.removeClass("form-item--active");
      $inp.trigger("blur");

      searchFormFieldsAjax($form, data, is_from);
    }
  };

  $(document).on(
    "click",
    ".js-search__form .form-item__body li:not(.nights__item)",
    onSearchSelectItemClick,
  );

  let onSearchNightsItemClick = function (evt) {
    evt.preventDefault();

    let $this = $(this),
      $list = $this.closest(".nights__grid"),
      $block = $this.closest(".js-search__block"),
      $inp = $block.find(".js-search__input_nights"),
      val = "",
      last = false,
      is_range = false;

    if ($block.attr("data-first")) {
      $list
        .find(".nights__item-inner--active")
        .removeClass("nights__item-inner--active");
      $this.addClass("nights__item-inner--active");
      $block.attr("data-first", null);
    } else {
      last = parseInt(
        $list.find(".nights__item-inner--active").attr("data-id"),
      );
      val = parseInt($this.attr("data-id"));
      if (last != val) {
        last = [Math.min(last, val), Math.max(last, val)];
        $list.find(".nights__item-inner").each(function () {
          if ($(this).prop("disabled")) return;
          val = parseInt($(this).attr("data-id"));
          if (val >= last[0] && val <= last[1])
            $(this).addClass("nights__item-inner--active");
        });
      }
      $block.removeClass("form-item--active");
      val = "";
      last = false;
    }
    $this
      .closest(".nights__grid")
      .find(".nights__item-inner--active")
      .each(function () {
        let id = parseInt($(this).attr("data-id"));
        if (!last) {
          val = id;
        } else if (id == last + 1) {
          is_range = true;
        } else {
          val += (is_range ? "-" + last : "") + "," + id;
          is_range = false;
        }
        last = id;
      });
    if (is_range) val += "-" + last;
    $inp
      .val(val)
      .attr("data-value", val)
      .closest(".js-search__block")
      .removeClass("form-item--empty form-item--error");
  };

  $(document).on(
    "click",
    ".js-search__form .nights__grid .nights__item-inner",
    onSearchNightsItemClick,
  );

  let onSearchFormSubmit = function (evt) {
    evt.preventDefault();

    let $this = $(this),
      from = $this.find(".js-search__input_from").attr("data-value"),
      where = $this.find(".js-search__input_where").attr("data-value"),
      dateStart = $this.find(".js-search__input_dates").attr("data-start"),
      dateEnd = $this.find(".js-search__input_dates").attr("data-end"),
      nights = $this
        .find(".js-search__input_nights")
        .attr("data-value")
        .replace("-", ",")
        .split(","),
      adults = $this.find(".js-search__input_adults").attr("data-value"),
      childs = $this.find(".js-search__input_childs").attr("data-value"),
      url = $this.attr(from ? "data-action-tour" : "data-action-hotel");
    if (!where) {
      $this
        .find(".js-search__input_where")
        .closest(".js-search__block")
        .addClass("form-item--error");
    }
    if (!dateStart || !dateEnd) {
      $this
        .find(".js-search__input_dates")
        .closest(".js-search__block")
        .addClass("form-item--error");
    }
    if (!nights.length || nights[0] < 1) {
      $this
        .find(".js-search__input_nights")
        .closest(".js-search__block")
        .addClass("form-item--error");
    }
    if (!adults && !childs) {
      $this
        .find(".js-search__input_adults")
        .closest(".js-search__block")
        .addClass("form-item--error");
    }
    if ($this.find(".form-item--error").length) {
      evt.preventDefault();
      return false;
    }
    url +=
      (from ? "?TOWNFROMINC=" + from + "&" : "?") +
      "STATEINC=" +
      where +
      "&CHECKIN_BEG=20" +
      dateStart +
      "&NIGHTS_FROM=" +
      nights[0] +
      "&CHECKIN_END=20" +
      dateEnd +
      "&NIGHTS_TILL=" +
      nights[nights.length - 1] +
      "&ADULT=" +
      adults +
      (childs ? "&CHILD=" + childs : "") +
      "&DOLOAD=1";
    $('<a href="' + url + '" target="_blank"></a>')
      .appendTo($("body"))[0]
      .click();
  };

  $(document).on("submit", "form.js-search__form", onSearchFormSubmit);

  let onHotelSearchFormSubmit = function (evt) {
    evt.preventDefault();

    let $this = $(this),
      from = parseInt($this.find(".js-search__input_from").attr("data-value")),
      where = $this.attr("data-where"),
      hotel = $this.attr("data-hotel"),
      dateStart = $this.find(".js-search__input_dates").attr("data-start"),
      dateEnd = $this.find(".js-search__input_dates").attr("data-end"),
      nights = $this
        .find(".js-search__input_nights")
        .attr("data-value")
        .replace("-", ",")
        .split(","),
      adults = $this.find(".js-search__input_adults").attr("data-value"),
      childs = $this.find(".js-search__input_childs").attr("data-value"),
      url = (url = $this.attr(from ? "data-action-tour" : "data-action-hotel"));
    url +=
      (from ? "?TOWNFROMINC=" + from + "&" : "?") +
      "STATEINC=" +
      where +
      "&HOTELS=" +
      hotel +
      "&CHECKIN_BEG=20" +
      dateStart +
      "&NIGHTS_FROM=" +
      nights[0] +
      "&CHECKIN_END=20" +
      dateEnd +
      "&NIGHTS_TILL=" +
      nights[nights.length - 1] +
      "&ADULT=" +
      adults +
      (childs ? "&CHILD=" + childs : "") +
      "&DOLOAD=1";
    $('<a href="' + url + '" target="_blank"></a>')
      .appendTo($("body"))[0]
      .click();
  };

  $(document).on("submit", "form.hotel__tours-search", onHotelSearchFormSubmit);

  if ($(".js-search__form").length) {
    $(".js-search__form").each(function () {
      let $this = $(this);
      searchFormFieldsAjax(
        $this,
        "is_init=1&where=" +
          ($this.find(".js-search__input_where").attr("data-value") ||
            $this.attr("data-where") ||
            ""),
        2,
      );
    });
  }

  $(".js-required-field").on({
    invalid: function () {
      if (!this.getAttribute("data-validcheck")) {
        $(this)
          .addClass("form-review__input--error")
          .closest(".js-required-wrapper")
          .find(".form-review__row-message")
          .addClass("form-review__row-message--error");
      }
    },
    blur: function () {
      this.setAttribute("data-validcheck", 1);
      if (this.checkValidity()) {
        $(this)
          .removeClass("form-review__input--error")
          .closest(".js-required-wrapper")
          .find(".form-review__row-message")
          .removeClass("form-review__row-message--error");
      }
      this.removeAttribute("data-validcheck");
    },
  });

  $(".js-required-inline").on({
    invalid: function () {
      if (!this.getAttribute("data-validcheck")) {
        $(this).addClass("error");
      }
    },
    blur: function () {
      this.setAttribute("data-validcheck", 1);
      if (this.checkValidity()) {
        $(this).removeClass("error");
      }
      this.removeAttribute("data-validcheck");
    },
  });

  $(".js-ajax-form").submit(function (e) {
    e.preventDefault();
    let $form = $(this),
      $form_block = $form.closest("[data-form]"),
      form_name = $form_block ? $form_block.attr("data-form") : "",
      form_data = "",
      $form_disabled = [];
    if ($form.attr("data-process")) return false;
    $form
      .find(".form-review__input--error")
      .removeClass("form-review__input--error");
    $form
      .find(".form-review__row-message--error")
      .removeClass("form-review__row-message--error");
    $form.find(".error").removeClass("error");
    if (form_name) {
      hideMessage(
        $('.message-l[data-form="' + form_name + '"]'),
        messageError(""),
      );
    }
    $form.attr("data-process", 1);
    form_data = $form.serializeArray();
    $form_disabled = $form
      .find("input,select,textarea,button")
      .not(":disabled")
      .prop("disabled", true);
    $.ajax({
      url: $form.attr("data-action-ajax"),
      data: form_data,
      cache: false,
      dataType: "json",
      timeout: 10000,
      type: "post",
      error: function (xhr, status, err) {
        form_data =
          status || err
            ? "Error sending from: " +
              (status ? status + (status && err ? " / " : "") : "") +
              (err ? err : "")
            : "Unknown error sending from";
        if (form_name) {
          showMessage(
            $('.message-l[data-form="' + form_name + '"]'),
            messageError(form_data),
          );
        } else if (typeof console != "undefined") {
          console.log(form_data);
        }
      },
      success: function (data) {
        if (data["error"]) {
          if (form_name) {
            showMessage(
              $('.message-l[data-form="' + form_name + '"]'),
              messageError(data["error"]),
            );
          } else {
            alert(data["error"]);
          }
        } else {
          if (form_name) {
            $form_block.addClass("hidden");
            $('.form-message[data-form="' + form_name + '"]').removeClass(
              "hidden",
            );
          }
          if ($form.closest(".subscribe").length) {
            successSubscribeMessage($form[0]);
            $form.trigger("reset");
          }
        }
      },
      complete: function () {
        $form.attr("data-process", null);
        $form_disabled.prop("disabled", null);
      },
    });

    return false;
  });
  $(".js-ajax-form input, .js-ajax-form select, .js-ajax-form textarea").focus(
    function () {
      let $form_block = $(this).closest("[data-form]"),
        form_name = $form_block ? $form_block.attr("data-form") : "";
      if (form_name) {
        hideMessage(
          $('.message-l[data-form="' + form_name + '"]'),
          messageError(""),
        );
      }
    },
  );

  $(".form-message[data-form] .form-message__btn").click(function () {
    let form_name = $(this)
      .closest(".form-message[data-form]")
      .addClass("hidden")
      .attr("data-form");
    $('[data-form="' + form_name + '"]').each(function () {
      if (!$(this).hasClass("form-message")) {
        $(this).removeClass("hidden").find("form").trigger("reset");
      }
    });
  });

  let $ymap_container = $("#map"),
    $ymap_objects = $ymap_container.length
      ? $ymap_container.find(".js-object")
      : [];
  if ($ymap_container.length && $ymap_objects.length) {
    let ymapsReady = function () {
      if (typeof ymaps == "object")
        ymaps.ready(function () {
          let objects = [],
            opts = {
              controls: ["zoomControl", "typeSelector", "rulerControl"],
            };
          $ymap_objects.each(function () {
            objects.push({
              id: this.getAttribute("data-id"),
              name: this.getAttribute("data-name"),
              content: $.trim(this.innerHTML),
              lat: this.getAttribute("data-lat"),
              lng: this.getAttribute("data-lng"),
            });
          });
          $ymap_container.html("");
          if (objects.length > 1) {
            opts["bounds"] = [
              [
                $ymap_container.attr("data-lat-min"),
                $ymap_container.attr("data-lng-min"),
              ],
              [
                $ymap_container.attr("data-lat-max"),
                $ymap_container.attr("data-lng-max"),
              ],
            ];
          } else {
            opts["center"] = [objects[0]["lat"], objects[0]["lng"]];
            opts["zoom"] = 9;
          }
          let map = new ymaps.Map("map", opts, {
              suppressMapOpenBlock: true,
              searchControlProvider: "yandex#search",
            }),
            x,
            placemark;

          for (x = 0; x < objects.length; x++) {
            placemark = new ymaps.Placemark(
              [objects[x]["lat"], objects[x]["lng"]],
              objects[x]["content"]
                ? {
                    balloonContent: objects[x]["content"],
                    hintContent: objects[x]["name"],
                  }
                : {
                    hintContent: objects[x]["name"],
                  },
              {
                iconLayout: "default#image",
                iconImageHref: "/img/pin.svg",
                iconImageSize: [32, 34],
                iconImageOffset: [-16, -34],
                hideIconOnBalloonOpen: false,
              },
            );

            map.geoObjects.add(placemark);
          }
        });
      else setTimeout(ymapsReady, 300);
    };

    ymapsReady();
  }

  $('input[type="radio"][name="type_id"]').on("click", function (e) {
    var $agency = $("#form-review-agency");

    if (!parseInt($(this).val())) {
      $agency.prop("disabled", true);
    } else {
      $agency.prop("disabled", false);
    }
  });

  if ($(".js-margin-if-content .content-block").length > 0) {
    $(".js-margin-if-content .content-block").each(function () {
      if ($(this).text().trim().length > 0) {
        $(this).closest(".js-margin-if-content").addClass("margin-bottom-f");
      }
    });
  }

  let scrollToMessage = function ($msg) {
    let msgMarginTop = 16,
      msgPosition = $msg.offset().top,
      hdrTopOffset = $(".header")[0].offsetHeight,
      hdrFormTopOffset = $(".header-form")[0].offsetHeight;

    if (windowWidth < TABLET_WIDTH) {
      $("html").animate(
        {
          scrollTop:
            msgPosition - msgMarginTop - hdrFormTopOffset - hdrTopOffset,
        },
        300,
      );
    } else if (windowWidth < DESKTOP_WIDTH && windowWidth >= TABLET_WIDTH) {
      $("html").animate(
        {
          scrollTop: msgPosition - msgMarginTop - hdrTopOffset,
        },
        300,
      );
    } else {
      $("html").animate(
        {
          scrollTop: msgPosition - msgMarginTop - hdrFormTopOffset,
        },
        300,
      );
    }
  };

  let addMessageData = function ($msg, data) {
    $msg.addClass(data.mod);
    $msg.find(".message-l__title").text(data.title);
    $msg.find(".message-l__text").text(data.text);
  };

  let removeMessageData = function ($msg, data) {
    $msg.removeClass(data.mod);
    $msg.find(".message-l__title").text("");
    $msg.find(".message-l__text").text("");
  };

  let messageError = function (text) {
    return {
      mod: "error",
      title: "РћС€РёР±РєР° РѕС‚РїСЂР°РІРєРё Р·Р°СЏРІРєРё",
      text: text,
    };
  };

  let showMessage = function ($msg, data) {
    addMessageData($msg, data);
    if ($msg.hasClass("hidden")) {
      $msg
        .css("height", 0)
        .removeClass("hidden")
        .css("height", $msg.find(".message-l__inner")[0].offsetHeight + "px");
      setTimeout(function () {
        $msg.css("height", "auto");
      }, 300);
    }
    scrollToMessage($msg);
  };

  let hideMessage = function ($msg, data) {
    $msg.css("height", 0).addClass("hidden");
    removeMessageData($msg, data);
  };

  
  if (
    document.querySelector("#popup-auto") &&
    typeof bounce_params !== "undefined" &&
    typeof bounce_params["start_delay"] !== "undefined" &&
    parseInt(bounce_params["start_delay"]) > 0
  ) {
    var splash_screen = "layout_splash_screen",
      bounce_is_show = false;

    if (typeof bounce_params["is_show"] !== "undefined") {
      bounce_is_show = parseInt(bounce_params["is_show"]);
    }

    window.addEventListener("load", () => {
      setTimeout(
        () => {
          if (
            typeof bounce_params["pause"] === "undefined" ||
            typeof $.cookie(splash_screen) !== "undefined"
          ) {
            return;
          }

          if (!bounce_is_show) {
            $.cookie(splash_screen, 1, {
              expires: parseInt(bounce_params["pause"]),
              path: "/",
            });
          }

          Fancybox.show(
            [
              {
                src: "#popup-auto",
                type: "inline",
                autoFocus: false,
                dragToClose: false,
                beforeClose: function (instance, current, e) {
                  if (
                    typeof bounce_params["is_show"] === "undefined" ||
                    !bounce_is_show
                  ) {
                    return;
                  }

                  $.cookie(splash_screen, 1, {
                    expires: parseInt(bounce_params["pause"]),
                    path: "/",
                  });
                },
              },
            ],
            {
              on: {
                ready: (fancybox) => {
                  fancybox.$container.classList.add("popup-auto-is-show");
                },
                closing: (fancybox) => {
                  fancybox.$container.classList.remove("popup-auto-is-show");
                },
              },
            },
          );
        },
        parseInt(bounce_params["start_delay"]) * 1000,
      );
    });

    $(".popup__btn.btn").on("click", function (e) {
      if (typeof bounce_params["is_show"] !== "undefined" && bounce_is_show) {
        $.cookie(splash_screen, 1, {
          expires: parseInt(bounce_params["pause"]),
          path: "/",
        });
      }
    });
  }
});
