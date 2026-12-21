(function () {
  var b = document.querySelector('.menu'), n = document.getElementById('menu');
  if (!b || !n) return;
  function cerrar() { n.classList.remove('abierto'); b.setAttribute('aria-expanded', 'false'); }
  b.addEventListener('click', function () {
    var a = n.classList.toggle('abierto'); b.setAttribute('aria-expanded', a ? 'true' : 'false');
  });
  n.addEventListener('click', function (e) { if (e.target.tagName === 'A') cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
})();
