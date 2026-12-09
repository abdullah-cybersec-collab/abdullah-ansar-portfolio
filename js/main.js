(function () {
  // Typing effect
  var el = document.getElementById('typed');
  var text = 'defending networks, hunting threats.';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = text; }
  else { var i = 0; (function t(){ el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(t, 55); })(); }

  // Mobile menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

  // CV modal
  var modal = document.getElementById('cvModal');
  document.getElementById('cvOpen').addEventListener('click', function () { modal.showModal(); });
  document.getElementById('cvClose').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });

  // Copy email
  var copy = document.getElementById('copyMail');
  copy.addEventListener('click', function () {
    var mail = 'abdullahansar483@gmail.com';
    var done = function () { copy.textContent = 'Copied!'; setTimeout(function () { copy.textContent = 'Copy email address'; }, 1800); };
    if (navigator.clipboard) { navigator.clipboard.writeText(mail).then(done); }
    else { var t = document.createElement('textarea'); t.value = mail; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); done(); }
  });
})();
