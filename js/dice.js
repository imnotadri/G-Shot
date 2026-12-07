/* G-SHOT · dados 3D en CSS
   GSDice.create({faces: null | [6 textos], color, dark, pip, size}) → {el, roll(i?) → Promise<i>, show(i)} */
window.GSDice = (function () {
  var PIPS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  // cara i (0..5) → posición en el cubo; opuestas suman 7
  var POS = ['rotateY(0deg)', 'rotateX(90deg)', 'rotateY(90deg)', 'rotateY(-90deg)', 'rotateX(-90deg)', 'rotateY(180deg)'];
  var SHOW = [[0, 0], [-90, 0], [0, -90], [0, 90], [90, 0], [0, 180]];

  function pipHTML(i) {
    var on = PIPS[i], h = '<div class="pips">';
    for (var k = 0; k < 9; k++) h += on.indexOf(k) > -1 ? '<i></i>' : '<span></span>';
    return h + '</div>';
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function create(opt) {
    opt = opt || {};
    var wrap = document.createElement('div');
    wrap.className = 'die-wrap';
    if (opt.size) wrap.style.setProperty('--s', opt.size + 'px');
    if (opt.color) wrap.style.setProperty('--dc', opt.color);
    if (opt.dark) wrap.style.setProperty('--dd', opt.dark);
    if (opt.pip) wrap.style.setProperty('--pip', opt.pip);
    var die = document.createElement('div');
    die.className = 'die';
    var half = 'calc(var(--s) / 2)';
    var h = '';
    // núcleos para tapar las esquinas redondeadas
    ['none', 'rotateX(90deg)', 'rotateY(90deg)'].forEach(function (t) { h += '<div class="core" style="transform:' + t + '"></div>'; });
    for (var i = 0; i < 6; i++) {
      var inner = opt.faces ? esc(opt.faces[i]) : pipHTML(i);
      h += '<div class="f' + (opt.faces ? ' txt' : '') + '" style="transform:' + POS[i] + ' translateZ(' + half + ')">' + inner + '</div>';
    }
    die.innerHTML = h;
    wrap.appendChild(die);
    var rx = -18, ry = 24, cur = 0;
    die.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';

    function setTo(i, spins) {
      var t = SHOW[i];
      var baseX = rx - (((rx % 360) + 360) % 360), baseY = ry - (((ry % 360) + 360) % 360);
      rx = baseX + 360 * (spins || 0) + t[0] + (spins ? 360 : 0);
      ry = baseY + 360 * (spins || 0) + t[1] + (spins ? 360 : 0);
      die.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
      cur = i;
    }
    return {
      el: wrap,
      get value() { return cur; },
      setFaces: function (faces) {
        var fs = die.querySelectorAll('.f');
        for (var i = 0; i < 6; i++) fs[i].textContent = faces[i];
      },
      show: function (i) { setTo(i, 0); },
      roll: function (forced) {
        var i = typeof forced === 'number' ? forced : Math.floor(Math.random() * 6);
        wrap.classList.remove('toss'); void wrap.offsetWidth; wrap.classList.add('toss');
        if (window.SFX) SFX.rattle();
        setTo(i, 2 + Math.floor(Math.random() * 2));
        return new Promise(function (res) { setTimeout(function () { if (window.SFX) SFX.land(); res(i); }, 1150); });
      }
    };
  }
  return { create: create };
})();
