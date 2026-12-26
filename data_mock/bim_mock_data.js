(function(global){
  "use strict";
  /* DỮ LIỆU MẪU PHÒNG THÍ NGHIỆM BIM KHO — MÔ PHỎNG, KHÔNG PHẢI DỮ LIỆU THẬT */
  global.BIM_MOCK_CONFIG = {
    meta: {
      data_mode: "MAU_MO_PHONG",
      status_label: "MÔ PHỎNG – CHỜ DUYỆT",
      aisle_count: 12,
      wings_per_aisle: 2,
      tiers_per_wing: 4,
      bays_per_tier: 3,
      total_slots: 288,
      note: "Dữ liệu giả lập 100%, không chứa tên người, giá hay PO."
    },
    layers: [
      {id:"rack", name:"Kết cấu kệ & Cột thép", color:"#fb923c", on:true},
      {id:"items", name:"Vật tư & Box (% Tải)", color:"#34d399", on:true},
      {id:"flow", name:"Đường đi & Luồng hàng", color:"#38bdf8", on:true},
      {id:"hazard", name:"Cảnh báo Tải nặng & Hóa chất", color:"#fb7185", on:true},
      {id:"mep", name:"PCCC · Ống gió · Điện (MEP)", color:"#2dd4bf", on:true},
      {id:"grid", name:"Lưới Trục & Tọa Độ Sàn", color:"#a78bfa", on:true}
    ],
    tier_max_kg: [0, 220, 160, 120, 80],
    tier_cap_l: [0, 180, 150, 120, 95],
    sample_item_pool: [
      {sku:"MAU-QH01", name:"Que hàn KST-308 (Mẫu)", family:"Hàn/Cơ khí", kg:28, volL:75, freq:9.5, hazard:false},
      {sku:"MAU-VL02", name:"Van Festo MFH-5 (Mẫu)", family:"Khí nén", kg:6, volL:38, freq:8.8, hazard:false},
      {sku:"MAU-CN03", name:"Co nối nhanh Ø6 R10 (Mẫu)", family:"Khí nén", kg:4, volL:32, freq:9.2, hazard:false},
      {sku:"MAU-DC04", name:"Motor băng tải mini (Mẫu)", family:"Điện/Cơ", kg:34, volL:92, freq:5.2, hazard:false},
      {sku:"MAU-CB05", name:"Cảm biến Omron E2E (Mẫu)", family:"Điện/Sensor", kg:3, volL:28, freq:7.8, hazard:false},
      {sku:"MAU-HC06", name:"Dung môi vệ sinh Can 20L (Mẫu)", family:"Hóa chất", kg:21, volL:88, freq:4.4, hazard:true},
      {sku:"MAU-BT07", name:"Vòng bi SKF 6205 (Mẫu)", family:"Cơ khí", kg:12, volL:45, freq:6.5, hazard:false},
      {sku:"MAU-ONG08", name:"Cuộn ống hơi PUN Ø8 (Mẫu)", family:"Khí nén", kg:9, volL:105, freq:7.1, hazard:false}
    ],
    constraints: [
      "Hàng nặng >20 kg khóa ở Tầng 1–2 (Cấm đặt Tầng 3–4).",
      "Ô có tải hoặc thể tích >100% bắt buộc tách tải hoặc dời sang dãy trống F7–F11.",
      "Hóa chất/Dung môi có cờ [hazard=true] bắt buộc cách ly về dãy F9–F10 dưới tuyến hút gió MEP."
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
