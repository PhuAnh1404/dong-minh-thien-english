/* Góc tự học: danh sách bài + trang đọc bài (tu-hoc.html#id-bai) */
document.addEventListener('DOMContentLoaded', function () {
  var POSTS = window.TUHOC || [];
  var list = document.getElementById('tuhoc-list'), post = document.getElementById('tuhoc-post');
  if (!list) return;
  var grid = list.querySelector('.tuhoc-grid'), filter = list.querySelector('.tuhoc-filter');
  var current = 'Tất cả';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function date(d) { var p = String(d || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; }
  var cats = ['Tất cả'].concat(POSTS.map(function (p) { return p.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }));

  function renderList() {
    filter.innerHTML = cats.length > 2 ? cats.map(function (c) {
      return '<button type="button" aria-pressed="' + (c === current) + '">' + esc(c) + '</button>';
    }).join('') : '';
    var items = POSTS.filter(function (p) { return current === 'Tất cả' || p.category === current; });
    grid.innerHTML = items.length ? items.map(function (p) {
      return '<li><a class="tuhoc-card" href="#' + esc(p.id) + '">' +
        '<span class="tuhoc-meta"><span class="tuhoc-cat">' + esc(p.category) + '</span>' + (p.youtube ? '<span class="tuhoc-tag">Có video</span>' : '') + '</span>' +
        '<h2>' + esc(p.title) + '</h2><p>' + esc(p.summary || '') + '</p>' +
        '<span class="tuhoc-foot"><span>' + date(p.date) + '</span><span class="tuhoc-more">Đọc bài →</span></span></a></li>';
    }).join('') : '<li class="tuhoc-empty">Bài học đang được cập nhật, bạn quay lại sau nhé.</li>';
  }

  function body(lines) {
    var out = '', ul = false;
    (lines || []).forEach(function (l) {
      var isLi = l.indexOf('- ') === 0;
      if (ul && !isLi) { out += '</ul>'; ul = false; }
      if (isLi) {
        if (!ul) { out += '<ul>'; ul = true; }
        var parts = l.slice(2).split(' > ');
        out += '<li>' + inline(parts[0]) + (parts[1] ? '<span class="tuhoc-ex">' + inline(parts[1]) + '</span>' : '') + '</li>';
      } else if (l.indexOf('## ') === 0) out += '<h2>' + inline(l.slice(3)) + '</h2>';
      else if (l.indexOf('> ') === 0) out += '<p class="tuhoc-ex">' + inline(l.slice(2)) + '</p>';
      else out += '<p>' + inline(l) + '</p>';
    });
    return out + (ul ? '</ul>' : '');
  }

  function renderPost(p) {
    var S = window.SITE;
    post.innerHTML =
      '<a class="tuhoc-back" href="#">← Tất cả bài tự học</a>' +
      '<p class="tuhoc-meta"><span class="tuhoc-cat">' + esc(p.category) + '</span><span>' + date(p.date) + '</span></p>' +
      '<h1 class="page-title">' + esc(p.title) + '</h1>' +
      (p.youtube ? '<div class="video-frame tuhoc-video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(p.youtube) + '?rel=0" title="' + esc(p.title) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' : '') +
      '<div class="tuhoc-body">' + body(p.body) + '</div>' +
      (p.link && p.link.url ? '<p><a class="btn btn-dark" href="' + esc(p.link.url) + '" target="_blank" rel="noopener">' + esc(p.link.label || 'Mở tài liệu') + '</a></p>' : '') +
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
  window.addEventListener('hashchange', route);
  route();
});
