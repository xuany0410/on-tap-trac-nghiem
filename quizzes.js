// DỮ LIỆU ĐỀ ÔN TẬP
// File này được tạo bởi trang "Soạn đề" (soan-de.html). Nên sửa bằng trang Soạn đề rồi tải file mới về thay thế.
window.QUIZZES = [
  {
    "id": "toan3-on-tap-mau",
    "title": "Ôn tập Toán 3 – Phép nhân, phép chia (đề mẫu)",
    "grade": 3,
    "subject": "Toán học",
    "kind": "Ôn tập",
    "author": "Đề mẫu",
    "time": 0,
    "shuffle": false,
    "shuffleOptions": true,
    "created": "2026-12-11",
    "description": "Đề mẫu gồm đủ 3 dạng câu hỏi: trắc nghiệm 4 lựa chọn, đúng/sai và trả lời ngắn.",
    "questions": [
      { "type": "mc", "text": "Kết quả của phép tính 7 × 8 là:", "image": "", "options": ["54", "56", "58", "64"], "answer": 1, "explain": "Bảng nhân 7: 7 × 8 = 56." },
      { "type": "mc", "text": "Một hình vuông có cạnh 5 cm. Chu vi hình vuông đó là:", "image": "", "options": ["20 cm", "25 cm", "10 cm", "15 cm"], "answer": 0, "explain": "Chu vi hình vuông = cạnh × 4 = 5 × 4 = 20 (cm)." },
      { "type": "tf", "text": "Mỗi phép tính sau đúng hay sai?", "image": "", "items": [
          { "text": "36 : 6 = 6", "answer": true },
          { "text": "9 × 4 = 35", "answer": false },
          { "text": "100 − 45 = 55", "answer": true },
          { "text": "8 × 0 = 8", "answer": false }
        ], "explain": "9 × 4 = 36; số nào nhân với 0 cũng bằng 0." },
      { "type": "short", "text": "Số liền sau của 999 là số nào?", "image": "", "answers": ["1000", "1 000"], "explain": "999 + 1 = 1000." }
    ]
  },
  {
    "id": "tin6-hk1-mau",
    "title": "Ôn tập Tin học 6 – Học kì I (đề mẫu)",
    "grade": 6,
    "subject": "Tin học",
    "kind": "Ôn tập",
    "author": "Đề mẫu",
    "time": 15,
    "shuffle": true,
    "shuffleOptions": true,
    "created": "2026-12-11",
    "description": "Thông tin và dữ liệu, máy tính, mạng máy tính và Internet. Có giới hạn thời gian 15 phút.",
    "questions": [
      { "type": "mc", "text": "Thiết bị nào sau đây là thiết bị vào (nhập dữ liệu)?", "image": "", "options": ["Bàn phím", "Màn hình", "Loa", "Máy in"], "answer": 0, "explain": "Bàn phím dùng để nhập dữ liệu vào máy tính; màn hình, loa, máy in là thiết bị ra." },
      { "type": "mc", "text": "1 byte bằng bao nhiêu bit?", "image": "", "options": ["8 bit", "10 bit", "16 bit", "1024 bit"], "answer": 0, "explain": "1 byte = 8 bit." },
      { "type": "mc", "text": "Đơn vị đo dung lượng nào lớn nhất trong các đơn vị sau?", "image": "", "options": ["KB", "MB", "GB", "TB"], "answer": 3, "explain": "KB < MB < GB < TB." },
      { "type": "tf", "text": "Về mạng máy tính và Internet, các phát biểu sau đúng hay sai?", "image": "", "items": [
          { "text": "Internet là mạng kết nối các máy tính và mạng máy tính trên khắp thế giới.", "answer": true },
          { "text": "Muốn xem trang web, ta cần dùng trình duyệt web.", "answer": true },
          { "text": "Mọi thông tin trên Internet đều chính xác.", "answer": false },
          { "text": "Nên đưa mật khẩu cho bạn thân giữ hộ để khỏi quên.", "answer": false }
        ], "explain": "Thông tin trên Internet có thể sai, cần kiểm chứng. Không chia sẻ mật khẩu với bất kỳ ai." },
      { "type": "short", "text": "1 KB bằng bao nhiêu byte?", "image": "", "answers": ["1024"], "explain": "1 KB = 1024 byte." }
    ]
  },
  {
    "id": "toan7-hk1-mau",
    "title": "Ôn tập Toán 7 – Học kì I (đề mẫu có công thức)",
    "grade": 7,
    "subject": "Toán học",
    "kind": "Đề kiểm tra",
    "author": "Đề mẫu",
    "time": 20,
    "shuffle": false,
    "shuffleOptions": true,
    "created": "2026-12-11",
    "description": "Ví dụ cách viết công thức Toán: đặt công thức giữa hai dấu $, ví dụ $\\frac{x}{4}$.",
    "questions": [
      { "type": "mc", "text": "Kết quả của phép tính $2^3 \\cdot 2^2$ là:", "image": "", "options": ["$2^5$", "$2^6$", "$4^5$", "$4^6$"], "answer": 0, "explain": "$a^m \\cdot a^n = a^{m+n}$ nên $2^3 \\cdot 2^2 = 2^5$." },
      { "type": "mc", "text": "Số nào sau đây là số nguyên tố?", "image": "", "options": ["21", "27", "29", "33"], "answer": 2, "explain": "29 chỉ có hai ước là 1 và 29. Các số còn lại đều chia hết cho 3." },
      { "type": "mc", "text": "Tìm $x$, biết $\\dfrac{x}{4} = \\dfrac{3}{2}$.", "image": "", "options": ["$x = 6$", "$x = 8$", "$x = 3$", "$x = 12$"], "answer": 0, "explain": "$x = \\dfrac{3 \\cdot 4}{2} = 6$." },
      { "type": "tf", "text": "Cho tam giác $ABC$ có $\\hat{A} = 60^\\circ$, $\\hat{B} = 70^\\circ$.", "image": "", "items": [
          { "text": "$\\hat{C} = 50^\\circ$", "answer": true },
          { "text": "Tam giác $ABC$ là tam giác nhọn.", "answer": true },
          { "text": "$AB$ là cạnh lớn nhất của tam giác.", "answer": false },
          { "text": "Tam giác $ABC$ là tam giác cân.", "answer": false }
        ], "explain": "$\\hat{C} = 180^\\circ - 60^\\circ - 70^\\circ = 50^\\circ$. Ba góc đều nhọn. Góc lớn nhất là $\\hat{B}$ nên cạnh lớn nhất là $AC$. Ba góc khác nhau nên tam giác không cân." },
      { "type": "short", "text": "Tính giá trị của biểu thức $3x - 5$ tại $x = 4$.", "image": "", "answers": ["7"], "explain": "$3 \\cdot 4 - 5 = 7$." },
      { "type": "short", "text": "Làm tròn số $3,14159$ đến chữ số thập phân thứ hai.", "image": "", "answers": ["3,14"], "explain": "Chữ số thập phân thứ ba là 1 < 5 nên giữ nguyên: $3,14$." }
    ]
  }
];
