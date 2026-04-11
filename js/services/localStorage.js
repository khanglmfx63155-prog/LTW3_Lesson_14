import { Place } from "../models/place.js";

export const local_key = {
  PLACES: "place_data_v2",
};

const place_data = [
  new Place(
    "./asset/halong.jpg",
    "Quảng Ninh, Việt Nam",
    "Vịnh Hạ Long",
    "Trải nghiệm vẻ đẹp kỳ vĩ của hàng ngàn đảo đá vôi nhô lên từ làn nước xanh ngọc lục bảo.",
    "2.500.000đ"
  ),
  new Place(
    "./asset/italy.jpg",
    "Rome, Ý",
    "Khám phá nước Ý",
    "Tham quan các công trình cổ kính và thưởng thức ẩm thực Ý đặc sắc.",
    "20.000.000đ"
  ),
  new Place(
    "./asset/france.jpg",
    "Paris, Pháp",
    "Paris lãng mạn",
    "Tham quan tháp Eiffel và tận hưởng không khí lãng mạn của Paris.",
    "25.000.000đ"
  ),
  new Place(
    "./asset/japan.jpg",
    "Tokyo, Nhật Bản",
    "Nhật Bản hiện đại",
    "Khám phá sự giao thoa giữa truyền thống và hiện đại tại Nhật.",
    "30.000.000đ"
  ),
  new Place(
    "./asset/korea.jpg",
    "Seoul, Hàn Quốc",
    "Hàn Quốc sôi động",
    "Trải nghiệm văn hóa K-pop và ẩm thực đường phố hấp dẫn.",
    "18.000.000đ"
  ),
  new Place(
    "./asset/thailand.jpg",
    "Bangkok, Thái Lan",
    "Du lịch Thái Lan",
    "Khám phá chùa chiền và ẩm thực đặc sắc của Thái Lan.",
    "10.000.000đ"
  ),
];

// ===== GET DATA =====
export function getItemFromLocal(key) {
  let data = localStorage.getItem(key);

  if (!data) {
    data = JSON.stringify(place_data);
    localStorage.setItem(key, data);
  }

  return JSON.parse(data);
}
