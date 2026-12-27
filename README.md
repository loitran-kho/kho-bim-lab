# 🏗️ kho-bim-lab — Bộ 5 Phòng Thí Nghiệm BIM Kho, 4D, 15-Puzzle & Điều Hành Khép Kín (v5)

> **⚠️ CẢNH BÁO DỮ LIỆU MẪU (`MÔ PHỎNG – CHỜ DUYỆT`):**
> Toàn bộ dữ liệu, số cân nặng, thể tích, định lượng kết cấu và mã `MAU-*` / `QT-*` trong repository này đều là **dữ liệu mẫu / mô phỏng 100%**. Dự án chạy song song để thẩm định kiến trúc kho/nhà máy tương lai, tách biệt hoàn toàn khỏi kho vận hành thật `loitran-kho/kho`, và **không chứa** tên người thật, giá cả, hay PO/DO. Khi thi công thực tế vẫn bắt buộc có kỹ sư kết cấu & PCCC thẩm định.

---

## 📦 Cấu trúc thư mục (`6` trang web thực hành offline)
- `index.html` — Cổng điều hướng toàn Lab: giới thiệu `4` cỗ máy AI, ràng buộc an toàn và lối vào tất cả các phòng.
- `kien_truc_su_4d.html` — **Phòng Công Trình Sư AI & 4D:** Thiết kế Kho / Nhà máy từ đất trống (`Dài × Rộng × Cao`, `tầng`, `lối đi`, `chịu tải sàn`), tuyến đường lấy hàng thông minh `O -> Kệ nóng`, chạm soi từng ô `3D`, **`🎬 Ngắm Tự Động 6 bước`**, nạp file `.CSV` từ máy (`100%` offline, tự lọc cột Giá/PO/Người) & tự sửa kết cấu kho.
- `trung_tam_dieu_hanh_live.html` — **Trung Tâm Điều Hành 1 Ngày Khép Kín (`MỚI v5`):**
  - Chạy mô phỏng `4` mốc trong ngày (`08:00 Niêm phong → 10:30 Nhập Buffer + Xuất Delta → 14:00 Báo động MIN → 17:00 Chốt sổ`) hoặc bấm **`🎬 Chạy 1 Ngày Tự Động`**.
  - Bản đồ SVG tính **Tuyến lấy hàng ngắn nhất (`m`)**, công thức **Chốt Sổ Động (`Chốt + Buffer Nhập − Delta Xuất`)**, máy dịch nhanh thước kẹp **`mm ↔ M5 / 1/8" R10 / 1/4" R13`** và xuất **Phiếu Dự Trù Mua Hàng CSV**.
- `tai_sap_xep_15_puzzle.html` — **Động Cơ Tái Thiết `15-Puzzle`:** Dùng **Ô Đệm (`BUF-01`, `BUF-02`)** giải kẹt đổi chéo `0` va chạm và tải `lenh_chuyen_ke_15_puzzle.csv`.
- `bim_kho_lab.html` — **Sa bàn Kho `12` Dãy v1:** Tối ưu `288` ô mẫu `F1–F12` (`PA1/PA2/PA3`), đổ `3` kịch bản dữ liệu và sinh lệnh Vá.
- `tham_dinh_lab.html` — **Trạm Thẩm Định & Đối Chiếu AI:** Phiếu chấm `6` tiêu chí, bảng so sánh **Bản Anti ↔ Bản Claude** và Copy Báo Cáo gửi AI.
- `data_mock/` (`bim_mock_data.js`, `bim_mock_data.json`) — Nguồn cấu hình mẫu chạy offline.
- `TEST_NHANH.md` — Hướng dẫn kiểm thử nhanh `30` giây.

---

## 🚀 Cách mở sử dụng
- **Mở trên GitHub Pages:** https://loitran-kho.github.io/kho-bim-lab/
- **Mở trực tiếp trên máy (Offline):** Mở bất kỳ file `.html` nào trong repo bằng Chrome/Safari (`0` CDN ngoài).
