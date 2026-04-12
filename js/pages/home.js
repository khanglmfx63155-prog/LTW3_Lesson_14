import { getItemFromLocal, local_key } from "../services/localStorage.js";

const places = getItemFromLocal(local_key.PLACES);

const placeList = document.getElementById("place-list");

function renderPlaces(arr) {
  placeList.innerHTML = "";

  // Sử dụng DocumentFragment để tối ưu hiệu năng
  const fragment = document.createDocumentFragment();

  arr.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "place-card";

    div.innerHTML = `
      <div class="place-img">
        <img src="${item.image}" />
        <span class="tag">PHỔ BIẾN</span>
      </div>

      <div class="place-body">
        <p class="location">📍 ${item.place}</p>
        <h3>${item.title}</h3>
        <p class="desc">${item.content}</p>

        <div class="place-footer">
          <div class="price">
            <span>GIÁ TỪ</span>
            <b>${item.price}</b>
          </div>
          <a href="./detail.html?id=${index}" class="btn-detail">Chi tiết</a>
        </div>
      </div>
    `;

    fragment.appendChild(div);
  });

  placeList.appendChild(fragment);
}

renderPlaces(places);
