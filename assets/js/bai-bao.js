/* Trang Bài báo học thuật: hiển thị danh sách từ window.BAIBAO (data.js) */
document.addEventListener('DOMContentLoaded', function () {
  var list = document.querySelector('.paper-list'); if (!list) return;
  var P = window.BAIBAO || [];
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  list.innerHTML = P.length ? P.map(function (p) {
    return '<li class="paper"><div class="paper-year">' + esc(p.year) + '</div><div class="paper-body">' +
      (p.venue ? '<p class="paper-venue">' + esc(p.venue) + '</p>' : '') +
      '<h2>' + esc(p.title) + '</h2>' +
      (p.authors ? '<p class="paper-authors">' + esc(p.authors) + '</p>' : '') +
      (p.summary ? '<p class="paper-summary">' + esc(p.summary) + '</p>' : '') +
      (p.link ? '<a class="paper-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">Đọc bài báo →</a>' : '') +
      '</div></li>';
  }).join('') : '<li class="paper-empty"><strong>Các bài báo đang được cập nhật</strong><span>Nghiên cứu và bài viết học thuật của thầy Thiện và đội ngũ sẽ sớm được đăng tại đây.</span></li>';
});
