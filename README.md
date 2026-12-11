# CV web · Alexandre Colombel

CV en ligne et vitrine de projets, en Angular 21 (standalone, zoneless, signals). Bilingue FR / EN, avec un CV PDF généré à la volée depuis les mêmes données.

## Modifier le contenu

Tout le contenu est dans **`public/data/cv.json`** : profil, parcours, compétences, projets, langues, technos (libellé, icône, couleur). Les textes ont une version `fr` et `en`. Le site et le PDF lisent ce même fichier, rien à maintenir en double.

- Photo : `public/photo.jpg`
- Captures de projets : voir `public/projects/README.md`
- Icônes de technos : `public/tech/<icon>.svg` (issues de [devicon](https://devicon.dev)), référencées par `techs.<id>.icon`

## Architecture

Même découpage que GamersCommunity : **composant → store → service**.

```
src/app
├── core
│   ├── i18n            LocaleStore (langue courante, libellés UI)
│   └── layout          header, footer
├── features
│   ├── cv
│   │   ├── models      types du cv.json
│   │   ├── services    CvService : lecture de cv.json
│   │   ├── stores      CvStore (resource + computed), filtres parcours / projets
│   │   └── components  hero, about, timeline, skills, projects, project-card, contact
│   └── cv-pdf
│       ├── services    CvPdfService : construit le PDF (pdfmake, chargé à la demande)
│       └── stores      CvPdfStore : état de génération
└── shared              icon, tech-badge, utils
```

Les composants ne lisent que des stores ; les stores exposent des signaux en lecture (`computed`) et gardent leurs `signal` modifiables privés (`$x`).

## Développement

```bash
npm install
npm start          # http://localhost:4200
npm run build      # dist/curiculumvitae/browser
```

## Déploiement

Chaque push sur `main` déclenche `.github/workflows/deploy.yml`, qui build et publie sur GitHub Pages. À activer une fois dans le dépôt : **Settings → Pages → Source : GitHub Actions**. Le site utilise des chemins relatifs (`<base href="./">`), il fonctionne quel que soit le nom du dépôt.
