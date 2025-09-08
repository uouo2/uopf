$(function () {
  let programAnimated = false;
  let certificateAnimated = false;

  $(window).on("scroll", function () {
    let scrollTop = $(window).scrollTop();
    let windowHeight = $(window).height();
    let skillsTop = $(".skills").offset().top;

    if (!programAnimated && scrollTop + (windowHeight / 2) > skillsTop) {
      $(".program-list li").each(function (index) {
        $(this).delay(index * 100).queue(function (next) {
          $(this).addClass("on");
          next();
        });
      });
      programAnimated = true;
    }

    if (!certificateAnimated && scrollTop + (windowHeight / 2) > skillsTop) {
      $(".certificate-list li").each(function (index) {
        $(this).delay(index * 100).queue(function (next) {
          $(this).addClass("on");
          next();
        });
      });
      certificateAnimated = true;
    }
  });

  // 마우스 커서
  const cursor = document.getElementById('pink-cursor');
  window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
});
