# Portafoli Web — Carla Gascó Brull (Blanquerna · URL)

Plataforma web editorial i interactiva per al portafoli universitari i professional de **Carla Gascó Brull** (Estudiant de Publicitat, Relacions Públiques i Màrqueting a Blanquerna — Universitat Ramon Llull).

## Característiques principals
- **Roda Editorial Interactiva (inspirada en la referència de Pinterest)**: Carrusel en arc semicircular al hero amb física fluida per roda del ratolí, arrossegament, botons o clic directe.
- **Trilingüe instantani (`CAT` / `ES` / `EN`)**: Canvi d'idioma en temps real a tota la web, fitxes de projectes i CV.
- **Portafoli amb doble vista i Casos d'Estudi**: Vista visual i vista d'índex numerat; cada projecte s'obre en una fitxa editorial completa (*El repte, Insight, Estratègia, Galeria d'entregables amb Lightbox i Resultats*).
- **CV interactiu i exportable a PDF**: Filtre per *Experiència / Formació*, vista document A4 i botó directe per descarregar/imprimir en PDF.
- **Gestor Ràpid integrat**: Permet pujar imatges, editar dades de contacte o afegir nous projectes directament des del navegador i exportar el JSON.

## Com personalitzar el contingut permanentment
1. **Imatges i CV**: Desa les imatges reals (ex. `carla.jpg`, `campanya-1.jpg`) dins de `public/images/` i un PDF opcional a `public/cv-carla.pdf`.
2. **Dades**: Edita el fitxer `src/data/portfolio.ts` per actualitzar:
   - `profile` (correu, telèfon, LinkedIn, foto `portraitImage: '/images/carla.jpg'`, `cvPdfUrl: '/cv-carla.pdf'`, biografia).
   - `projects` (afegeix o substitueix els projectes existents).
   - `timeline`, `languages`, `tools`, `competencies`.

## Com executar en local
```bash
npm install
npm run dev
```

## Com publicar a Vercel
Aquest projecte ja inclou `vercel.json` i és compatible amb el preset automàtic de **Vite** a Vercel:
- **Opció A (GitHub + Vercel)**: Puja la carpeta `carla-gasco-portfolio` a un repositori de GitHub, importa'l a [vercel.com](https://vercel.com) i prem **Deploy** (Build Command: `npm run build`, Output Directory: `dist`).
- **Opció B (Vercel CLI)**:
  ```bash
  npx vercel
  ```
