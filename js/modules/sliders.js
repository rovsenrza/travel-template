"use strict";

window.addEventListener("DOMContentLoaded", () => {
  /* РЎР»Р°Р№РґРµСЂ Р“Р°Р»РµСЂРµСЏ */
  const swiperGallerySection = document.querySelector(".gallery");

  if (swiperGallerySection) {
    const pageAside = document.querySelector(".main__aside");

    if (pageAside == undefined) {
      const swiperGallery = new Swiper(".gallery__slider", {
        wrapperClass: "gallery__slider-inner",
        slideClass: "gallery__slide",
        observer: true,
        observeSlideChildren: true,
        observeParents: true,
        slidesPerView: "auto",
        spaceBetween: 10,
        speed: 500,
        watchOverflow: true,

        breakpoints: {
          720: {
            spaceBetween: 20,
          },
        },
      });
    } else {
      const swiperGallery = new Swiper(".gallery__slider", {
        wrapperClass: "gallery__slider-inner",
        slideClass: "gallery__slide",
        observer: true,
        observeSlideChildren: true,
        observeParents: true,
        slidesPerView: "auto",
        slidesPerGroup: 1,
        spaceBetween: 10,
        speed: 500,
        watchOverflow: true,

        navigation: {
          enabled: false,
          nextEl: ".gallery__button--next",
          prevEl: ".gallery__button--prev",
        },

        breakpoints: {
          720: {
            spaceBetween: 20,
          },
          980: {
            slidesPerView: 2,
            spaceBetween: 20,
            navigation: {
              enabled: true,
            },
          },
        },
      });
    }
  }

  /* РЎР»Р°Р№РґРµСЂ Р“Р°Р»РµСЂРµСЏ РѕС‚РµР»РµР№ */
  const galleryHotelsSection = document.querySelector(".gallery-hotels");

  if (galleryHotelsSection) {
    const pageAside = document.querySelector(".main__aside");

    if (pageAside == undefined) {
      const galleryHotels = new Swiper(".gallery-hotels__slider", {
        wrapperClass: "gallery-hotels__slider-inner",
        slideClass: "gallery-hotels__slide",
        observer: true,
        observeSlideChildren: true,
        observeParents: true,
        slidesPerView: "auto",
        spaceBetween: 20,
        speed: 500,
        watchOverflow: true,
        touchReleaseOnEdges: true,

        scrollbar: {
          el: ".gallery-hotels__scrollbar",
          draggable: true,
        },

        breakpoints: {
          720: {
            slidesPerView: 2,
          },
          980: {
            slidesPerView: 3,
          },
          1200: {
            slidesPerView: 4,
          },
        },
      });
    } else {
      const galleryHotelsNarrow = new Swiper(".gallery-hotels__slider", {
        wrapperClass: "gallery-hotels__slider-inner",
        slideClass: "gallery-hotels__slide",
        observer: true,
        observeSlideChildren: true,
        observeParents: true,
        slidesPerView: "auto",
        spaceBetween: 20,
        speed: 500,
        watchOverflow: true,
        touchReleaseOnEdges: true,

        scrollbar: {
          el: ".gallery-hotels__scrollbar",
          draggable: true,
        },

        breakpoints: {
          720: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 3,
          },
        },
      });
    }
  }

  /* РЎР»Р°Р№РґРµСЂ Р“Р»Р°РІРЅС‹Р№ */
  const heroSlider = new Swiper(".hero__slider", {
    wrapperClass: "hero__slider-inner",
    slideClass: "hero__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: 1,
    spaceBetween: 10,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,
    loop: true,

    pagination: {
      enabled: true,
      el: ".hero__pagination",
      type: "bullets",
    },

    navigation: {
      enabled: false,
      nextEl: ".hero__button--next",
      prevEl: ".hero__button--prev",
    },

    breakpoints: {
      720: {
        slidesPerView: "auto",
        //                slidesPerGroup: 3,
        speed: 800,
        pagination: {
          enabled: false,
        },
        navigation: {
          enabled: true,
        },
      },
    },
  });

  /* РЎР»Р°Р№РґРµСЂ Р“Р»Р°РІРЅС‹Р№ 25 1 */
  const hero1SliderItems = document.querySelectorAll(".hero1__slide");
  const hero1Slider = new Swiper(".hero1__slider", {
    wrapperClass: "hero1__slider-inner",
    slideClass: "hero1__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: 1,
    spaceBetween: 10,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,
    // preloadImages: false,
    // lazy: true,
    loop: hero1SliderItems.length > 1,
    // autoplay: {
    //     enabled: hero1SliderItems.length > 1,
    //     delay: 5000,
    //     pauseOnMouseEnter: true,
    //     disableOnInteraction: false
    // },

    navigation: {
      enabled: false,
      nextEl: ".hero1__button--next",
      prevEl: ".hero1__button--prev",
    },

    breakpoints: {
      720: {
        speed: 800,
        navigation: {
          enabled: true,
        },
      },
    },
  });

  /* РЎР»Р°Р№РґРµСЂ Р“Р»Р°РІРЅС‹Р№ 25 2 */
  const getHero2Info = () => {
    const items = document.querySelectorAll(".hero2__slide");
    const hero2Count = items.length;
    const width = window.innerWidth;
    const hero2CanLoop =
      hero2Count <= 1
        ? false
        : hero2Count > 4
          ? true
          : hero2Count === 4
            ? width < 1306
            : hero2Count === 3
              ? width < 912
              : width < 612;

    return { hero2CanLoop, hero2Count };
  };

  const { hero2CanLoop, hero2Count } = getHero2Info();

  const hero2Slider = new Swiper(".hero2__slider", {
    wrapperClass: "hero2__slider-inner",
    slideClass: "hero2__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: "auto",
    slidesPerGroup: 1,
    spaceBetween: 8,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,
    // preloadImages: false,
    // lazy: {
    //     enabled: true,
    //     loadOnTransitionStart: true,
    // },
    // watchSlidesProgress: true,
    loop: hero2CanLoop,
    // autoplay: {
    //     enabled: hero2CanLoop,
    //     delay: 5000,
    //     pauseOnMouseEnter: true,
    //     disableOnInteraction: false
    // },

    pagination: {
      enabled: hero2CanLoop,
      el: ".hero2__pagination",
      type: "bullets",
      clickable: true,
    },

    breakpoints: {
      720: {
        slidesPerGroup: hero2Count % 2 === 0 ? 2 : 1,
        loopedSlides: hero2Count,
        speed: 800,
      },
      980: {
        slidesPerGroup: hero2Count % 3 === 0 ? 3 : 1,
        loopedSlides: hero2Count,
        speed: 800,
      },
      1330: {
        slidesPerGroup: hero2Count % 4 === 0 ? 4 : 1,
        loopedSlides: hero2Count,
        speed: 800,
      },
    },
  });

  /* РЎР»Р°Р№РґРµСЂ РќРѕРІРѕСЃС‚Рё */
  const newsSlider = new Swiper(".gallery-news__slider", {
    wrapperClass: "gallery-news__slider-inner",
    slideClass: "gallery-news__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: "auto",
    spaceBetween: 10,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,

    scrollbar: {
      el: ".gallery-news__scrollbar",
      draggable: true,
    },

    navigation: {
      enabled: false,
      nextEl: ".gallery-news__button--next",
      prevEl: ".gallery-news__button--prev",
    },

    breakpoints: {
      720: {
        spaceBetween: 20,
      },
      980: {
        spaceBetween: 20,
        slidesPerView: 2,
        navigation: {
          enabled: true,
        },
      },
      1200: {
        spaceBetween: 20,
        slidesPerView: 3,
        navigation: {
          enabled: true,
        },
      },
      1600: {
        spaceBetween: 20,
        slidesPerView: 4,
        navigation: {
          enabled: true,
        },
      },
    },
  });

  /* РЎР»Р°Р№РґРµСЂ offer */
  const offerItems = document.querySelectorAll(".offer__item");
  const offerSlider = new Swiper(".offer__slider", {
    wrapperClass: "offer__list",
    slideClass: "offer__item",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: 1,
    spaceBetween: 10,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,
    loop: offerItems.length > 1,
    autoplay: {
      enabled: offerItems.length > 1,
      delay: 3000,
      pauseOnMouseEnter: true,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".offer__button--next",
      prevEl: ".offer__button--prev",
    },
    pagination: {
      enabled: offerItems.length > 1,
      el: ".offer__pagination",
      type: "bullets",
    },
  });

  /* РЎР»Р°Р№РґРµСЂ РђРєС†РёРё */
  const promoSlider = new Swiper(".gallery-promo__slider", {
    wrapperClass: "gallery-promo__slider-inner",
    slideClass: "gallery-promo__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: "auto",
    spaceBetween: 10,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,

    scrollbar: {
      el: ".gallery-promo__scrollbar",
      draggable: true,
    },

    navigation: {
      enabled: false,
      nextEl: ".gallery-promo__button--next",
      prevEl: ".gallery-promo__button--prev",
    },

    breakpoints: {
      720: {
        spaceBetween: 20,
      },
      980: {
        slidesPerView: 2,
        navigation: {
          enabled: true,
        },
      },
      1200: {
        slidesPerView: 3,
        navigation: {
          enabled: true,
        },
      },
    },
  });

  /* РЎР»Р°Р№РґРµСЂ РћС‚Р·С‹РІС‹ */
  const reviewsSlider = new Swiper(".gallery-reviews__slider", {
    wrapperClass: "gallery-reviews__slider-inner",
    slideClass: "gallery-reviews__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: "auto",
    spaceBetween: 10,
    speed: 500,
    watchOverflow: true,
    touchReleaseOnEdges: true,
    loop: true,

    scrollbar: {
      el: ".gallery-reviews__scrollbar",
      draggable: true,
    },

    navigation: {
      enabled: true,
      nextEl: ".gallery-reviews__button--next",
      prevEl: ".gallery-reviews__button--prev",
    },

    breakpoints: {
      720: {
        spaceBetween: 20,
      },
      980: {
        spaceBetween: 20,
        slidesPerView: 2,
      },
      1200: {
        spaceBetween: 20,
        slidesPerView: 3,
      },
    },
  });

  /* РЎР»Р°Р№РґРµСЂ Р›РµР№Р±Р»С‹ */
  const labelsSlider = new Swiper(".gallery-labels__slider", {
    wrapperClass: "gallery-labels__slider-inner",
    slideClass: "gallery-labels__slide",
    observer: true,
    observeSlideChildren: true,
    observeParents: true,
    slidesPerView: "auto",
    spaceBetween: 18,
    speed: 1000,
    watchOverflow: true,
    // touchReleaseOnEdges: true,
    loop: true,
    autoplay: {
      delay: 5000,
    },

    breakpoints: {
      720: {
        slidesPerView: 5,
        spaceBetween: 0,
      },
    },
  });

  /* Р РµРєРѕРјРµРЅРґСѓРµРјС‹Рµ С‚СѓСЂС‹: РњРѕР±РёР»СЊРЅС‹Рµ - СЃР»Р°Р№РґРµСЂ, РїР»Р°РЅС€РµС‚С‹ Рё Р±РѕР»СЊС€Рµ - СЃРµС‚РєР° СЃ РєРѕРЅРѕРїРєРѕР№ "РџРѕРєР°Р·Р°С‚СЊ РµС‰С‘" */
  const cardsGrid = {
    grid: "cards-grid",
    gridList: "cards-grid__list",
    gridItem: "cards-grid__item",
    gridBtnMoreWrap: "cards-grid__btn-wrap",
    gridBtnMore: "cards-grid__btn",
    grid44: {
      visibleLinesStart: 2,
      visibleLinesStep: 2,
    },
  };

  const grid44All = document.querySelectorAll(`.${cardsGrid.grid}--4-4`);

  if (grid44All.length > 0) {
    const grid44GallerySettings = {
      wrapperClass: "cards-grid__list",
      slideClass: "cards-grid__item",
      observer: true,
      observeSlideChildren: true,
      observeParents: true,
      slidesPerView: "auto",
      spaceBetween: 20,
      speed: 500,
      watchOverflow: true,
      touchReleaseOnEdges: true,

      scrollbar: {
        el: ".cards-grid__scrollbar",
        draggable: true,
      },

      breakpoints: {
        720: {
          spaceBetween: 0,
        },
      },
    };

    let grid44Gallery = undefined;
    function grid44Unpade() {
      let screenWidth = window.innerWidth;
      if (screenWidth < 720 && grid44Gallery == undefined) {
        grid44Gallery = new Swiper(".cards-grid--4-4", grid44GallerySettings);
      } else if (screenWidth >= 720 && grid44Gallery != undefined) {
        if (grid44Gallery.length) {
          for (let x = grid44Gallery.length - 1; x >= 0; x--) {
            grid44Gallery[x].destroy();
          }
        } else {
          grid44Gallery.destroy();
        }
        grid44Gallery = undefined;
        grid44All.forEach((grid44) => {
          let itemsList = grid44.querySelector(`.${cardsGrid.gridList}`);
          let items = grid44.querySelectorAll(`.${cardsGrid.gridItem}`);
          itemsList.removeAttribute("style");
          items.forEach((item) => item.removeAttribute("style"));
        });
      }
    }

    window.addEventListener("load", grid44Unpade);
    window.addEventListener("resize", grid44Unpade);
  }

  /* РЎРµС‚РєР° 3-3: РњРѕР±РёР»СЊРЅС‹Рµ - СЃР»Р°Р№РґРµСЂ, РїР»Р°РЅС€РµС‚С‹ Рё Р±РѕР»СЊС€Рµ - СЃРµС‚РєР° */
  const grid33SmDom = {
    slider: "cards-grid--3-3-sm",
    list: "cards-grid__list",
    item: "cards-grid__item",
    scroll: "cards-grid__scrollbar",
  };

  const grid33Sm = document.querySelector(`.${grid33SmDom.slider}`);

  if (grid33Sm) {
    let list = grid33Sm.querySelector(`.${grid33SmDom.list}`);
    let items = grid33Sm.querySelectorAll(`.${grid33SmDom.item}`);

    const grid33SmGallerySettings = {
      wrapperClass: grid33SmDom.list,
      slideClass: grid33SmDom.item,
      observer: true,
      observeSlideChildren: true,
      observeParents: true,
      slidesPerView: "auto",
      spaceBetween: 20,
      speed: 500,
      watchOverflow: true,
      touchReleaseOnEdges: true,

      scrollbar: {
        el: "." + grid33SmDom.scroll,
        draggable: true,
      },

      breakpoints: {
        720: {
          spaceBetween: 0,
        },
      },
    };

    let grid33SmGallery = undefined;

    function grid33SmUpdate() {
      let screenWidth = window.innerWidth;
      if (screenWidth < 720 && grid33SmGallery == undefined) {
        grid33SmGallery = new Swiper(
          "." + grid33SmDom.slider,
          grid33SmGallerySettings,
        );
      } else if (screenWidth >= 720 && grid33SmGallery != undefined) {
        grid33SmGallery.destroy();
        grid33SmGallery = undefined;
        list.removeAttribute("style");
        items.forEach((item) => item.removeAttribute("style"));
      }
    }

    window.addEventListener("load", grid33SmUpdate);
    window.addEventListener("resize", grid33SmUpdate);
  }
});
