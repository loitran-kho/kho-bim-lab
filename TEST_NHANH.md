# 🧪 TEST NHANH · kho-bim-lab (v4: Thêm Động Cơ Tái Thiết 15-Puzzle + Soi Ô 3D)

> **Lưu ý:** Toàn bộ số liệu trong Lab đều là **DỮ LIỆU MẪU** gắn nhãn **`MÔ PHỎNG – CHỜ DUYỆT`**, không chạm vào dữ liệu thật ở `loitran-kho/kho`.

## 1. Cách mở các trang live
- **Trang chủ Lab:** https://loitran-kho.github.io/kho-bim-lab/
- **Phòng Công Trình Sư 4D:** https://loitran-kho.github.io/kho-bim-lab/kien_truc_su_4d.html
- **Động Cơ 15-Puzzle (Buffer Chuyển Tiếp):** https://loitran-kho.github.io/kho-bim-lab/tai_sap_xep_15_puzzle.html
- **Sa bàn 12 dãy F1–F12:** https://loitran-kho.github.io/kho-bim-lab/bim_kho_lab.html
- **Trạm Thẩm Định & Copy gửi AI:** https://loitran-kho.github.io/kho-bim-lab/tham_dinh_lab.html

## 2. Ba bước thử Động Cơ Tái Thiết `15-Puzzle` (`tai_sap_xep_15_puzzle.html`)
1. Bấm nút **`🔒 Kịch bản Đổi Chéo (Kẹt 100%)`** ở trên bàn cờ để xem thế kho bị khóa chéo (hàng nóng bị đẩy xuống `F9/F10`, hóa chất nằm ngược ở `F1/F2`).
2. Bấm **`🧩 AI Lập Chuỗi Nước Đi`** → bấm **`🎬 Tự Chạy Từng Bước`** (hoặc bấm tay **`▶ Tiến 1 bước`**).
3. Quan sát AI tự đẩy món chắn đường vào **`🛟 Ô Đệm Chuyển Tiếp (BUF-01 / BUF-02)`**, dời món sai về đúng chỗ rồi trả từ Ô Đệm về kệ cho tới khi báo **`Lỗi Vị Trí / Tải = 0`** và xuất được file **`📥 Tải CSV Lệnh`**.

## 3. Kết quả mong đợi
- Cả `5` trang HTML chạy sạch `0` lỗi Console trên Desktop `1440px` lẫn iPhone `390px`, không có bước trung gian nào dồn `2` mã vào chung `1` ô, luôn giữ nhãn **`⚠️ MÔ PHỎNG – CHỜ DUYỆT`**.
