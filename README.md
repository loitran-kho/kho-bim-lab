# 🏗️ kho-bim-lab — Phòng Thí Nghiệm BIM Kho Tự Thích Ứng, 4D & Thẩm Định (v3)

> **⚠️ CẢNH BÁO DỮ LIỆU MẪU (`MÔ PHỎNG – CHỜ DUYỆT`):**
> Toàn bộ dữ liệu, số cân nặng, thể tích, định lượng kết cấu và mã `MAU-*` / `QT-*` trong repository này đều là **dữ liệu mẫu / mô phỏng 100%**. Dự án chạy song song để thẩm định kiến trúc kho/nhà máy tương lai, tách biệt hoàn toàn khỏi kho vận hành thật `loitran-kho/kho`, và **không chứa** tên người thật, giá cả, hay PO/DO. Khi thi công thực tế vẫn bắt buộc có kỹ sư kết cấu & PCCC thẩm định.

---

## 📦 Cấu trúc thư mục
- `index.html` — Cửa ngõ Lab: giới thiệu `4` cỗ máy AI, ràng buộc an toàn và lối vào `3` trang thực hành.
- `kien_truc_su_4d.html` — **Phòng Công Trình Sư AI & Diễn Họa 4D:**
  - Thiết kế Kho / Nhà máy từ đất trống (`Dài × Rộng × Cao`, `tầng`, `lối đi`, `chịu tải sàn kg/m²`, `số cửa Dock`).
  - Nút **`🎬 Ngắm Tự Động`** (`Auto-Pilot Tour`): trình diễn tự động `6` bước từ dựng móng → MEP → đổ CSV Quá tải → AI tự mở rộng xưởng & sinh SOP.
  - **Nạp file `.CSV` từ máy (`client-side` `100%`)**: tự lọc bỏ các cột nhạy cảm (*Giá, Đơn giá, PO, Người, CCCD*), tự chẩn đoán thiếu chỗ/xe nâng, **tự sửa kết cấu & quy trình**, cho tải file **`phan_bo_o_bim_mo_phong.csv`** và Copy JSON Blueprint.
- `bim_kho_lab.html` — **Sa bàn Kho 12 Dãy v1:** Tối ưu `288` ô mẫu `F1–F12` (`PA1/PA2/PA3`), đổ `3` kịch bản dữ liệu và sinh lệnh Vá (`DỜI Ô / TÁCH TẢI`).
- `tham_dinh_lab.html` — **Trạm Thẩm Định & Đối Chiếu AI (`MỚI v3`):** Phiếu chấm `6` tiêu chí (`Đạt / Cần chỉnh`), bảng so sánh **Bản Anti ↔ Bản Claude** và tạo **Báo cáo 1-click Copy** gửi Claude Acc1 / Cô giáo DeepSeek.
- `data_mock/` (`bim_mock_data.js`, `bim_mock_data.json`) — Nguồn cấu hình JS/JSON mẫu chạy offline.
- `TEST_NHANH.md` — Hướng dẫn kiểm thử nhanh `30` giây.

---

## 🚀 Cách mở sử dụng
- **Mở trên GitHub Pages:** https://loitran-kho.github.io/kho-bim-lab/
- **Mở trực tiếp trên máy (Offline):** Mở `index.html`, `kien_truc_su_4d.html`, `bim_kho_lab.html`, hoặc `tham_dinh_lab.html` bằng Chrome/Safari (`0` CDN ngoài).
