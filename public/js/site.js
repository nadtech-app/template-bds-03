// Replaces the WordPress-only scripts (inline preloader, ajax.js, Contact Form 7).
(function () {
  // Preloader (was an inline script on the original page)
  setTimeout(function () {
    var l = document.querySelector(".load_home_page");
    if (l) l.classList.add("complete");
    setTimeout(function () { document.body.classList.remove("unscrollable"); }, 100);
  }, 200);

  // News popup: article HTML comes from <template data-news-id> rendered from src/data/news.json
  var popup = document.getElementById("news-popup");
  if (popup) {
    var body = popup.querySelector(".news-popup-body");
    var isOpen = false;
    var open = function (id, push) {
      var tpl = document.querySelector('template[data-news-id="' + id + '"]');
      if (!tpl) return;
      body.innerHTML = tpl.innerHTML;
      popup.classList.add("open", "loaded");
      document.body.classList.add("np-lock");
      popup.querySelector(".news-popup-dialog").scrollTop = 0;
      if (push) history.pushState({ news: id }, "", location.pathname + "?news=" + id + "#news");
      isOpen = true;
    };
    var close = function (push) {
      popup.classList.remove("open", "loading", "loaded");
      document.body.classList.remove("np-lock");
      body.innerHTML = "";
      if (isOpen && push) history.pushState({ news: null }, "", location.pathname + "#news");
      isOpen = false;
    };
    document.addEventListener("click", function (e) {
      var item = e.target.closest && e.target.closest(".post_item[data-post]");
      if (item) { e.preventDefault(); open(item.getAttribute("data-post"), true); return; }
      if (e.target.closest && e.target.closest(".news-popup-close, .news-popup-overlay")) close(true);
    });
    document.addEventListener("keyup", function (e) { if (e.key === "Escape" && isOpen) close(true); });
    window.addEventListener("popstate", function (e) {
      if (e.state && e.state.news) open(e.state.news, false); else close(false);
    });
    var initId = new URLSearchParams(location.search).get("news");
    if (initId) {
      var news = document.getElementById("news");
      if (news) news.scrollIntoView();
      open(initId, false);
    }
  }

  // Forms: there is no backend, so submissions open the visitor's mail client addressed to the site contact.
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form.classList || !form.classList.contains("wpcf7-form")) return;
    e.preventDefault();
    var out = form.querySelector(".wpcf7-response-output");
    var missing = Array.prototype.filter.call(form.querySelectorAll(".wpcf7-validates-as-required, [name=accept-terms]"), function (el) {
      return el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
    });
    if (out) { out.style.display = "block"; out.textContent = missing.length ? (document.documentElement.lang.startsWith("vi") ? "Vui lòng điền đầy đủ thông tin hợp lệ." : "Please fill in all required fields correctly.") : ""; }
    if (missing.length) { missing[0].focus(); return; }
    var lines = Array.prototype.map.call(form.querySelectorAll("input[name]:not([type=submit]):not([type=checkbox]), textarea[name]"), function (el) {
      return (el.placeholder || el.name) + ": " + el.value;
    });
    location.href = "mailto:" + window.siteEmail + "?subject=" + encodeURIComponent(document.title) + "&body=" + encodeURIComponent(lines.join("\n"));
    form.reset();
  });
})();
