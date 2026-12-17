/* Trang Bài báo học thuật: lấy từ content/bai-bao.json (sửa bằng Pages CMS) */
document.addEventListener('DOMContentLoaded', function () {
  var list = document.querySelector('.paper-list'); if (!list) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function url(u) { u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
  window.loadContent('bai-bao').then(function (data) {
    var P = data.filter(function (p) { return p && p.title; })
      .sort(function (a, b) { return String(b.year || '').localeCompare(String(a.year || '')); });
    list.innerHTML = P.length ? P.map(function (p) {
      var l = url(p.link);
      return '<li class="paper"><div class="paper-year">' + esc(p.year) + '</div><div class="paper-body">' +
        (p.venue ? '<p class="paper-venue">' + esc(p.venue) + '</p>' : '') +
        '<h2>' + esc(p.title) + '</h2>' +
        (p.authors ? '<p class="paper-authors">' + esc(p.authors) + '</p>' : '') +
        (p.summary ? '<p class="paper-summary">' + esc(p.summary) + '</p>' : '') +
        (l ? '<a class="paper-link" href="' + esc(l) + '" target="_blank" rel="noopener">Đọc bài báo →</a>' : '') +
        '</div></li>';
    }).join('') : '<li class="paper-empty"><strong>Các bài báo đang được cập nhật</strong><span>Nghiên cứu và bài viết học thuật của thầy Thiện và đội ngũ sẽ sớm được đăng tại đây.</span></li>';
  });
});
