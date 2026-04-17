const form = document.getElementById("form");
const input = document.getElementById("urlInput");
const result = document.getElementById("result");
const error = document.getElementById("error");

// Cargar datos guardados
document.addEventListener("DOMContentLoaded", loadLinks);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const url = input.value.trim();

  if (url === "") {
    error.textContent = "Por favor ingresa un enlace";
    return;
  }

  error.textContent = "";

  shortenURL(url);
});

function shortenURL(url) {
  fetch(`https://tinyurl.com/api-create.php?url=${url}`)
    .then(response => response.text())
    .then(shortLink => {
      addLink(url, shortLink);
      saveLink(url, shortLink);
      input.value = "";
    })
    .catch(err => {
      console.error(err);
      error.textContent = "Error al acortar la URL";
    });
}

function addLink(original, short) {
  const div = document.createElement("div");
  div.classList.add("result-item");

  div.innerHTML = `
    <p>${original}</p>
    <div class="result-links">
      <a href="${short}" target="_blank" class="short-link">${short}</a>
      <button class="copy-btn">Copiar</button>
    </div>
  `;

  const copyBtn = div.querySelector(".copy-btn");

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(short);
    copyBtn.textContent = "Copiado!";
    copyBtn.classList.add("copiado");
  });

  result.prepend(div);
}

function saveLink(original, short) {
  const links = JSON.parse(localStorage.getItem("links")) || [];
  links.push({ original, short });
  localStorage.setItem("links", JSON.stringify(links));
}

function loadLinks() {
  const links = JSON.parse(localStorage.getItem("links")) || [];
  links.forEach(link => addLink(link.original, link.short));
}