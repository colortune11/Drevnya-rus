// Список хранится в браузере. В каждой закладке есть id, заголовок и имя страницы.
const box = document.getElementById("bookmarks");
const list = document.getElementById("list");
const folder = document.body.dataset.folder;
let saved = [];

// Значки из локальной библиотеки Lucide.
function bookmarkIcon(active) {
  const icon = active ? lucide.BookmarkCheck : lucide.Bookmark;
  return lucide.createElement(icon, {"aria-hidden": "true"});
}

document.getElementById("open").prepend(bookmarkIcon(false));

function showBookmarks() {
  document.getElementById("count").textContent = saved.length;
  list.textContent = saved.length ? "" : "Здесь появятся сохранённые статьи.";

  for (const button of document.querySelectorAll(".save")) {
    const article = button.parentElement;
    const id = article.id;
    const title = article.querySelector("h2").textContent;
    const page = location.pathname.split("/").pop();
    const found = saved.some(item => item.id === id);
    button.textContent = found ? "Убрать из закладок" : "В закладки";
    button.prepend(bookmarkIcon(found));
    button.setAttribute("aria-pressed", found);
    button.onclick = function () {
      changeBookmark({id, title, page});
    };
  }

  for (const item of saved) {
    const row = document.createElement("p");
    const link = document.createElement("a");
    link.href = folder + item.page + "#" + item.id;
    link.textContent = item.title;
    link.onclick = function () {
      box.close();
      if (document.getElementById("search")) clearSearch();
    };

    const remove = document.createElement("button");
    remove.textContent = "Удалить";
    remove.onclick = function () { changeBookmark(item); };
    row.append(link, remove);
    list.append(row);
  }
}

// Повторное нажатие удаляет запись.
function changeBookmark(item) {
  const index = saved.findIndex(book => book.id === item.id);
  if (index === -1) saved.push(item);
  else saved.splice(index, 1);
  showBookmarks();
  try {
    localStorage.setItem("rus.books", JSON.stringify(saved));
  } catch {
    list.append(" Закладки сохранятся только до ухода со страницы.");
  }
}

window.onpageshow = function () {
  try {
    saved = JSON.parse(localStorage.getItem("rus.books") || "[]");
  } catch {
    saved = [];
  }
  showBookmarks();
};

document.getElementById("open").onclick = function () { box.showModal(); };
