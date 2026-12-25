(function () {
  if (window.ncdrCardSwatches) return;
  window.ncdrCardSwatches = true;
  function mainImg(card) { return card ? card.querySelector('.card__media .media > img:first-child') : null; }
  function preview(sw) {
    var card = sw.closest('.card-wrapper');
    var img = mainImg(card);
    if (!img || !sw.dataset.srcset) return;
    if (!img.dataset.ncdrSrcset) { img.dataset.ncdrSrcset = img.getAttribute('srcset') || ''; img.dataset.ncdrSrc = img.getAttribute('src') || ''; }
    img.setAttribute('srcset', sw.dataset.srcset);
    img.setAttribute('src', sw.dataset.src);
    card.classList.add('ncdr-swatch-preview');
    card.querySelectorAll('.ncdr-swatch.is-active').forEach(function (el) { el.classList.remove('is-active'); });
    sw.classList.add('is-active');
  }
  function restore(list) {
    var card = list.closest('.card-wrapper');
    var img = mainImg(card);
    if (img && img.dataset.ncdrSrcset !== undefined) { img.setAttribute('srcset', img.dataset.ncdrSrcset); img.setAttribute('src', img.dataset.ncdrSrc); }
    if (card) { card.classList.remove('ncdr-swatch-preview'); card.querySelectorAll('.ncdr-swatch.is-active').forEach(function (el) { el.classList.remove('is-active'); }); }
  }
  document.addEventListener('mouseover', function (e) { var sw = e.target.closest && e.target.closest('.ncdr-swatch'); if (sw) preview(sw); });
  document.addEventListener('focusin', function (e) { var sw = e.target.closest && e.target.closest('.ncdr-swatch'); if (sw) preview(sw); });
  document.addEventListener('mouseout', function (e) {
    var list = e.target.closest && e.target.closest('.ncdr-swatches');
    if (list && !(e.relatedTarget && list.contains(e.relatedTarget))) restore(list);
  });
  document.addEventListener('focusout', function (e) {
    var list = e.target.closest && e.target.closest('.ncdr-swatches');
    if (list && !(e.relatedTarget && list.contains(e.relatedTarget))) restore(list);
  });
})();
