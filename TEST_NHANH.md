# 🧪 TEST NHANH · kho-bim-lab (v2: Phòng Công Trình Sư 4D + Sa Bàn 12 Dãy)

> **Lưu ý:** Toàn bộ số liệu trong Lab đều là **DỮ LIỆU MẪU** gắn nhãn **`MÔ PHỎNG – CHỜ DUYỆT`**, không chạm vào dữ liệu thật ở `loitran-kho/kho`.

## 1. Cách mở trang
- **Online (GitHub Pages):** https://loitran-kho.github.io/kho-bim-lab/
  - Phòng mới: https://loitran-kho.github.io/kho-bim-lab/kien_truc_su_4d.html
  - Sa bàn 12 dãy: https://loitran-kho.github.io/kho-bim-lab/bim_kho_lab.html
- **Offline trên Mac / iPhone:** Mở file `index.html` rồi chọn phòng muốn xem.

## 2. Ba bước thử Phòng Công Trình Sư AI & 4D (`kien_truc_su_4d.html`)
1. **Bước 1 — Thiết kế từ đất trống & Diễn họa 4D:**
   - Chọn mẫu **`Nhà Máy Cơ Khí + Kho Buffer`** hoặc kéo thanh trượt kích thước nền `34m → 48m`, lối đi `2.4m → 3.0m`.
   - Bấm **`▶ Chạy Diễn Họa 4D`** (hoặc bấm lần lượt Giai đoạn `1 → 4` dưới khung 3D) để xem công trình dựng từng lớp: Móng/Cột thép → Khung kệ & Cửa Dock → Hệ MEP (`PCCC/Gió/Điện`) → Đổ hàng.
2. **Bước 2 — Đổ dữ liệu CSV gây quá tải & Để AI Tự Fix cấu trúc:**
   - Chọn preset **`Kho Phụ Tùng Nhanh (24×14×5.5m)`**, rồi qua tab **`📥 Đổ Data & Fix`** → bấm **`🚨 Quá Tải 240%`** để thấy hệ thống báo thiếu chỗ & kẹt xe nâng.
   - Bấm **`🤖 Cho AI Tự Fix Kết Cấu Kho + Quy Trình Tương Thích`** → AI tự mở rộng kích thước nhà xưởng, mở rộng hành lang xe nâng lên `2.8m`, nâng tải sàn và xếp gọn toàn bộ lô hàng về `0` xung đột!
3. **Bước 3 — Duyệt Quy trình mới & Xuất JSON Blueprint:**
   - Qua tab **`⚙️ Quy Trình AI`** xem `4` SOP tự viết lại theo đúng kích thước kho + dữ liệu vừa đổ, bấm **`✅ Duyệt SOP này`** và thử **`📋 Copy JSON`**.

## 3. Kết quả mong đợi
- Khung 3D + 4D xoay mượt, hiển thị gọn trên cả Desktop `1440px` lẫn iPhone `390px` (thanh `3` nút không cắt chữ), `0` lỗi Console, luôn giữ nhãn **`⚠️ MÔ PHỎNG – CHỜ DUYỆT`**.
