// bloomcity-N3 [BflvXd8vPA]
(function() {
  $(function() {
    $(".bloomcity-N3").each(function() {
      const $block = $(this);
      // Visual Swiper
      const visualSwiper = new Swiper(".bloomcity-N3 .visual-swiper", {
        speed: 600,
        parallax: true,
        loop: true,
        allowTouchMove: false,
        touchEventsTarget: "wrapper",
        slidesPerView: "auto",
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".bloomcity-N3 .visual-swiper .button-next",
          prevEl: ".bloomcity-N3 .visual-swiper .button-prev",
        },
        pagination: {
          el: ".bloomcity-N3 .visual-swiper .pagination_fraction",
          type: "fraction",
          formatFractionCurrent: function(number) {
            return ("0" + number).slice(-2);
          },
          formatFractionTotal: function(number) {
            return ("0" + number).slice(-2);
          },
          renderFraction: function(currentClass, totalClass) {
            return ('<span class="' + currentClass + '"></span>' + '<span class="' + totalClass + '"></span>');
          },
        },
      });
      // Visual Swiper Stop, Play Event
      $block.find(".stop-btn").on("click", function() {
        const $this = $(this);
        $this.toggleClass("stop");
        if ($this.hasClass("stop")) {
          visualSwiper.autoplay.stop();
          $this.find(".pause").css({
            display: "none"
          });
          $this.find(".play").css({
            display: "block"
          });
          setTimeout(function() {
            visualSwiper.autoplay.start();
            $block.find(".stop-btn .pause").css({
              display: "block"
            });
            $block.find(".stop-btn .play").css({
              display: "none"
            });
          }, 18000);
        } else {
          visualSwiper.autoplay.start();
          $this.find(".pause").css({
            display: "block"
          });
          $this.find(".play").css({
            display: "none"
          });
        }
      });
    });
  });
})();
// bloomcity-N5 [LdLVxd8W34]
(function() {
  $(function() {
    $(".bloomcity-N5").each(function() {
      const $block = $(this);
      // Visual Swiper
      const swiper = new Swiper(".bloomcity-N5 .content-slider", {
        loop: "true",
        initialSlide: 1,
        allowTouchMove: false,
        touchEventsTarget: "wrapper",
        observer: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".bloomcity-N5 .swiper-pagination",
          type: "progressbar",
        },
        breakpoints: {
          260: {
            slidesPerView: 1.22,
            spaceBetween: 20,
            centeredSlides: true,
          },
          768: {
            slidesPerView: 2.5,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 2.9,
            spaceBetween: 20,
          },
          1367: {
            slidesPerView: 3.457,
            spaceBetween: 30,
          },
        },
      });
    });
  });
})();
// personal-LplW0ne5l9 [OGlW0nwjY7]
(function() {
  $(function() {
    $(".personal-LplW0ne5l9").each(function() {
      const $block = $(this);
      // modalSet
      modalSet(".modalset-dim", "#modalSet1");

      function modalSet(dim, modalSet1) {
        // Modal Show
        $block.find('.modalset-btn').on('click', function() {
          $block.find(modalSet1).addClass('modalset-active');
          $block.find(dim).fadeIn();
        });
        // Modal Hide
        $block.find('.modalset-dim, .modal-close, .btnset-confirm').on('click', function() {
          $block.find(modalSet1).removeClass('modalset-active');
          $block.find(dim).fadeOut();
        });
      };
    });
  });
})();;