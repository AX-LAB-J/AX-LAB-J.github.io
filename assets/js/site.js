(function () {
  var bar = document.querySelector(".bar");
  function paint() { bar.classList.toggle("solid", window.scrollY > 40); }
  addEventListener("scroll", paint, { passive: true });
  paint();
})();

// GitHub Pages lets browsers keep a page for 10 minutes. If a newer build is
// already published, load it once so old and new pages never mix.
(function () {
  function build(html) { return (html.match(/site\.js\?v=(\d+)/) || [])[1]; }
  var mine = build(document.documentElement.outerHTML);
  if (!mine || !window.fetch) return;
  fetch(location.pathname, { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (html) {
    var latest = build(html);
    if (!latest || Number(latest) <= Number(mine)) return;
    try {
      if (sessionStorage.getItem("build") === latest + location.pathname) return;
      sessionStorage.setItem("build", latest + location.pathname);
    } catch (e) { return; }
    location.reload();
  }).catch(function () {});
})();
