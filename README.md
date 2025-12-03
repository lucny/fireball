# Fireball (Kulový blesk)

Interaktivní ukázka v p5.js a p5play s plátno‑GUI (canvasGUI). Pomocí sliderů nastavíte úhel, sílu, pružnost a gravitaci; tlačítkem „Fire!“ vystřelíte kouli.

## Spuštění

- Otevřete `index.html` v prohlížeči (doporučeně Chrome/Edge/Firefox).
- V Brave je potřeba povolit čtení canvasu (viz níže).

## Ukázky

- Screenshot panelu GUI:

  ![GUI Panel](assets/screenshots/gui-panel.png)

- Krátká ukázka střelby (GIF):

  ![Fireball Demo](assets/gifs/fireball-demo.gif)

Pozn.: Pokud soubory zatím chybí, uložte vlastní screenshot do `assets/screenshots/gui-panel.png` a krátký GIF do `assets/gifs/fireball-demo.gif`.

### Jak získat screenshot a GIF

- Screenshot (Windows): stiskněte `Win+Shift+S` a uložte výřez GUI do `assets/screenshots/gui-panel.png`.
- Záznam videa: použijte třeba OBS Studio (zdarma) a nahrajte několik sekund interakce.
- Konverze na GIF pomocí `ffmpeg`:

  ```powershell
  # převod MP4->GIF, 10 fps, šířka 600 px
  ffmpeg -i .\assets\gifs\input.mp4 -vf fps=10,scale=600:-1:flags=lanczos -loop 0 .\assets\gifs\fireball-demo.gif
  ```

- Tip: kratší GIF (2–5 s) a nižší FPS (10–12) drží velikost souboru rozumně nízkou.

## Ovládání

- `Angle`: úhel výstřelu v °.
- `Power`: síla výstřelu.
- `Bounciness`: pružnost koule při dopadu.
- `Gravity`: gravitační zrychlení.
- `Fire!`: vystřelí kouli.

Poznámka: U sliderů táhněte za oranžový „thumb“ (čtverec).

## Známé chování v Brave

Knihovna canvasGUI používá „pick buffer“ a čtení pixelů z canvasu k detekci prvků pod myší. Brave může kvůli ochraně proti fingerprintingu toto čtení blokovat. Pokud v Brave nejde táhnout slidery:

- Klikněte na ikonu Shields a pro daný web nastavte Fingerprinting na `Standard` nebo `Allow`.
- Případně v `brave://settings/privacy` změňte Fingerprinting protection na `Standard`.
- Obnovte stránku.

## Struktura projektu

```text
index.html
sketch.js
style.css
libs/
  gui.min.js        (canvasGUI)
  p5.js             (p5.js core)
  p5.sound.min.js   (p5.sound)
  p5play.min.js     (p5play)
  planck.min.js     (Planck.js – fyzika)
```

## Závislosti a odkazy

- p5.js: <https://p5js.org/>
- p5.sound: <https://p5js.org/reference/#/libraries/p5.sound>
- p5play: <https://p5play.org/>
- Planck.js (Box2D v JS): <https://github.com/shakiba/planck.js/>
- canvasGUI (Peter Lager): <https://github.com/Peter-Lager/canvasGUI>

Použité knihovny jsou již přiložené v `libs/`. Pokud chcete použít CDN, upravte cesty v `index.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/p5@1.11.0/lib/p5.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/p5@1.11.0/lib/addons/p5.sound.min.js"></script>
<script src="https://unpkg.com/p5play@latest/dist/p5play.js"></script>
<script src="https://cdn.jsdelivr.net/npm/planck-js@latest/dist/planck.min.js"></script>
<!-- canvasGUI CDN dle repozitáře autora, nebo použijte lokální gui.min.js -->
```

## Poznámky k implementaci

- `sketch.js` vytváří GUI na stejném canvasu, který vrací `createCanvas(...)`, a volá `gui.draw()` v `draw()`.
- Pro lepší kompatibilitu jsou navázány posluchače myši v capture fázi na canvas, aby GUI dostalo události dříve než ostatní knihovny.

## Rychlé úpravy / tipy

- Změna barevného schématu GUI: v `sketch.js` můžete nastavit `gui.scheme('dark')` / `gui.scheme('light')` / `blue|green|red|cyan|yellow|purple|orange`.
- Přesun ovládacího panelu: změňte `x,y` souřadnice jednotlivých prvků při jejich vytváření.

## Licence a autorství

- Projekt: © 2025 Viktor Hujer, IT2.
- Třetí strany: viz licence jednotlivých knihoven v jejich repozitářích.
