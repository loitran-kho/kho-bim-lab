# 🏗️ kho-bim-lab — Chuỗi 6 Phòng Thí Nghiệm Khép Kín: Cầu Thiết Bị · 4D · Điều Hành · 15-Puzzle (v6)

> **⚠️ CẢNH BÁO DỮ LIỆU MẪU (`MÔ PHỎNG – CHỜ DUYỆT`):**
> Toàn bộ dữ liệu, số cân nặng, thể tích, định lượng kết cấu và mã `MAU-*` / `QT-*` trong repository này đều là **dữ liệu mẫu / mô phỏng 100%**. Dự án chạy song song để thẩm định kiến trúc kho/nhà máy tương lai, tách biệt hoàn toàn khỏi kho vận hành thật `loitran-kho/kho`, và **không chứa** tên người thật, giá cả, hay PO/DO. Khi thi công thực tế vẫn bắt buộc có kỹ sư kết cấu & PCCC thẩm định.

---

## 📦 Cấu trúc thư mục (`7` trang web thực hành offline — Chuỗi 6 Trạm Khép Kín)
- `index.html` — Cổng điều hướng **Chuỗi 6 Trạm Khép Kín**: chọn đi thẳng vào bất kỳ trạm nào từ Cầu Thiết Bị đến Kiểm Toán & Đối Chiếu AI.
- `cau_thiet_bi_vat_tu.html` — **Trạm 1 · Cầu Thiết Bị Nhà Máy ➔ Sinh BOM Kho (`MỚI v6`):**
  - Nhập số cụm máy (`Đóng gói`, `Băng tải`, `Trạm hàn`, `PLC`, `Hóa chất`), chọn `1 / 2 / 3 ca` hoặc `Nhà Máy Vừa / Nhà Máy Lớn`.
  - Đồ hình Quả Cầu Pha Lê nối 2 thiên hà **Thiết Bị ➔ Vật Tư**, tự tính tổng lô **BOM** + mức **MIN**.
  - Bấm **`🚀 Gửi BOM Này Sang Phòng Công Trình Sư 4D & Tự Xây Kho Tương Thích →`** để bắn dữ liệu trực tiếp qua `localStorage` sang `kien_truc_su_4d.html?from=bom&autofix=1` và tự mở rộng kho không xung đột.
- `kien_truc_su_4d.html` — **Trạm 2 · Phòng Công Trình Sư AI & 4D:** Thiết kế Kho / Nhà máy từ đất trống (`Dài × Rộng × Cao`, `tầng`, `lối đi`, `chịu tải sàn`), tự động nhận BOM từ Cầu Thiết Bị (`?from=bom&autofix=1`), tuyến lấy hàng `O -> Kệ nóng`, chạm soi từng ô `3D`, **`🎬 Ngắm Tự Động 6 bước`**, nạp `.CSV` offline & tự sửa kết cấu kho.
- `trung_tam_dieu_hanh_live.html` — **Trạm 3 · Trung Tâm Điều Hành 1 Ngày Khép Kín:** Chạy `4` mốc trong ngày (`08:00 Niêm phong → 10:30 Nhập Buffer + Xuất Delta → 14:00 Báo động MIN → 17:00 Chốt sổ`), bản đồ SVG **Tuyến lấy hàng ngắn nhất (`m`)**, công thức **Chốt Sổ Động**, máy dịch thước kẹp **`mm ↔ M5 / 1/8" R10 / 1/4" R13`** và xuất **CSV dự trù**.
- `tai_sap_xep_15_puzzle.html` — **Trạm 4 · Động Cơ Tái Thiết `15-Puzzle`:** Dùng **Ô Đệm (`BUF-01`, `BUF-02`)** giải kẹt đổi chéo `0` va chạm và tải `lenh_chuyen_ke_15_puzzle.csv`.
- `bim_kho_lab.html` — **Trạm 5 · Sa bàn Kho `12` Dãy F1–F12:** Tối ưu `288` ô mẫu `F1–F12` (`PA1/PA2/PA3`), đổ `3` kịch bản dữ liệu và sinh lệnh Vá.
- `tham_dinh_lab.html` — **Trạm 6 · Trạm Thẩm Định & Đối Chiếu AI:** Phiếu chấm `6` tiêu chí, bảng so sánh **Bản Anti ↔ Bản Claude** và Copy Báo Cáo gửi AI.
- `data_mock/` (`bim_mock_data.js`, `bim_mock_data.json`) — Nguồn cấu hình mẫu chạy offline.
- `TEST_NHANH.md` — Hướng dẫn kiểm thử nhanh `30` giây.

---

## 🚀 Cách mở sử dụng
- **Mở trên GitHub Pages:** https://loitran-kho.github.io/kho-bim-lab/
- **Mở trực tiếp trên máy (Offline):** Mở bất kỳ file `.html` nào trong repo bằng Chrome/Safari (`0` CDN ngoài).
