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
  },
  {
    "id": "dia-li-8-cuoi-hk1-2026-2027",
    "title": "Đề cương ôn tập Địa lí 8 – Cuối học kì I (2026 – 2027)",
    "grade": 8,
    "subject": "Lịch sử & Địa lý",
    "kind": "Ôn tập",
    "author": "",
    "time": 0,
    "shuffle": false,
    "shuffleOptions": true,
    "created": "2026-12-11",
    "description": "Phân môn Địa lí: địa hình và khoáng sản Việt Nam. Gồm 16 câu trắc nghiệm nhiều phương án, 2 câu đúng/sai và 4 câu trả lời ngắn theo bảng số liệu.",
    "questions": [
      { "type": "mc", "text": "Ý nào sau đây không phải là đặc điểm chung của địa hình Việt Nam?", "image": "", "options": ["Địa hình đồi núi chiếm ưu thế.", "Có tính chất phân bậc rõ rệt.", "Hướng nghiêng Tây Bắc - Đông Nam.", "Ít chịu tác động con người."], "answer": 3, "explain": "" },
      { "type": "mc", "text": "Đặc điểm nào phản ánh đúng tính chất chung của địa hình Việt Nam?", "image": "", "options": ["Địa hình chủ yếu là đồng bằng thấp và bằng phẳng.", "Địa hình đồi núi chiếm phần lớn diện tích lãnh thổ.", "Địa hình cao nguyên chiếm ưu thế trên toàn lãnh thổ.", "Địa hình núi cao phân bố đều khắp các miền."], "answer": 1, "explain": "" },
      { "type": "mc", "text": "Nguyên nhân chủ yếu làm cho địa hình nước ta có tính chất phân bậc rõ rệt là do", "image": "", "options": ["tác động của vận động Tân kiến tạo.", "quá trình xâm thực ở vùng đồi núi.", "hoạt động bồi tụ ở các đồng bằng.", "ảnh hưởng của khí hậu nhiệt đới ẩm."], "answer": 0, "explain": "" },
      { "type": "mc", "text": "Nhận xét nào sau đây không đúng về địa hình đồng bằng nước ta?", "image": "", "options": ["Đồng bằng châu thổ có diện tích rộng ở hai đầu đất nước.", "Đồng bằng ven biển miền Trung thường hẹp ngang và bị chia cắt.", "Đồng bằng Nam Bộ có mạng lưới sông ngòi, kênh rạch dày đặc.", "Đồng bằng Bắc Bộ chủ yếu hình thành do phù sa biển bồi tụ."], "answer": 3, "explain": "" },
      { "type": "mc", "text": "Vì sao đồng bằng ven biển miền Trung thường nhỏ hẹp và bị chia cắt?", "image": "", "options": ["Các nhánh núi ăn lan ra sát biển, đồng bằng ít được mở rộng.", "Phù sa hệ thống sông lớn bồi đắp liên tục và đồng đều.", "Địa hình khu vực chủ yếu là cao nguyên badan rộng lớn.", "Hoạt động núi lửa cổ làm xuất hiện nhiều bồn địa sâu."], "answer": 0, "explain": "" },
      { "type": "mc", "text": "Địa hình đồi núi bị chia cắt mạnh có tác động kinh tế nào rõ nhất?", "image": "", "options": ["Tạo thuận lợi đồng đều cho giao thông đường bộ.", "Làm tăng chi phí xây dựng và bảo dưỡng hạ tầng.", "Giúp mở rộng diện tích đất bằng trên các sườn dốc.", "Hạn chế hoàn toàn khả năng phát triển thủy điện."], "answer": 1, "explain": "" },
      { "type": "mc", "text": "Nhận xét nào sau đây đúng về đặc điểm của đồng bằng sông Hồng?", "image": "", "options": ["Có hệ thống đê điều ngăn lũ.", "Diện tích lớn nhất cả nước.", "Không có các ô trũng ngập nước.", "Địa hình bằng phẳng tuyệt đối."], "answer": 0, "explain": "" },
      { "type": "mc", "text": "Tài nguyên khoáng sản nước ta có sự phân hóa đa dạng chủ yếu là do", "image": "", "options": ["tác động mạnh mẽ của quá trình ngoại lực.", "vị trí nằm hoàn toàn trong vùng nội chí tuyến.", "lịch sử phát triển địa chất lâu dài.", "mạng lưới sông ngòi dày đặc nhiều phù sa."], "answer": 2, "explain": "" },
      { "type": "mc", "text": "Nhận xét nào đúng về đặc điểm trữ lượng khoáng sản Việt Nam?", "image": "", "options": ["Mọi mỏ đều có trữ lượng lớn nhất thế giới.", "Đa số mỏ có trữ lượng vừa và nhỏ, rải rác.", "Khoáng sản chỉ tập trung ở duy nhất một tỉnh.", "Nguồn khoáng sản tái tạo nhanh sau mỗi năm."], "answer": 1, "explain": "" },
      { "type": "mc", "text": "Vì sao nhiều mỏ khoáng sản nước ta có quy mô vừa và nhỏ?", "image": "", "options": ["Khí hậu nhiệt đới rửa trôi mọi tầng quặng.", "Lịch sử địa chất phức tạp, phân hóa nhiều.", "Bờ biển uốn lượn làm chia cắt mỏ quặng.", "Khai thác thủ công làm cạn kiệt các mỏ lớn."], "answer": 1, "explain": "" },
      { "type": "mc", "text": "Địa hình vùng núi nước ta bị xâm thực, xói mòn mạnh mẽ chủ yếu là do", "image": "", "options": ["mưa lớn theo mùa trên nền dốc.", "quá trình bồi tụ phù sa sông ngòi.", "hoạt động động đất diễn ra liên tục.", "thảm thực vật rừng nguyên sinh dày đặc."], "answer": 0, "explain": "" },
      { "type": "mc", "text": "Nhận xét nào sau đây đúng về đặc điểm địa hình bờ biển nước ta?", "image": "", "options": ["Bờ biển mài mòn tập trung ở đồng bằng.", "Toàn bộ bờ biển đều là vách đá.", "Không có các vịnh biển sâu kín gió.", "Bờ biển bồi tụ phổ biến ở châu thổ."], "answer": 3, "explain": "" },
      { "type": "mc", "text": "Nhận định nào sau đây không đúng về sự phân bố khoáng sản Việt Nam?", "image": "", "options": ["Than đá tập trung chủ yếu ở Quảng Ninh.", "A-pa-tít tập trung chủ yếu ở Lào Cai.", "Dầu khí tập trung chủ yếu ở thềm lục địa phía Nam.", "Bô-xít tập trung chủ yếu ở đồng bằng sông Hồng."], "answer": 3, "explain": "" },
      { "type": "mc", "text": "Nhận xét nào giải thích phù hợp nhất sự đa dạng khoáng sản nước ta?", "image": "", "options": ["Do lãnh thổ nằm trong vùng khí hậu nhiệt đới gió mùa.", "Do lịch sử địa chất lâu dài và cấu trúc địa chất phức tạp.", "Do mạng lưới sông ngòi dày đặc trên phạm vi cả nước.", "Do hoạt động sản xuất hiện đại làm hình thành các mỏ mới."], "answer": 1, "explain": "" },
      { "type": "mc", "text": "Địa hình phân hóa theo độ cao có thể tạo ra hệ quả tự nhiên nào?", "image": "", "options": ["Làm thay đổi nhiệt độ và cảnh quan theo đai cao.", "Làm lượng mưa ở mọi sườn núi luôn bằng nhau.", "Xóa bỏ khác biệt khí hậu giữa núi và đồng bằng.", "Khiến mọi loại đất phân bố đồng đều theo độ cao."], "answer": 0, "explain": "" },
      { "type": "mc", "text": "Vì sao mỏ khoáng sản nội sinh ở nước ta thường gắn với vùng có cấu trúc địa chất phức tạp?", "image": "", "options": ["Do kiến tạo, magma và biến đổi địa chất tạo quặng.", "Do phù sa sông bồi tụ liên tục trên bề mặt thấp.", "Do sóng biển vận chuyển vật liệu sâu vào đất liền.", "Do canh tác làm thay đổi thành phần đá gốc."], "answer": 0, "explain": "" },
      { "type": "tf", "text": "Đọc các đoạn tư liệu sau và chọn Đúng hoặc Sai cho các nhận định bên dưới:\nTư liệu 1: “Ở nhiều khu vực miền núi phía Bắc, sườn dốc và địa hình bị chia cắt làm gia tăng nguy cơ lũ quét, sạt lở khi mưa lớn. Vì vậy, việc theo dõi cảnh báo và tổ chức dân cư, sản xuất phù hợp với điều kiện địa hình có ý nghĩa quan trọng.”\n(Nguồn tư liệu: Cổng Thông tin điện tử Chính phủ)\nTư liệu 2: “Định hướng quản lí khoáng sản nhấn mạnh việc khai thác, chế biến và sử dụng tiết kiệm, hiệu quả; đồng thời hạn chế, tiến tới chấm dứt khai thác các mỏ có trữ lượng thấp, phân tán, nhỏ lẻ. Hoạt động khoáng sản cần gắn với bảo vệ môi trường và yêu cầu phát triển bền vững.”\n(Nguồn tư liệu: Cổng Thông tin điện tử Chính phủ)", "image": "", "items": [
          { "text": "Địa hình dốc có thể làm tăng nguy cơ sạt lở khi mưa lớn.", "answer": true },
          { "text": "Địa hình miền núi bị chia cắt không liên quan đến nguy cơ lũ quét.", "answer": false },
          { "text": "Khai thác khoáng sản cần gắn với sử dụng tiết kiệm và hiệu quả.", "answer": true },
          { "text": "Mọi mỏ nhỏ, phân tán đều cần được khai thác tối đa.", "answer": false }
        ], "explain": "" },
      { "type": "tf", "text": "Đọc các đoạn tư liệu sau và chọn Đúng hoặc Sai cho các nhận định bên dưới:\nTư liệu 1: “Vùng núi Đông Bắc nằm ở tả ngạn sông Hồng, nổi bật với địa hình đồi núi thấp chiếm ưu thế và các dãy núi có hình cánh cung mở rộng về phía Bắc và Đông. Ngược lại, vùng núi Tây Bắc nằm giữa sông Hồng và sông Cả lại có địa hình cao nhất nước ta với các dãy núi đồ sộ chạy theo hướng Tây Bắc - Đông Nam, xen giữa là các cao nguyên đá vôi hiểm trở. Sự phân hóa địa hình tạo ra sự đối lập về mùa mưa giữa hai sườn của dãy Trường Sơn, từ đó dẫn đến sự khác biệt về cảnh quan thiên nhiên.”\n(Nguồn: Viện Địa lí - Viện Hàn lâm Khoa học và Công nghệ Việt Nam)\nTư liệu 2: “Về khoáng sản, nước ta có khoảng 5.000 điểm quặng của hơn 60 loại khoáng sản khác nhau; trong đó than đá tập trung chủ yếu ở bể than Đông Bắc, còn bô-xít phân bố tập trung thành các mỏ lớn ở vùng Tây Nguyên.”\n(Nguồn: Bộ Tài nguyên và Môi trường)", "image": "", "items": [
          { "text": "Địa hình vùng núi Đông Bắc chủ yếu là núi cao đồ sộ với hướng Tây Bắc - Đông Nam là chủ đạo.", "answer": false },
          { "text": "Vùng núi Tây Bắc có địa hình cao nhất cả nước với nhiều dãy núi lớn và cao nguyên đá vôi.", "answer": true },
          { "text": "Dãy núi Trường Sơn như một bức chắn địa hình làm phân hóa cảnh quan giữa sườn Đông và sườn Tây.", "answer": true },
          { "text": "Than đá và quặng bô-xít của nước ta phân bố rải rác và đồng đều ở tất cả các vùng trên cả nước.", "answer": false }
        ], "explain": "" },
      { "type": "short", "text": "Dựa vào bảng số liệu sau:\nBẢNG SỐ LIỆU VỀ TRỮ LƯỢNG ĐÃ THĂM DÒ VÀ SẢN LƯỢNG KHAI THÁC NĂM 2025 CỦA MỘT SỐ KHOÁNG SẢN Ở VIỆT NAM (Đơn vị: triệu tấn)\n| Loại khoáng sản | Than đá | Quặng Bô-xít | Quặng A-pa-tít | Quặng Sắt | Dầu mỏ | Titan |\n| Trữ lượng đã thăm dò | 7 000 | 5 400 | 2 000 | 1 200 | 600 | 663 |\n| Sản lượng khai thác | 45,8 | 4,2 | 5,5 | 4,8 | 10,5 | 1,2 |\n(Nguồn: Cục Thống kê)\nTổng sản lượng khai thác năm 2025 của 6 loại khoáng sản trong bảng trên là bao nhiêu triệu tấn?", "image": "", "answers": ["72", "72,0"], "explain": "45,8 + 4,2 + 5,5 + 4,8 + 10,5 + 1,2 = 72 (triệu tấn)." },
      { "type": "short", "text": "Dựa vào bảng số liệu sau:\nBẢNG SỐ LIỆU VỀ TRỮ LƯỢNG ĐÃ THĂM DÒ VÀ SẢN LƯỢNG KHAI THÁC NĂM 2025 CỦA MỘT SỐ KHOÁNG SẢN Ở VIỆT NAM (Đơn vị: triệu tấn)\n| Loại khoáng sản | Than đá | Quặng Bô-xít | Quặng A-pa-tít | Quặng Sắt | Dầu mỏ | Titan |\n| Trữ lượng đã thăm dò | 7 000 | 5 400 | 2 000 | 1 200 | 600 | 663 |\n| Sản lượng khai thác | 45,8 | 4,2 | 5,5 | 4,8 | 10,5 | 1,2 |\n(Nguồn: Cục Thống kê)\nTrữ lượng đã thăm dò của than đá lớn hơn tổng trữ lượng đã thăm dò của quặng Sắt và Titan bao nhiêu triệu tấn?", "image": "", "answers": ["5137"], "explain": "7 000 − (1 200 + 663) = 7 000 − 1 863 = 5 137 (triệu tấn)." },
      { "type": "short", "text": "Dựa vào bảng số liệu sau:\nBẢNG SỐ LIỆU VỀ TRỮ LƯỢNG ĐÃ THĂM DÒ VÀ SẢN LƯỢNG KHAI THÁC NĂM 2025 CỦA MỘT SỐ KHOÁNG SẢN Ở VIỆT NAM (Đơn vị: triệu tấn)\n| Loại khoáng sản | Than đá | Quặng Bô-xít | Quặng A-pa-tít | Quặng Sắt | Dầu mỏ | Titan |\n| Trữ lượng đã thăm dò | 7 000 | 5 400 | 2 000 | 1 200 | 600 | 663 |\n| Sản lượng khai thác | 45,8 | 4,2 | 5,5 | 4,8 | 10,5 | 1,2 |\n(Nguồn: Cục Thống kê)\nSản lượng khai thác năm 2025 của Than đá gấp bao nhiêu lần tổng sản lượng khai thác của Quặng Bô-xít và Quặng A-pa-tít? (làm tròn đến 1 chữ số thập phân)", "image": "", "answers": ["4,7"], "explain": "45,8 : (4,2 + 5,5) = 45,8 : 9,7 ≈ 4,7 (lần)." },
      { "type": "short", "text": "Dựa vào bảng số liệu sau:\nBẢNG SỐ LIỆU VỀ TRỮ LƯỢNG ĐÃ THĂM DÒ VÀ SẢN LƯỢNG KHAI THÁC NĂM 2025 CỦA MỘT SỐ KHOÁNG SẢN Ở VIỆT NAM (Đơn vị: triệu tấn)\n| Loại khoáng sản | Than đá | Quặng Bô-xít | Quặng A-pa-tít | Quặng Sắt | Dầu mỏ | Titan |\n| Trữ lượng đã thăm dò | 7 000 | 5 400 | 2 000 | 1 200 | 600 | 663 |\n| Sản lượng khai thác | 45,8 | 4,2 | 5,5 | 4,8 | 10,5 | 1,2 |\n(Nguồn: Cục Thống kê)\nVới mức sản lượng khai thác như bảng trên, trữ lượng đã thăm dò của quặng A-pa-tít có thể khai thác trong tối đa bao nhiêu năm? (làm tròn đến chữ số nguyên)", "image": "", "answers": ["364"], "explain": "2 000 : 5,5 ≈ 363,6 → làm tròn 364 (năm)." }
    ]
  }
];
