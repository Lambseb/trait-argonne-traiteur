// Apparition progressive au défilement (texte et images)
(function () {
  var SELECTOR = ".section__head, .split > *, .grid > *, .gallery > *, .banner .container > *, .note, .legal, .form";
  var els = document.querySelectorAll(SELECTOR);
  function show(el) { el.classList.add("is-visible"); }
  els.forEach(function (el) {
    el.classList.add("reveal");
    // Décalage progressif entre éléments d'une même grille
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    if (el.parentNode.matches(".grid, .gallery, .split, .container")) el.style.setProperty("--d", Math.min(i, 5) * 90 + "ms");
  });
  if (!("IntersectionObserver" in window)) { els.forEach(show); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(function (el) { io.observe(el); });

  // Filet de sécurité : un défilement très rapide (ou un lien d'ancre) peut faire
  // « sauter » un élément sans que l'observateur ne le voie. On révèle alors
  // tout élément déjà atteint ou dépassé par le défilement.
  var pending = Array.prototype.slice.call(els);
  var ticking = false;
  function sweep() {
    ticking = false;
    pending = pending.filter(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight - 40) {
        show(el);
        io.unobserve(el);
        return false;
      }
      return true;
    });
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(sweep); }
  }, { passive: true });
  window.addEventListener("load", sweep);
})();
