# Galerie fotek pro GitHub Pages

Jednoduchá statická ukázka galerie, která běží bez build kroku.

## Co umí

- responzivní layout pro mobil i desktop
- filtrování podle kategorií
- fulltextové hledání
- oblíbené položky uložené do `localStorage`
- lightbox s klávesovým ovládáním
- světlý a tmavý režim

## Struktura

- `index.html` – struktura stránky
- `styles.css` – vzhled
- `script.js` – data a chování galerie

## Nasazení na GitHub Pages

1. Vytvoř nový repozitář na GitHubu.
2. Nahraj obsah tohoto adresáře do kořene repozitáře.
3. V GitHubu otevři `Settings` → `Pages`.
4. Jako source vyber větev `main` a složku `/root`.
5. Ulož. GitHub Pages stránku publikuje.

## Jak změnit obsah galerie

Fotky jsou definované v poli `photos` v souboru `script.js`.

Každá položka má tvar:

```js
{
  id: 1,
  title: "Název",
  category: "Kategorie",
  location: "Místo",
  description: "Popis",
  image: "URL obrázku",
  tags: ["tag1", "tag2"]
}
```

Stačí nahradit ukázkové položky vlastními.
