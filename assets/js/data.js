/* ==========================================================
   DỮ LIỆU WEBSITE – sửa ở đây là cập nhật trên mọi trang.
   ========================================================== */

window.SITE = {
  name: 'Đổng Minh Thiện English',
  slogan: 'Bring English into Life',
  address: '24/42/4 Nguyễn Văn Cừ, P. Cầu Ông Lãnh, TP.HCM',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=24%2F42%2F4+Nguy%E1%BB%85n+V%C4%83n+C%E1%BB%AB%2C+C%E1%BA%A7u+%C3%94ng+L%C3%A3nh%2C+TP.HCM',
  hotlines: ['0973 767 055', '0909 458 918'],
  email: 'dongminhthienenglish@gmail.com',
  facebook: 'https://facebook.com/dongminhthienenglish',
  threads: 'https://www.threads.com/@dmt_eng',
  tiktok: 'https://www.tiktok.com/@dongminhthienenglish',
  zalo: 'https://zalo.me/0909458918',
  youtube: 'https://www.youtube.com/@dongminhthienenglish',
  /* Trang đăng ký nằm ngay trên web (form Tally được nhúng bên trong) */
  formTuVan: 'tu-van.html',
  formTest: 'test-trinh-do.html',
  tallyTuVan: 'Zj4DE5',
  tallyTest: 'rj7OPp'
};

/* Các con số nổi bật */
window.STATS = [
  { value: '8.5', label: 'IELTS cao nhất học viên từng đạt' },
  { value: '70%', label: 'học viên tốt nghiệp 2024–2025 đạt IELTS 7.0–7.5' },
  { value: '10+', label: 'quốc gia học viên đã nộp hồ sơ du học, định cư thành công' },
  { value: '80%', label: 'học viên đến từ lời giới thiệu của cựu học viên' }
];

/* Chương trình BEACH */
window.COURSES = [
  {
    letter: 'B', name: 'BEGINNING', short: 'Lấy lại gốc',
    desc: 'Trồng lại “gốc” tiếng Anh cho các bạn “mất gốc”',
    forWho: 'Bạn nghĩ mình đã “mất gốc”, quên gần hết kiến thức và ngại bắt đầu lại.',
    learn: ['Ngữ pháp nền tảng, học lại từ cấu trúc câu cơ bản', 'Từ vựng thông dụng theo chủ đề gần gũi', 'Phát âm chuẩn ngay từ đầu'],
    how: ['Đi từ dễ đến khó, không dồn kiến thức', 'Luyện tập ngay trên lớp sau mỗi phần', 'Lớp dưới 10 học viên, thầy theo sát từng bạn']
  },
  {
    letter: 'E', name: 'ENHANCING', short: 'Cơ bản → học thuật',
    desc: 'Tiếng Anh cơ bản – nâng cao – học thuật',
    forWho: 'Bạn đã có nền cơ bản, muốn nâng lên trình độ cao hơn và làm quen tiếng Anh học thuật.',
    learn: ['Nâng cấp ngữ pháp và từ vựng lên trình độ cao', 'Tiếng Anh học thuật: đọc hiểu và viết luận', 'Tư duy ngôn ngữ: chuyển từ người học sang người sử dụng'],
    how: ['Thực hành nói và viết thường xuyên', 'Luyện tư duy logic qua từng bài học', 'Nhận phản hồi trực tiếp từ giáo viên']
  },
  {
    letter: 'A', name: 'ADVANCING', short: 'Luyện thi IELTS',
    desc: 'Luyện thi IELTS: kỹ năng xử lý đề thi',
    forWho: 'Bạn cần IELTS cho du học, định cư, tốt nghiệp hoặc công việc.',
    learn: ['Kỹ năng xử lý từng dạng đề ở cả 4 kỹ năng', 'Chiến thuật làm bài và quản lý thời gian', 'Làm mock test sát đề thi thật'],
    how: ['Sửa bài chi tiết theo tiêu chí chấm', 'Lộ trình cá nhân hóa, không kéo dài', 'Hỗ trợ tư vấn du học, định cư']
  },
  {
    letter: 'C', name: 'CHALLENGING', short: 'Khóa ngắn hạn',
    desc: 'Khóa ngắn hạn: Tiếng Anh chuyên ngành và Tiếng Anh thương mại',
    forWho: 'Bạn đi làm hoặc học chuyên ngành, cần một khóa ngắn hạn để dùng tiếng Anh cho mục tiêu cụ thể.',
    learn: ['Khóa ngắn hạn Tiếng Anh chuyên ngành theo lĩnh vực của bạn', 'Khóa ngắn hạn Tiếng Anh thương mại cho môi trường công việc', 'Các khóa ngắn hạn khác'],
    how: ['Nội dung bám sát công việc thực tế', 'Thời lượng ngắn hạn, tập trung đúng mục tiêu', 'Hỗ trợ tư vấn hướng nghiệp']
  },
  {
    letter: 'H', name: 'HEALING', short: 'Giao tiếp & duy trì',
    desc: 'Tiếng Anh giao tiếp và duy trì thói quen sử dụng tiếng Anh',
    forWho: 'Bạn muốn tự tin giao tiếp, từng có trải nghiệm học tiếng Anh không vui, hoặc muốn giữ tiếng Anh không bị mai một.',
    learn: ['Tiếng Anh giao tiếp trong các tình huống hằng ngày', 'Chữa lành “trauma” với tiếng Anh', 'Duy trì thói quen sử dụng tiếng Anh trong môi trường tự nhiên, thoải mái'],
    how: ['Không áp lực điểm số', 'Trò chuyện, giao tiếp là chính', 'Đề cao tính cách cá nhân của từng bạn']
  }
];

/* Thành tích học viên – thêm học viên mới bằng cách thêm một dòng (web tự xếp điểm từ cao xuống thấp) */
window.STUDENTS = [
  { name: 'Nguyễn Chấn Ninh', ielts: '8.0', job: 'Motion Designer tại Úc' },
  { name: 'Trương Minh Thông', ielts: '8.0', job: 'Bác sĩ tại Anh' },
  { name: 'Nguyễn Triều Tiên', ielts: '8.0', job: 'Giáo viên tiếng Anh' },
  { name: 'Nguyễn Hoa Hạnh Duyên', ielts: '7.5', job: 'Du học sinh Mỹ' },
  { name: 'Phạm Thị Minh Hậu', ielts: '7.5', job: 'Luật sư' },
  { name: 'Nguyễn Huy Đức', ielts: '7.5', job: 'Học sinh THPT chuyên Lê Hồng Phong' },
  { name: 'Nguyễn Hải Cơ', ielts: '7.0', job: 'Nghiên cứu sinh tiến sĩ tại Thụy Điển' },
  { name: 'Nguyễn Quang Minh', ielts: '7.0', job: 'Học sinh THPT Nam Sài Gòn' },
  { name: 'Phạm Hoàng Gia Huy', ielts: '7.0', job: 'Sinh viên cao học tại Mỹ' },
  { name: 'Phạm Minh Nhật', ielts: '7.0', job: 'Du học sinh Úc' }
];

/* ==========================================================
   GÓC TỰ HỌC – mỗi bài là một khối { ... }. Bài mới đặt lên đầu danh sách.
   - id: tên ngắn không dấu, không trùng (dùng làm đường link)
   - category: nhóm bài (Ngữ pháp, Từ vựng, Phát âm, IELTS, Giao tiếp...)
   - date: ngày đăng (năm-tháng-ngày)
   - summary: 1–2 câu giới thiệu hiện ở ngoài danh sách
   - youtube: (không bắt buộc) mã video YouTube, ví dụ 'eZ7yZ8iNHxU'
   - link: (không bắt buộc) { label: 'Tải tài liệu', url: 'https://...' }
   - body: nội dung bài. Mỗi dòng là một đoạn.
       Dòng bắt đầu bằng '## ' là tiêu đề nhỏ, '- ' là gạch đầu dòng,
       '> ' là câu ví dụ. Viết **chữ** để in đậm.
   ========================================================== */
window.TUHOC = [
  {
    id: 'since-va-for',
    category: 'Ngữ pháp',
    date: '2026-12-03',
    title: 'Phân biệt “since” và “for” trong thì hiện tại hoàn thành',
    summary: 'Hai từ đều nói về thời gian nhưng đi với hai kiểu mốc khác nhau. Nhớ một quy tắc là hết nhầm.',
    body: [
      'Khi dùng thì hiện tại hoàn thành để nói một việc kéo dài từ quá khứ đến bây giờ, ta hay gặp **since** và **for**. Điểm khác nhau nằm ở thứ đứng sau chúng.',
      '## For + khoảng thời gian',
      'Dùng **for** khi nói việc đó đã kéo dài **bao lâu**.',
      '> I have lived in Ho Chi Minh City for ten years.',
      '> She has studied English for six months.',
      '## Since + mốc thời gian',
      'Dùng **since** khi nói việc đó bắt đầu **từ lúc nào**.',
      '> I have lived in Ho Chi Minh City since 2016.',
      '> She has studied English since last June.',
      '## Mẹo nhớ nhanh',
      '- Trả lời được câu hỏi “bao lâu?” → **for** (for two days, for a long time)',
      '- Trả lời được câu hỏi “từ khi nào?” → **since** (since Monday, since I was a child)'
    ]
  },
  {
    id: 'thay-the-very-good',
    category: 'Từ vựng',
    date: '2026-12-03',
    title: '5 cách nói thay cho “very good”',
    summary: 'Nói “very good” mãi sẽ khiến câu nói nhạt. Đây là vài từ thay thế tự nhiên, dùng được cả khi nói lẫn viết.',
    body: [
      '“Very good” không sai, nhưng dùng lặp lại nhiều lần sẽ làm câu thiếu sắc thái. Thử thay bằng những từ dưới đây.',
      '- **excellent**: rất tốt, xuất sắc. > The food at this restaurant is excellent.',
      '- **impressive**: gây ấn tượng. > Your presentation was really impressive.',
      '- **outstanding**: nổi bật hơn hẳn. > She received an award for her outstanding work.',
      '- **brilliant**: tuyệt vời (hay dùng trong tiếng Anh–Anh). > That’s a brilliant idea!',
      '- **superb**: hoàn hảo, chất lượng cao. > The view from the top was superb.',
      '## Lưu ý',
      'Những từ này đã mang nghĩa “rất” bên trong, nên không nói “very excellent” hay “very outstanding”. Nếu muốn nhấn mạnh, dùng **absolutely** hoặc **truly**: “absolutely brilliant”.'
    ]
  },
  {
    id: 'speaking-part-1-tra-loi-dai-hon',
    category: 'IELTS',
    date: '2026-12-03',
    title: 'IELTS Speaking Part 1: trả lời dài hơn một câu',
    summary: 'Trả lời “Yes, I do.” rồi dừng là bỏ phí cơ hội ghi điểm. Dùng công thức 3 bước để câu trả lời tự nhiên và đủ ý.',
    body: [
      'Ở Part 1, giám khảo hỏi những câu quen thuộc về bản thân. Câu trả lời quá ngắn khiến bạn không có cơ hội thể hiện từ vựng và ngữ pháp. Thử trả lời theo 3 bước:',
      '- **Trả lời thẳng** câu hỏi.',
      '- **Giải thích lý do** vì sao.',
      '- **Thêm một ví dụ** hoặc chi tiết nhỏ.',
      '## Ví dụ',
      'Câu hỏi: Do you like reading?',
      '> Yes, I do, especially novels. Reading helps me relax after a long day at school. For example, I’m reading a mystery novel right now and I usually finish a chapter before bed.',
      '## Đừng quá dài',
      'Part 1 chỉ cần khoảng 2–3 câu cho mỗi câu hỏi. Nói quá dài như Part 2 sẽ làm mất thời gian và nghe thiếu tự nhiên.'
    ]
  }
];

/* ==========================================================
   BÀI BÁO HỌC THUẬT – mỗi bài là một khối { ... }, bài mới đặt lên đầu.
   Ví dụ (bỏ dấu // ở đầu các dòng và điền thông tin thật):
   // {
   //   title: 'Tên bài báo',
   //   authors: 'Đổng Minh Thiện, ...',
   //   venue: 'Tên tạp chí / hội thảo',
   //   year: '2026',
   //   summary: 'Tóm tắt ngắn 2–3 câu về nội dung bài báo.',
   //   link: 'https://... (link đọc bài, PDF hoặc DOI)'
   // },
   ========================================================== */
window.BAIBAO = [
];
