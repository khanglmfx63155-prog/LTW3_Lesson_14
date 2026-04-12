import { getItemFromLocal, local_key } from "../services/localStorage.js";

// Lấy dữ liệu tours từ localStorage
const places = getItemFromLocal(local_key.PLACES);

// Tạo map để tìm tour data
const tourDataMap = {};
places.forEach((place) => {
  tourDataMap[place.title] = place;
});

console.log("Available tours in map:", Object.keys(tourDataMap));

// Lấy tham số tour từ URL ngay lập tức
const urlParams = new URLSearchParams(window.location.search);
const tourParam = decodeURIComponent(urlParams.get("tour") || "").trim();

console.log("Tour param from URL:", tourParam);
console.log("Tour data exists:", !!tourDataMap[tourParam]);

// Hàm cập nhật thông tin tour
function updateTourInfo(tourName) {
  const tourData = tourDataMap[tourName];

  console.log("Updating tour info for:", tourName, tourData);

  if (tourData) {
    // Cập nhật tour info card
    const imgEl = document.getElementById("tour-info-img");
    const locEl = document.getElementById("tour-info-location");
    const titleEl = document.getElementById("tour-info-title");
    const descEl = document.getElementById("tour-info-desc");
    const priceEl = document.getElementById("tour-info-price");

    if (imgEl) imgEl.src = tourData.image;
    if (locEl) locEl.textContent = "📍 " + tourData.place;
    if (titleEl) titleEl.textContent = tourData.title;
    if (descEl) descEl.textContent = tourData.content;
    if (priceEl) priceEl.textContent = tourData.price;

    console.log("Updated all fields for:", tourName);
  } else {
    console.warn("No tour data found for:", tourName);
  }
}

// Set up event listeners khi DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage);
} else {
  initPage();
}

function initPage() {
  const tourSelect = document.getElementById("tour");
  const bookingForm = document.getElementById("booking-form");

  // Nếu có tour parameter, tìm option tương ứng và set
  if (tourParam) {
    console.log("Looking for tour in options:", tourParam);
    let found = false;

    for (let i = 0; i < tourSelect.options.length; i++) {
      const optionText = tourSelect.options[i].text;
      console.log(
        "Checking option:",
        optionText,
        "===",
        tourParam,
        "?",
        optionText === tourParam,
      );

      if (optionText === tourParam) {
        tourSelect.selectedIndex = i;
        console.log("Found and set to index:", i);
        updateTourInfo(optionText);
        found = true;
        break;
      }
    }

    if (!found) {
      console.warn("Tour not found in select options. Using default.");
      updateTourInfo(tourSelect.options[tourSelect.selectedIndex].text);
    }
  } else {
    console.log("No tour param, using default");
    updateTourInfo(tourSelect.options[tourSelect.selectedIndex].text);
  }

  // Sự kiện khi thay đổi tour
  tourSelect.addEventListener("change", function (e) {
    const selectedText = e.target.options[e.target.selectedIndex].text;
    console.log("Tour changed to:", selectedText);
    updateTourInfo(selectedText);
  });

  // Xử lý submit form
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Đã gửi yêu cầu đặt tour! Chúng tôi sẽ liên hệ với bạn sớm.");
    this.reset();
  });
}
