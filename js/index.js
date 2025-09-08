$(function () {
  const cursor = document.getElementById('pink-cursor');

  window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });



  $('button').click(function () {
    $('.nav-fage').show();
  });

  $('span').click(function () {
    $('.nav-fage').hide();;
  });


})