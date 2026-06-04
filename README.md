# Le mie Playlist Spotify

Sito statico per condividere le tue playlist Spotify con gli amici.  
Hostato su **GitHub Pages** — nessun server, nessun costo.

## Come aggiungere una playlist

1. Vai su Spotify, apri la playlist e copia il link condivisibile.  
   Il link ha questa forma:  
   `https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M`
2. Apri il file **`playlists.js`** e aggiungi un oggetto all'array `PLAYLISTS`:

```js
{
  id: "37i9dQZF1DXcBWIGoYBM5M",   // ← l'ID alla fine del link
  name: "Il mio mix estate",       // opzionale
  description: "Vibes estive 🌊"   // opzionale
}
```

3. Salva, fai commit e push → il sito si aggiorna in automatico.

## Deploy su GitHub Pages

1. Crea un repository su GitHub (es. `playlist`).
2. Esegui dal terminale:

```bash
git init
git add .
git commit -m "primo commit"
git branch -M main
git remote add origin https://github.com/<TUO-USERNAME>/playlist.git
git push -u origin main
```

3. Vai su **Settings → Pages** del repo, scegli `Branch: main`, cartella `/ (root)` e salva.  
4. Il tuo sito sarà disponibile su `https://<TUO-USERNAME>.github.io/playlist/`
