const film = document.querySelector("video");
const music = document.querySelector("audio");

// Музыка и звук видео не должны мешать друг другу.
film.onplay = function () { music.pause(); };
music.onplay = function () { film.pause(); };

// Простой сервер Python может отдавать файл только целиком.
// В этом случае используем локальную копию для перемотки.
async function prepare(player) {
  if (location.protocol === "file:") return;
  if (player.seekable.length && player.seekable.end(0) > 0) return;

  const response = await fetch(player.src);
  if (!response.ok) return;
  const file = await response.blob();
  player.src = URL.createObjectURL(file);
}

for (const player of [film, music]) {
  if (player.readyState >= 1) prepare(player);
  else player.addEventListener("loadedmetadata", function () {
    prepare(player);
  }, {once: true});
}
