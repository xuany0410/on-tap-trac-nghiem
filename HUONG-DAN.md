# Hướng dẫn sử dụng trang Ôn Tập Trắc Nghiệm

Trang web gồm 3 phần:

| Trang | Dùng để |
|---|---|
| `index.html` | Kho đề: học sinh lọc theo cấp học, lớp, môn, loại đề và tìm kiếm |
| `play.html` | Làm bài: nhập Trường / Họ tên / Lớp → làm bài → chấm điểm, xem lời giải, sao chép / tải phiếu kết quả |
| `soan-de.html` | Soạn đề (dành cho bạn): thêm, sửa đề rồi xuất ra file dữ liệu |

Tất cả là web tĩnh (HTML + JavaScript), **không cần máy chủ, không cần cơ sở dữ liệu**, đưa lên mạng miễn phí được.

---

## 1. Soạn đề

1. Mở `soan-de.html`, bấm **＋ Tạo đề mới**, điền tên đề, lớp, môn, thời gian.
2. Thêm câu hỏi bằng các nút **＋ Câu 4 lựa chọn / Đúng-Sai / Trả lời ngắn**, hoặc bấm **📋 Nhập nhanh từ văn bản** để dán nhiều câu từ Word cùng lúc.
3. Công thức Toán: viết giữa hai dấu `$`, ví dụ `$\frac{3}{4}$`, `$x^2$`, `$\sqrt{2}$`, `$60^\circ$`.
4. Bảng số liệu: mỗi dòng của bảng bắt đầu bằng dấu `|`, các ô ngăn bằng `|`, dòng đầu là tiêu đề. Ví dụ:
   `| Năm | 2020 | 2025 |` rồi xuống dòng `| Sản lượng | 10 | 12 |`.
5. Ảnh: dán link ảnh, hoặc bấm **🖼 Tải ảnh lên** (ảnh tự thu nhỏ và lưu luôn trong đề).
6. Bấm **👁 Xem thử** để làm thử đề như học sinh.
7. Soạn xong, bấm **⬇ Tải file quizzes.js**, rồi chép file vừa tải đè lên `quizzes.js`.

> Bản nháp được tự lưu trên trình duyệt đang dùng. Nếu đổi máy hoặc xóa dữ liệu trình duyệt thì bản nháp mất,
> vì vậy hãy luôn **tải file quizzes.js** về sau mỗi lần soạn. Muốn soạn tiếp ở máy khác: bấm **⬆ Mở file quizzes.js**.

## 2. Đưa trang lên mạng miễn phí (GitHub Pages)

1. Tạo tài khoản miễn phí tại github.com.
2. Bấm **New repository**, đặt tên (ví dụ `on-tap`), chọn **Public**, bấm **Create repository**.
3. Bấm **uploading an existing file**, kéo (hoặc chọn) **tất cả các file** trong thư mục `on-tap-trac-nghiem` vào, bấm **Commit changes**.
4. Vào **Settings → Pages**, phần *Branch* chọn `main` và `/ (root)`, bấm **Save**.
5. Sau 1–2 phút, trang có địa chỉ dạng `https://<tên-tài-khoản>.github.io/on-tap/`.

Mỗi lần có đề mới: vào kho chứa trên GitHub → **Add file → Upload files** → tải file `quizzes.js` mới lên (đè file cũ) → **Commit changes**.

Cách khác: kéo thả cả thư mục vào app.netlify.com/drop (cũng miễn phí).

## 3. Học sinh gửi kết quả cho giáo viên

Sau khi nộp bài, học sinh có 3 cách gửi kết quả:

- **📋 Sao chép kết quả**: chép phiếu kết quả (họ tên, lớp, điểm, đúng/sai từng câu) rồi dán vào Zalo, Messenger hoặc email gửi giáo viên.
- **⬇ Tải phiếu kết quả**: tải về một file `.txt`, ví dụ `KetQua_Nguyen-Minh-An_6A1_tin6-hk1-mau.txt`.
- **🖨 In kết quả**: in ra giấy hoặc lưu thành PDF (chọn “Lưu dưới dạng PDF” trong hộp thoại in).

## 4. Cách chấm điểm

- Điểm quy về **thang 10**, mỗi câu có giá trị như nhau.
- Câu 4 lựa chọn và trả lời ngắn: đúng được trọn điểm câu đó.
- Câu đúng/sai có 4 ý: chấm theo cách của Bộ GD&ĐT – đúng 1 ý được 0,1; 2 ý 0,25; 3 ý 0,5; cả 4 ý mới được trọn điểm câu.
- Trả lời ngắn không phân biệt chữ hoa/thường; `3.14` và `3,14` coi như nhau. Có thể khai báo nhiều đáp án, ngăn bằng `|`.

## 5. Lưu ý

- Vì là web tĩnh, đáp án nằm trong file `quizzes.js`; học sinh rành máy tính có thể mở file để xem.
  Với đề **ôn tập** thì không sao; với bài **kiểm tra lấy điểm** nên dùng thêm biện pháp khác.
- Trang `soan-de.html` ai cũng mở được, nhưng nó chỉ tạo file trên máy người dùng, **không thể sửa trang web của bạn**.
- Công thức Toán và phông chữ tải từ Internet, nên máy học sinh cần có mạng.
- Muốn đổi tên trang: sửa `siteName` trong `config.js`.
