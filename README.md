# Pla de neteja setmanal

Aplicació estàtica que mostra la tasca de neteja que toca segons el dia, en català, castellà o portuguès.

## Estructura dels fitxers

- **`plan-data.js`** — tot el contingut del pla (tasques, temps, textos, en els 3 idiomes) i la data d'inici del cicle. **És l'únic fitxer que cal editar per canviar el pla.**
- `app.js` — la lògica de l'aplicació (calcula quina setmana toca, pinta la pantalla). No cal tocar-lo mai.
- `style.css` — l'aparença visual. Només cal tocar-lo si es vol canviar el disseny.
- `index.html` — l'esquelet de la pàgina.

## Com editar el pla

Obre `plan-data.js` amb qualsevol editor de text (fins i tot el Bloc de notes o l'editor de fitxers de GitHub) i canvia els textos entre cometes. Per exemple, per canviar el temps de la cuina:

```js
["30 min", "Cuina", "fogons, taulell, aigüera, microones, armaris per fora"],
```

Canvia `"30 min"` pel que calgui, o el text de l'explicació. Desa el fitxer i ja està — no cal tocar res més.

Si mai cal moure la data d'inici del cicle (ara la setmana 1 comença el 7/9/2026), es canvia a la primera línia del fitxer:

```js
const ANCHOR_DATE = "2026-09-07";
```

## Desplegar a Vercel

**Opció A — sense compte de GitHub (la més ràpida):**
1. Ves a https://vercel.com i inicia sessió (pots fer-ho amb un correu).
2. Fes clic a "Add New… → Project".
3. Tria "Deploy without Git" / arrossega aquesta carpeta sencera a la finestra del navegador.
4. Vercel el publica en pocs segons i et dona una URL (tipus `pla-neteja.vercel.app`).

**Opció B — amb GitHub (si vols poder-lo editar més endavant des del navegador):**
1. Crea un repositori nou a GitHub (per exemple `pla-neteja`).
2. Puja aquesta carpeta al repositori ("uploading an existing file" i arrossega els 4 fitxers).
3. A Vercel: "Add New… → Project" → "Import Git Repository" → tria el repositori.
4. Deixa la configuració per defecte (és HTML estàtic, no cal build) i fes "Deploy".

## Actualitzar-lo després de publicat

- **Opció A (sense GitHub):** edita `plan-data.js` al teu ordinador i torna a arrossegar la carpeta a Vercel.
- **Opció B (amb GitHub):** edita `plan-data.js` directament a la web de GitHub (botó del llapis ✏️) i fes "Commit". Vercel el republica sol en un minut.
