// app.js – non modificare questo file

(function () {
  const grid = document.getElementById("playlist-grid");

  if (!PLAYLISTS || PLAYLISTS.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h2>Nessuna playlist ancora</h2>
        <p>Apri <strong>playlists.js</strong> e aggiungi i tuoi ID Spotify.</p>
      </div>`;
    return;
  }

  PLAYLISTS.forEach(pl => {
    const spotifyUrl = `https://open.spotify.com/playlist/${pl.id}`;
    const embedUrl   = `https://open.spotify.com/embed/playlist/${pl.id}?utm_source=generator&theme=0`;

    const card = document.createElement("div");
    card.className = "playlist-card";
    card.innerHTML = `
      <div class="card-info">
        ${pl.name        ? `<h2>${escHtml(pl.name)}</h2>`        : ""}
        ${pl.description ? `<p>${escHtml(pl.description)}</p>`   : ""}
      </div>
      <div class="card-embed">
        <iframe
          src="${embedUrl}"
          height="352"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          allowtransparency="true">
        </iframe>
      </div>
      <div class="card-actions">
        <a class="btn btn-primary" href="${spotifyUrl}" target="_blank" rel="noopener">
          ▶ Apri su Spotify
        </a>
        <button class="btn btn-secondary" onclick="copyLink('${spotifyUrl}', this)">
          Copia link
        </button>
      </div>`;

    grid.appendChild(card);
  });
})();

function copyLink(url, btn) {
  navigator.clipboard.writeText(url).then(() => {
    const prev = btn.textContent;
    btn.textContent = "✓ Copiato!";
    setTimeout(() => (btn.textContent = prev), 1800);
  });
}

function escHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
