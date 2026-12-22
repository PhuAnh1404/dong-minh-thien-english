/* Góc tự học: danh sách bài + trang đọc bài (tu-hoc.html#ten-bai).
   Nội dung lấy từ content/tu-hoc.json (sửa bằng Pages CMS). */
document.addEventListener('DOMContentLoaded', function () {
  var list = document.getElementById('tuhoc-list'), post = document.getElementById('tuhoc-post');
  if (!list) return;
  var grid = list.querySelector('.tuhoc-grid'), filter = list.querySelector('.tuhoc-filter');
  var POSTS = [], cats = [], current = 'Tất cả';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function slug(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'bai';
  }
  function date(d) { var p = String(d || '').slice(0, 10).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; }
  function ytId(v) {
    v = String(v || '').trim(); if (!v) return '';
    var m = v.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/); if (m) return m[1];
    return /^[\w-]{11}$/.test(v) ? v : '';
  }
  function safeUrl(u) {
    u = String(u || '').trim().replace(/^\/(?=assets\/)/, '');
    return /^(https?:|mailto:|tel:|#)/i.test(u) || (/^[\w./-]+$/.test(u) && !/^\/\//.test(u)) ? u : '';
  }
  /* Chỉ giữ lại các thẻ định dạng bài viết, bỏ mọi thứ khác (script, style, sự kiện…) */
  var OK = { P: 1, H2: 1, H3: 1, H4: 1, UL: 1, OL: 1, LI: 1, STRONG: 1, B: 1, EM: 1, I: 1, U: 1, S: 1, A: 1, BLOCKQUOTE: 1, BR: 1, HR: 1, IMG: 1, CODE: 1, PRE: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, SPAN: 1, MARK: 1, SUB: 1, SUP: 1 };
  function clean(html) {
    var doc = new DOMParser().parseFromString('<div>' + (html || '') + '</div>', 'text/html'), root = doc.body.firstChild;
    (function walk(el) {
      Array.prototype.slice.call(el.children).forEach(function (c) {
        if (!OK[c.tagName]) {
          if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|FORM|INPUT|BUTTON|TEXTAREA|SELECT|LINK|META)$/.test(c.tagName)) { c.remove(); return; }
          while (c.firstChild) el.insertBefore(c.firstChild, c); c.remove(); return walk(el);
        }
        Array.prototype.slice.call(c.attributes).forEach(function (a) {
          var keep = (c.tagName === 'A' && a.name === 'href') || (c.tagName === 'IMG' && (a.name === 'src' || a.name === 'alt'));
          if (!keep) c.removeAttribute(a.name);
        });
        if (c.tagName === 'A') { var h = safeUrl(c.getAttribute('href')); if (h) { c.setAttribute('href', h); if (/^https?:/i.test(h)) { c.setAttribute('target', '_blank'); c.setAttribute('rel', 'noopener'); } } else c.removeAttribute('href'); }
        if (c.tagName === 'IMG') { var s = safeUrl(c.getAttribute('src')); if (s) { c.setAttribute('src', s); c.setAttribute('loading', 'lazy'); } else { c.remove(); return; } }
        walk(c);
      });
    })(root);
    return root.innerHTML;
  }

  function renderList() {
    filter.innerHTML = cats.length > 2 ? cats.map(function (c) {
      return '<button type="button" aria-pressed="' + (c === current) + '">' + esc(c) + '</button>';
    }).join('') : '';
    var items = POSTS.filter(function (p) { return current === 'Tất cả' || p.category === current; });
    grid.innerHTML = items.length ? items.map(function (p) {
      var img = safeUrl(p.image);
      return '<li><a class="tuhoc-card' + (img ? ' has-img' : '') + '" href="#' + esc(p.id) + '">' +
        (img ? '<img class="tuhoc-cover" src="' + esc(img) + '" alt="" loading="lazy">' : '') +
        '<span class="tuhoc-meta"><span class="tuhoc-cat">' + esc(p.category || 'Bài học') + '</span>' + (ytId(p.youtube) ? '<span class="tuhoc-tag">Có video</span>' : '') + '</span>' +
        '<h2>' + esc(p.title) + '</h2><p>' + esc(p.summary) + '</p>' +
        '<span class="tuhoc-foot"><span>' + date(p.date) + '</span><span class="tuhoc-more">Đọc bài →</span></span></a></li>';
    }).join('') : '<li class="tuhoc-empty">Bài học đang được cập nhật, bạn quay lại sau nhé.</li>';
  }

  function renderPost(p) {
    var S = window.SITE, yt = ytId(p.youtube), img = safeUrl(p.image), link = safeUrl(p.link_url);
    post.innerHTML =
      '<a class="tuhoc-back" href="#">← Tất cả bài tự học</a>' +
      '<p class="tuhoc-meta"><span class="tuhoc-cat">' + esc(p.category || 'Bài học') + '</span><span>' + date(p.date) + '</span></p>' +
      '<h1 class="page-title">' + esc(p.title) + '</h1>' +
      (yt ? '<div class="video-frame tuhoc-video"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '?rel=0" title="' + esc(p.title) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'
          : (img ? '<img class="tuhoc-hero" src="' + esc(img) + '" alt="">' : '')) +
      (p.body ? '<div class="tuhoc-body">' + clean(p.body) + '</div>' : '') +
      (link ? '<p><a class="btn btn-dark" href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(p.link_label || 'Mở tài liệu') + '</a></p>' : '') +
      '<div class="tuhoc-cta"><div><strong>Muốn biết mình đang ở trình độ nào?</strong><span>Làm bài kiểm tra miễn phí để được tư vấn lộ trình phù hợp.</span></div>' +
      '<a class="btn btn-dark" href="' + S.formTest + '" target="_blank">Kiểm tra trình độ miễn phí</a></div>';
  }

  function route() {
    var id = decodeURIComponent(location.hash.slice(1));
    var p = POSTS.filter(function (x) { return x.id === id; })[0];
    if (p) { renderPost(p); list.hidden = true; post.hidden = false; document.title = p.title + ' – Góc tự học'; }
    else { renderList(); list.hidden = false; post.hidden = true; document.title = 'Góc tự học – Đổng Minh Thiện English'; }
    window.scrollTo(0, 0);
  }
  filter.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    current = b.textContent; renderList();
  });

  grid.innerHTML = '<li class="tuhoc-empty">Đang tải bài học…</li>';
  window.loadContent('tu-hoc').then(function (data) {
    var seen = {};
    POSTS = data.filter(function (p) { return p && p.title; })
      .sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); })
      .map(function (p) { var id = slug(p.title), k = id, n = 2; while (seen[k]) k = id + '-' + n++; seen[k] = 1; p.id = k; return p; });
    cats = ['Tất cả'].concat(POSTS.map(function (p) { return p.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }));
    window.addEventListener('hashchange', route);
    route();
  });
});
