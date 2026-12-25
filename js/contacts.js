const author = "Максим Громан";
const phone = "+7 (000) 526-38-14";
const telegram = "colortune11";

document.querySelector("footer").innerHTML = `
  <b>Контакты автора</b>
  <p>${author}</p>
  <p>Телефон — ${phone}</p>
  <p>Telegram — <a href="https://t.me/${telegram}">@${telegram}</a></p>
  <a href="#top">Наверх</a>
`;
