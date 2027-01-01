# HumRoulette

A party game. The machine picks a song, one person listens to it with headphones on and hums it, and everyone else guesses.

Static site: no build step or server. The songs play in YouTube's own player and belong to their channels.

- **Try it:** serve the folder (`python3 -m http.server`). YouTube's player doesn't work when `index.html` is opened as a file.
- **Edit the songs:** `songs.js`. To check a video, open `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID`: 401 means it can't be played on other sites, 404 that it is gone.
- **Languages:** English (default) and Spanish. `?lang=es` opens it in Spanish. The words of the page are in `T`, in `index.html`.
- **Look:** `ink.css` and `ink.js`, the same two files in every Iramala Games game.
- **Publish:** every push to `main` goes live through GitHub Pages.

The “More games” list is `games.js` in [iramala](https://github.com/sergiorozalen/iramala).
