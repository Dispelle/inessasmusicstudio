// Homepage only. The page is rendered by the React bundle, which builds its nav from a fixed
// list of in-page anchors, so the Gallery link and the Photos section are added here instead
// of editing the bundle. The observer re-adds the link when React re-creates the mobile menu.
(function () {
  var root = document.getElementById('root'), photos = document.getElementById('photos');

  function patch() {
    var results = document.getElementById('results');
    if (results && photos.previousElementSibling !== results) results.after(photos);

    // desktop nav, mobile menu and footer: put "Gallery" after each "Results" link
    root.querySelectorAll('a[href="#results"]').forEach(function (a) {
      var next = a.nextElementSibling;
      if (next && next.getAttribute('href') === '/gallery/') return;
      var g = a.cloneNode(false); // same classes and inline style as its neighbours
      g.setAttribute('href', '/gallery/');
      g.textContent = 'Gallery';
      a.after(g);
    });
  }

  new MutationObserver(patch).observe(root, { childList: true, subtree: true });
  patch();
})();
