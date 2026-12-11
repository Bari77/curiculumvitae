# Captures d'écran des projets

Un dossier par projet, nommé par son `id` dans `public/data/cv.json` :

```
public/projects/gamerscommunity/1.png
public/projects/gamerscommunity/2.png
public/projects/kertapp/1.png
```

Puis référencer les fichiers dans `cv.json`, dans l'ordre d'affichage :

```json
"screenshots": ["projects/gamerscommunity/1.png", "projects/gamerscommunity/2.png"]
```

Format conseillé : PNG ou WebP, 1600 × 1000 (16:10). Le projet phare s'affiche en 21:8 sur grand écran, le haut de l'image est conservé.
