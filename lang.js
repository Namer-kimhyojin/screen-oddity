// Picks the page language (saved choice, then the browser's languages) and fills in the text.
(function () {
  var dict = window.I18N, codes = Object.keys(dict);

  function match(tag) {
    tag = (tag || '').toLowerCase();
    if (tag.indexOf('zh') === 0) {
      return /hant|tw|hk|mo/.test(tag) ? 'zh-Hant' : 'zh-Hans';
    }
    if (tag.indexOf('pt') === 0) return 'pt-BR';
    var base = tag.split('-')[0];
    return codes.indexOf(base) >= 0 ? base : null;
  }

  function pick() {
    var saved = localStorage.getItem('lang');
    if (saved && dict[saved]) return saved;
    var tags = navigator.languages || [navigator.language];
    for (var i = 0; i < tags.length; i++) {
      var code = match(tags[i]);
      if (code) return code;
    }
    return 'en';
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function apply(code) {
    var t = dict[code];
    document.documentElement.lang = code;
    document.title = t.title;
    document.querySelector('meta[name="description"]').content = t.desc;
    each('[data-t]', function (el) {
      var value = t[el.dataset.t];
      if (el.hasAttribute('data-html')) el.innerHTML = value; else el.textContent = value;
    });
    each('[data-fx]', function (el) { el.textContent = t.effects[+el.dataset.fx]; });
    each('[data-note]', function (el) { el.textContent = t.notes[+el.dataset.note]; });
    each('[data-fx-alt]', function (el) { el.alt = t.effects[+el.dataset.fxAlt]; });
    each('[data-app]', function (el) { el.textContent = t.apps[+el.dataset.app]; });
    document.getElementById('settings-shot').src = 'img/settings-' + code + '.webp';
    document.querySelector('.lang').value = code;
  }

  var select = document.querySelector('.lang');
  select.addEventListener('change', function () {
    localStorage.setItem('lang', select.value);
    apply(select.value);
  });
  apply(pick());
})();
