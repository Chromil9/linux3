# Linux Vizsga Trainer

Statikus, GitHub Pages-re feltölthető gyakorló oldal Linux programozás / operációs rendszerek elméleti vizsgához.

## Tartalom

- `index.html` – quiz oldal
- `olvasas.html` – újságszerű olvasási jegyzet
- `css/style.css` – teljes design
- `js/data.js` – 13 téma, 182 fogalom, automatikusan generált 910 kérdés
- `js/app.js` – quiz logika
- `js/reading.js` – olvasás oldal logikája

## Funkciók

- 13 témakör bal oldali pipálással
- témánként 70 kérdés, összesen 910 kérdés
- 4 válaszos vizsgastílus
- tanuló mód azonnali magyarázattal
- vizsga mód
- hibás/kihagyott kérdések ismétlése localStorage alapján
- Olvasás oldal kibővített, újságszerű jegyzettel
- teljesen statikus: backend nélkül működik

## GitHub Pages feltöltés

1. Hozz létre egy új GitHub repository-t.
2. Másold fel az összes fájlt és mappát a repo gyökerébe.
3. Menj a repository `Settings` → `Pages` részére.
4. Source: `Deploy from a branch`.
5. Branch: `main`, folder: `/root`.
6. Mentés után pár perc múlva elérhető lesz az oldal.

## Helyi futtatás

Egyszerűen nyisd meg az `index.html` fájlt böngészőben. Ha valamiért a böngésző korlátozna helyi fájlt, indíthatsz egyszerű szervert:

```bash
python3 -m http.server 8000
```

Majd nyisd meg:

```text
http://localhost:8000
```
