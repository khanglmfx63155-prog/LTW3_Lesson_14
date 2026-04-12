import { getItemFromLocal, local_key } from "../services/localStorage.js";
import { Place } from "../models/place.js";

const urlParams = new URLSearchParams(window.location.search);
const placeId = urlParams.get("id");

const rawData = getItemFromLocal(local_key.PLACES);
const places = rawData.map(
  (item) =>
    new Place(item.image, item.place, item.title, item.content, item.price),
);

console.log("ID:", placeId);
console.log("PLACES:", places);

const container = document.getElementById("detail-container");

if (placeId !== null && places[placeId]) {
  const place = places[placeId];
  const bookingUrl = `./service.html?tour=${encodeURIComponent(place.title)}`;

  container.innerHTML = `
    <div class="detail-card">
      <div class="detail-img-wrapper">
        <img src="${place.image}" class="detail-img" />
        <span class="tag">CHI TIẾT</span>
      </div>

      <div class="detail-body">
        <p class="location">📍 ${place.place}</p>
        <h2>${place.title}</h2>
        <p class="desc">${place.content}</p>

        <div class="detail-footer">
          <div class="price">
            <span>GIÁ TỪ</span>
            <b>${place.price}</b>
          </div>
          <a href="${bookingUrl}" class="btn-book">Đặt tour ngay</a>
        </div>
      </div>
    </div>
  `;
} else {
  container.innerHTML =
    '<p class="error-msg">Không tìm thấy địa điểm này. <a href="./place.html">Quay lại</a></p>';
}
