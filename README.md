# CV web · Alexandre Colombel

CV en ligne et vitrine de projets, en Angular 21 (standalone, zoneless, signals). Bilingue FR / EN, avec un CV PDF généré à la volée depuis les mêmes données.

**CV en ligne : https://bari77.github.io/curiculumvitae/**

## Modifier le contenu

Tout le contenu est dans **`public/data/cv.json`** : profil, parcours, compétences, projets, langues, technos (libellé, icône, couleur). Les textes ont une version `fr` et `en`. Le site et le PDF lisent ce même fichier, rien à maintenir en double.

- Photo : `public/photo.jpg`
- Captures de projets : voir `public/projects/README.md`
- Icônes de technos : `public/tech/<icon>.svg` (issues de [devicon](https://devicon.dev)), référencées par `techs.<id>.icon`

## Présentation des projets (3 niveaux)

Une seconde vue, `#presentation-basique`, `#presentation-moyen` ou `#presentation-tech`, présente les projets avec un niveau d'explication choisi en en-tête : grand public, initié ou tech. Chaque lien ouvre directement la bonne version, à partager selon l'interlocuteur. On y accède depuis la section Projets du CV et depuis le bouton « En savoir plus » de chaque carte.

Les textes sont dans **`public/data/showcase.json`** (un `intro` et des `features` par niveau, plus `facts` et `impressive` optionnels). Nom, liens, technos et captures sont repris de `cv.json` par `id`.

## Architecture

Même découpage que GamersCommunity : **composant → store → service**.

```
src/app
├── core
│   ├── i18n            LocaleStore (langue courante, libellés UI)
│   ├── navigation      ViewStore (vue CV / présentation et niveau, synchronisés avec le hash)
│   └── layout          header, footer
├── features
│   ├── cv
│   │   ├── models      types du cv.json
│   │   ├── services    CvService : lecture de cv.json
│   │   ├── stores      CvStore (resource + computed), filtres parcours / projets
│   │   └── components  hero, about, timeline, skills, projects, project-card, contact
│   ├── showcase        page de présentation par niveau (models, services, stores, components)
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
