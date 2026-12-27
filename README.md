# 🏗️ kho-bim-lab — Phòng Thí Nghiệm BIM Kho Tự Thích Ứng & Công Trình Sư 4D

> **⚠️ CẢNH BÁO DỮ LIỆU MẪU (`MÔ PHỎNG – CHỜ DUYỆT`):**
> Toàn bộ dữ liệu, số cân nặng, thể tích, định lượng kết cấu và mã `MAU-*` / `QT-*` trong repository này đều là **dữ liệu mẫu / mô phỏng 100%**. Dự án chạy song song để thẩm định kiến trúc kho/nhà máy tương lai, tách biệt hoàn toàn khỏi kho vận hành thật `loitran-kho/kho`, và **không chứa** tên người thật, giá cả, hay PO/DO. Khi thi công thực tế vẫn bắt buộc có kỹ sư kết cấu & PCCC thẩm định.

---

## 📦 Cấu trúc thư mục
- `index.html` — Cửa ngõ Lab: giới thiệu `4` cỗ máy AI, ràng buộc an toàn và lối vào cả `2` phòng thí nghiệm (`kien_truc_su_4d.html` & `bim_kho_lab.html`).
- `kien_truc_su_4d.html` — **Phòng Công Trình Sư AI & Diễn Họa 4D (MỚI):**
  - Thiết kế Kho / Nhà máy từ đất trống (`Dài × Rộng × Cao`, `tầng`, `lối đi`, `chịu tải sàn kg/m²`, `số cửa Dock`).
  - Lưới Trục, Cột & Dầm Thép, Kệ Tham Số, Cửa Dock, Hệ MEP (`PCCC Sprinkler · Ống Gió HVAC · Đèn`) & Diễn Họa Thi Công `4` Giai Đoạn (`4D`).
  - Đổ dữ liệu CSV thực/mẫu trực tiếp → AI chẩn đoán thiếu chỗ/quá tải/kẹt xe nâng → **tự nâng cấp kết cấu kho** & **tự viết lại Quy trình (SOP) tương thích** + xuất JSON Blueprint.
- `bim_kho_lab.html` — **Sa bàn Kho 12 Dãy v1:** Tối ưu `288` ô mẫu `F1–F12` (`PA1/PA2/PA3`), đổ `3` kịch bản dữ liệu và sinh lệnh Vá (`DỜI Ô / TÁCH TẢI`).
- `data_mock/` (`bim_mock_data.js`, `bim_mock_data.json`) — Nguồn cấu hình JS/JSON mẫu chạy offline.
- `TEST_NHANH.md` — Hướng dẫn kiểm thử nhanh `30` giây cho cả 2 phòng.

---

## 🚀 Cách mở sử dụng
- **Mở trên GitHub Pages:** https://loitran-kho.github.io/kho-bim-lab/
- **Mở trực tiếp trên máy (Offline):** Mở `index.html`, `kien_truc_su_4d.html`, hoặc `bim_kho_lab.html` bằng Chrome/Safari (`0` CDN ngoài).
