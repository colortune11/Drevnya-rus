const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

// Левый верхний угол карты — 24° в. д. и 61° с. ш.
for (const city of cities) {
  cityList.add(new Option(city.town, city.id));
  city.x = (city.lon - 24) * 60;
  city.y = (61 - city.lat) * 100;
  city.labelY = city.y - 54;
  if (city.town === "Киев") city.labelY = city.y + 55;
}

ctx.font = "bold 38px " + getComputedStyle(document.body).fontFamily;
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.strokeStyle = "#fff9e8";
ctx.lineWidth = 8;
ctx.lineJoin = "round";

function drawMap() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const city of cities) {
    const active = city.id === cityList.value;
    ctx.fillStyle = active ? "#a22c17" : "#262e22";
    ctx.beginPath();
    ctx.arc(city.x, city.y, active ? 21 : 14, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();
    ctx.strokeText(city.town, city.x, city.labelY);
    ctx.fillText(city.town, city.x, city.labelY);
  }
}

function update() {
  const city = cities[cityList.selectedIndex];
  document.getElementById("land").textContent = city.name;
  document.getElementById("place").textContent = city.note;
  document.getElementById("read").href = "peoples.html#" + city.id;
  drawMap();
  showDistance();
}

// Переводим координаты щелчка в размеры холста.
canvas.onclick = function (event) {
  const x = event.offsetX * canvas.width / canvas.clientWidth;
  const y = event.offsetY * canvas.height / canvas.clientHeight;
  for (const city of cities) {
    const dx = Math.abs(x - city.x);
    const point = dx < 36 && Math.abs(y - city.y) < 36;
    const label = dx < ctx.measureText(city.town).width / 2 && Math.abs(y - city.labelY) < 25;
    if (point || label) {
      cityList.value = city.id;
      update();
      return;
    }
  }
};

cityList.onchange = update;
const place = new URLSearchParams(location.search).get("place");
if (place) cityList.value = place;
if (cityList.selectedIndex < 0) cityList.selectedIndex = 0;
update();
