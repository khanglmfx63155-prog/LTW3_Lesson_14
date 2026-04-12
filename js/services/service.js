// IMPORT dữ liệu từ localStorage và model Place
import {
  local_key,
  getItemFromLocal,
} from "../services/localStorage.js";
import { Place } from "../models/place.js";

// Đợi HTML load xong rồi mới chạy JS (tránh lỗi null)
document.addEventListener("DOMContentLoaded", function () {
  // Lấy các element từ HTML
  const form = document.getElementById("booking-form"); // form đăng ký
  const tourSelect = document.getElementById("tour"); // dropdown chọn tour
  const tourImg = document.getElementById("tour-img"); // ảnh bên phải

  // ===== 1. LẤY ID TỪ URL =====
  // ví dụ: service.html?id=1
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id"); // lấy id

  // ===== 2. LẤY DỮ LIỆU TỪ LOCAL STORAGE =====
  const rawData = getItemFromLocal(local_key.PLACES);

  // convert dữ liệu raw thành object Place
  const places = rawData.map(
    (item) =>
      new Place(
        item.image,
        item.place,
        item.title,
        item.content,
        item.price
      )
  );

  // ===== 3. AUTO CHỌN TOUR + ẢNH =====
  // nếu có id truyền sang từ detail
  if (id !== null && places[id]) {
    const place = places[id];

    // set dropdown đúng tour
    tourSelect.value = place.title;

    // set ảnh đúng tour
    tourImg.src = place.image;
  }

  // ===== 4. ĐỔI ẢNH KHI USER CHỌN TOUR =====
  tourSelect.addEventListener("change", function () {
    const selected = tourSelect.value;

    // tìm tour tương ứng
    const found = places.find((p) => p.title === selected);

    // nếu tìm thấy thì đổi ảnh
    if (found) {
      tourImg.src = found.image;
    }
  });

  // ===== 5. SUBMIT FORM =====
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // chặn reload trang

    // lấy dữ liệu người dùng nhập
    const data = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      tour: tourSelect.value,
    };

    // ===== 6. LƯU VÀO LOCAL STORAGE =====
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(data); // thêm booking mới

    localStorage.setItem("bookings", JSON.stringify(bookings)); // lưu lại

    // ===== 7. THÔNG BÁO =====
    alert("Đăng kí thành công!");

    // reset form về ban đầu
    form.reset();
  });
});