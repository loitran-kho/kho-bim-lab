# 🏗️ kho-bim-lab — Phòng Thí Nghiệm BIM Kho Tự Thích Ứng

> **⚠️ CẢNH BÁO DỮ LIỆU MẪU (`MÔ PHỎNG – CHỜ DUYỆT`):**
> Toàn bộ dữ liệu, số cân nặng, thể tích và mã `MAU-*` trong repository này đều là **dữ liệu mẫu / giả lập 100%**. Dự án này chạy song song để thẩm định kiến trúc BIM Kho, tách biệt hoàn toàn khỏi kho vận hành thật `loitran-kho/kho`, và **không chứa** tên người thật, giá cả, hay PO/DO.

---

## 📦 Cấu trúc thư mục
- `index.html` — Trang cửa ngõ của Lab: giới thiệu 4 cỗ máy AI, ràng buộc an toàn và lối vào mô hình 3D.
- `bim_kho_lab.html` — Giao diện BIM Kho 3D tương tác (tối kính mờ, chạy offline, `0` CDN ngoài, tương thích Desktop `1440px` & iPhone `390px`).
- `data_mock/`
  - `bim_mock_data.js` — Nguồn cấu hình JS mẫu (tải đồng thời qua `<script src>` hỗ trợ cả chế độ mở file offline).
  - `bim_mock_data.json` — Bản JSON chuẩn hóa cấu trúc `12` dãy `F1–F12`, tải trọng theo tầng, `8` nhóm vật tư mẫu và các luật ràng buộc BIM.
- `TEST_NHANH.md` — Hướng dẫn kiểm thử nhanh `30` giây.

---

## ⚙️ 4 Cỗ Máy Trong Phiên Bản Thử Nghiệm (`bim_kho_lab.html`)
1. **Parametric Twin (Mô hình Tham số 3D):** Hiển thị `288` ô mẫu trên `12` dãy (`F1–F12` × `.1`/`.2` × `4` tầng × `3` ô) cùng `6` lớp BIM (Kết cấu kệ, Vật tư & Box `% tải`, Đường đi, Cảnh báo tải/hóa chất, MEP `PCCC · Ống gió · Điện`, Lưới tọa độ).
2. **Auto-Layout (Quy hoạch Từ Đầu):** Bộ giải chạy thử `3` phương án (`PA1 Tốc độ`, `PA2 An toàn`, `PA3 Gom họ vật tư`), so sánh KPI Trước / Sau và áp dụng thử lên khung 3D.
3. **Auto-Adapt (Đổ Dữ Liệu Thật & Tự Fix):** Chạy `3` kịch bản đổ biến động (hàng nặng `120 kg`, tăng đột biến nhu cầu Khí nén `×3`, tràn `36` mã Buffer), tự phát hiện vi phạm và sinh bản vá `DỜI Ô / TÁCH TẢI`.
4. **Process Autopilot (Tự Sinh & Cập Nhật Quy Trình):** Tự cập nhật `4` bước SOP tương thích kèm nút `Duyệt / Bỏ qua` (mô phỏng) và tạo bảng CSV vá tạm.

---

## 🚀 Cách mở sử dụng
- **Mở trực tiếp trên máy (Offline):** Mở file `index.html` hoặc `bim_kho_lab.html` bằng Chrome/Safari.
- **Mở trên GitHub Pages:** Sau khi bật *Settings → Pages → Branch: `main` / `/ (root)`*, truy cập:
  `https://loitran-kho.github.io/kho-bim-lab/`
