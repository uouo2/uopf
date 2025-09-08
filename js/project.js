$(function () {
  // 커서
  const cursor = document.getElementById('pink-cursor');

  window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });


  $('.graphic-card').each(function () {
    const bg = $(this).data('bg');
    $(this).css('--bg-img', `url(${bg})`);

    const styleTag = `<style>
      .graphic-card[data-bg="${bg}"]::before {
        background-image: url('${bg}');
      }
    </style>`;
    $('head').append(styleTag);
  });
  function preventScroll(e) {
    e.preventDefault();
  }

  function disableScroll() {
    
    // 모든 스크롤 차단
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('scroll', preventScroll, { passive: false });
    $(document).on('keydown.preventScroll', function (e) {
      const keys = [32, 33, 34, 35, 36, 37, 38, 39, 40];
      if (keys.includes(e.keyCode)) {
        e.preventDefault();
      }
    });
  }

  function enableScroll() {
    window.removeEventListener('wheel', preventScroll, { passive: false });
    window.removeEventListener('touchmove', preventScroll, { passive: false });
    window.removeEventListener('scroll', preventScroll, { passive: false });
    $(document).off('keydown.preventScroll');
  }

  // 팝업 내부 스크롤 허용
  $('.graphic-popup, .scroll-screen').on('wheel touchmove', function (e) {
    e.stopPropagation();
  });

  // 그래픽 팝업 열기
  $('.graphic-card').on('click', function () {
    const imgSrc = $(this).data('popup') || $(this).data('bg');
    $('#graphic-popup-img').attr('src', imgSrc);
    $('#graphic-popup').fadeIn();
    disableScroll();
  });

  // 그래픽 팝업 닫기
  $('.graphic-popup .close').on('click', function () {
    $('#graphic-popup').fadeOut();
    enableScroll();
  });

  // 앱 팝업 열기
  $('.project-card.app').on('click', function () {
    const src = $(this).data('full') || $(this).find('img').attr('src');
    $('#app-popup-img').attr('src', src);
    $('#app-popup').fadeIn();
    disableScroll();
  });

  // 앱 팝업 닫기
  $('.app-popup .close').on('click', function () {
    $('#app-popup').fadeOut();
    enableScroll();
  });
  // 섹션으로이동
  $(".scroll-btn").click(function (e) {
    e.preventDefault();
    var target = $($(this).data("target"));
    if (target.length) {
      $("html, body").animate({
        scrollTop: target.offset().top - 80
      }, 600);
    }
  });

})