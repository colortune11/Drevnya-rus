const filters = document.getElementById("filters");
const search = document.getElementById("search");
const group = document.getElementById("group");
const scope = document.getElementById("scope");
const articles = document.querySelectorAll("article");
const found = document.getElementById("found");

function normalize(text) {
  return text.toLowerCase().replaceAll("ё", "е").trim();
}

function findArticles() {
  const word = normalize(search.value);
  let count = 0;

  for (const article of articles) {
    const title = article.querySelector("h2").textContent;
    const text = scope.value === "title" ? title : article.textContent;
    const inGroup = !group.value || group.value === article.dataset.group;
    article.hidden = !inGroup || !normalize(text).includes(word);
    if (!article.hidden) count++;
  }

  found.textContent = "Найдено статей — " + count;
  if (count === 0) found.textContent = "Ничего не найдено. Измените запрос.";
}

function clearSearch() {
  filters.reset();
  findArticles();
}

filters.oninput = findArticles;
filters.onsubmit = function (event) {
  event.preventDefault();
  findArticles();
  found.scrollIntoView();
};
document.getElementById("clear").onclick = clearSearch;
document.getElementById("catalog").onclick = clearSearch;
findArticles();
