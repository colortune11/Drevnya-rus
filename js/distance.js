// Расстояние по поверхности Земли в километрах.
function distance(a, b) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) *
            Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(Math.min(1, h))));
}

const cityList = document.getElementById("city");
const fromList = document.getElementById("from");
const result = document.getElementById("result");

// Нижний Новгород добавлен как точка отправления.
const starts = cities.slice();
starts.push({town: "Нижний Новгород", lat: 56.33, lon: 44.01});
for (const start of starts) fromList.add(new Option(start.town));

let start = null;

function showDistance() {
  const end = cities[cityList.selectedIndex];
  result.textContent = "";
  if (start) result.textContent = "По прямой — " + distance(start, end) + " км.";
}

fromList.onchange = function () {
  start = starts[fromList.selectedIndex - 1];
  showDistance();
};

function useLocation(position) {
  if (fromList.selectedIndex > 0) return;
  start = {lat: position.coords.latitude, lon: position.coords.longitude};
  showDistance();
}

function noLocation() {
  if (fromList.selectedIndex === 0) {
    result.textContent = "Нет доступа к координатам. Выберите город вручную.";
  }
}

document.getElementById("geo").onclick = function () {
  start = null;
  fromList.selectedIndex = 0;
  result.textContent = "Определяем местоположение…";
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(useLocation, noLocation, {timeout: 10000});
  } else {
    noLocation();
  }
};
