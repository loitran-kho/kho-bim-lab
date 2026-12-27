# 🏗️ kho-bim-lab — Phòng Thí Nghiệm BIM Kho, Diễn Họa 4D & Động Cơ 15-Puzzle (v4)

> **⚠️ CẢNH BÁO DỮ LIỆU MẪU (`MÔ PHỎNG – CHỜ DUYỆT`):**
> Toàn bộ dữ liệu, số cân nặng, thể tích, định lượng kết cấu và mã `MAU-*` / `QT-*` trong repository này đều là **dữ liệu mẫu / mô phỏng 100%**. Dự án chạy song song để thẩm định kiến trúc kho/nhà máy tương lai, tách biệt hoàn toàn khỏi kho vận hành thật `loitran-kho/kho`, và **không chứa** tên người thật, giá cả, hay PO/DO. Khi thi công thực tế vẫn bắt buộc có kỹ sư kết cấu & PCCC thẩm định.

---

## 📦 Cấu trúc thư mục (`5` trang web thực hành offline)
- `index.html` — Cửa ngõ Lab: giới thiệu `4` cỗ máy AI, ràng buộc an toàn và lối vào tất cả các phòng.
- `kien_truc_su_4d.html` — **Phòng Công Trình Sư AI & 4D:**
  - Thiết kế Kho / Nhà máy từ đất trống (`Dài × Rộng × Cao`, `tầng`, `lối đi`, `chịu tải sàn`, `cửa Dock`), **bấm trực tiếp vào từng ô 3D để soi mã ô & vật tư**, chạy **`🎬 Ngắm Tự Động 6 bước`**.
  - Nạp file `.CSV` từ máy (`100%` offline, tự lọc bỏ cột Giá/PO/Tên người), tự sửa kết cấu kho + sinh `4` SOP tương thích và cho tải **`phan_bo_o_bim_mo_phong.csv`**.
- `tai_sap_xep_15_puzzle.html` — **Động Cơ Tái Thiết Kho `15-Puzzle` (`MỚI v4`):**
  - Giải quyết bài toán **tái sắp xếp kho đang vừa nhập vừa xuất** bằng **Vùng Ô Đệm Chuyển Tiếp (`BUF-01`, `BUF-02`)** để phá các vòng lặp đổi chéo (*Deadlock*) mà không bao giờ gây va chạm `2` mã vào chung `1` ô.
  - Xuất **Phiếu Lệnh Chuyển Kệ Cho Đội Kho** (`lenh_chuyen_ke_15_puzzle.csv`).
- `bim_kho_lab.html` — **Sa bàn Kho 12 Dãy v1:** Tối ưu `288` ô mẫu `F1–F12` (`PA1/PA2/PA3`), đổ `3` kịch bản dữ liệu và sinh lệnh Vá (`DỜI Ô / TÁCH TẢI`).
- `tham_dinh_lab.html` — **Trạm Thẩm Định & Đối Chiếu AI:** Phiếu chấm `6` tiêu chí, bảng so sánh **Bản Anti ↔ Bản Claude** và nút Copy Báo Cáo gửi AI.
- `data_mock/` (`bim_mock_data.js`, `bim_mock_data.json`) — Nguồn cấu hình mẫu chạy offline.
- `TEST_NHANH.md` — Hướng dẫn kiểm thử nhanh `30` giây.

---

## 🚀 Cách mở sử dụng
- **Mở trên GitHub Pages:** https://loitran-kho.github.io/kho-bim-lab/
- **Mở trực tiếp trên máy (Offline):** Mở bất kỳ file `.html` nào trong repo bằng Chrome/Safari (`0` CDN ngoài).
