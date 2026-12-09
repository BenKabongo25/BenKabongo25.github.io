# benkabongo25.github.io

Site personnel de **Ben Kabongo**, doctorant à Sorbonne Université (équipe MLIA, ISIR).

Le site est **statique** (HTML, CSS, JavaScript), sans dépendance ni compilation. **Tout le contenu se trouve dans un seul fichier : `data/content.js`.** Il est bilingue (anglais par défaut, français via le bouton FR/EN), dispose d'un mode clair et d'un mode sombre, et s'adapte aux ordinateurs, tablettes et téléphones.

---

## 1. Mettre le site en ligne (une seule fois)

1. Sur GitHub, créez un dépôt **public** nommé exactement **`BenKabongo25.github.io`**.
2. Dans ce dossier, lancez :

   ```bash
   git init -b main
   git add .
   git commit -m "Initial website"
   git remote add origin https://github.com/BenKabongo25/BenKabongo25.github.io.git
   git push -u origin main
   ```

3. Sur GitHub : **Settings → Pages → Source : Deploy from a branch**, branche **`main`**, dossier **`/ (root)`**.
4. Une minute plus tard, le site est en ligne sur **https://benkabongo25.github.io**.

Après chaque modification :

```bash
git add . && git commit -m "Update content" && git push
```

> Le fichier `.gitignore` empêche de publier les fichiers personnels déposés à la racine du dossier (PDF, photos HEIC/JPG d'origine). Seules les images placées dans `assets/img/` sont publiées.

---

## 2. Les pages

| Page | Fichier | Contenu (dans `data/content.js`) |
| --- | --- | --- |
| Accueil | `index.html` | `about`, `interests`, `projects`, `news` |
| Publications | `publications.html` | `publications` |
| Jeux de données | `datasets.html` | `datasets` |
| Thèse | `thesis.html` | `thesis` |
| Expérience | `experience.html` | `experience`, `teaching` |
| Formation | `education.html` | `education`, `honors` |
| Exposés | `talks.html` | `talks` |

Les fichiers `.html` sont de simples gabarits identiques : **vous n'avez pas à les modifier**. La colonne de profil (photo, contact, liens) et la barre de navigation sont communes à toutes les pages.

---

## 3. Règles d'écriture dans `content.js`

- **Deux langues** : un texte s'écrit soit `"Texte identique dans les deux langues"`, soit `{ en: "English text", fr: "Texte français" }`. S'il manque la version française, l'anglais est utilisé.
- Chaque élément est un bloc `{ ... }`. Pour en ajouter un, **copiez un bloc existant**, collez-le et modifiez-le.
- **Une virgule** entre deux blocs.
- Dans un texte, écrivez `\"` pour un guillemet. Les apostrophes `'` ne posent pas de problème.
- HTML simple autorisé : `<b>gras</b>`, `<i>italique</i>`, `<a href=\"https://...\">lien</a>`.
- **Une liste vide `[]` masque sa section.**
- Si la page reste vide après une modification, il manque presque toujours une virgule ou un guillemet ; un bandeau rouge le signale.

---

## 4. Recettes courantes

### Ajouter une actualité (accueil)

En haut de la liste `news` (les plus récentes d'abord) :

```js
{
  date: "2027-03",
  text: {
    en: "<i>Paper title</i> accepted at SIGIR 2027.",
    fr: "<i>Paper title</i> accepté à SIGIR 2027.",
  },
},
```

`date` accepte `"2027"`, `"2027-03"` ou `"2027-03-15"`. Les 5 plus récentes sont visibles ; les autres sont derrière un bouton.

### Ajouter une publication

Dans `publications` :

```js
{
  id: "kabongo2027xyz",                // unique ; sert aussi de clé BibTeX
  selected: true,                      // true = visible dans l'onglet « Selected »
  image: "assets/img/papers/xyz.png",  // figure affichée à côté (facultatif)
  caption: { en: "...", fr: "..." },   // légende de la figure (facultatif)
  year: 2027,
  type: "conference",                  // conference | workshop | journal | preprint | national
  title: "Titre exact de l'article",
  authors: ["Ben Kabongo", "Co-Auteur", "Vincent Guigue"],
  venue: "SIGIR 2027",                 // nom court
  venueFull: "Proceedings of ...",     // nom complet
  venueUrl: "https://...",             // site de la conférence (facultatif)
  location: "Ville, Pays",             // facultatif
  pages: "1–10",                       // facultatif
  publisher: "ACM",                    // facultatif
  award: { en: "Best Paper Award", fr: "Prix du meilleur article" }, // facultatif
  lang: "fr",                          // facultatif : article rédigé en français
  summary: { en: "One factual sentence.", fr: "Une phrase factuelle." },
  abstract: "Résumé complet (dépliable).",
  links: {
    pdf: "...", arxiv: "...", doi: "...", hal: "...",
    code: "https://github.com/...",                    // bouton « Code »
    data: "https://huggingface.co/datasets/...",       // bouton « Dataset »
    slides: "...", poster: "...", video: "...", project: "...",
  },
  bibtype: "inproceedings",            // inproceedings | article | misc (préprint arXiv)
},
```

- **Figures** : placez l'image dans `assets/img/papers/`. Les versions HTML d'arXiv (`https://arxiv.org/html/<identifiant>`) permettent de récupérer facilement les figures d'un article. Un clic sur la figure l'agrandit.
- Votre nom est mis en gras automatiquement ; le compteur, les filtres, la recherche et le bouton **Cite** (BibTeX) sont générés automatiquement.
- Quand un préprint est accepté : changez `type`, `venue`, `venueFull` et `bibtype`, puis ajoutez `doi`.

### Ajouter un jeu de données

Dans `datasets` :

```js
{
  title: "nom-du-depot",                                    // identifiant Hugging Face
  name: { en: "Readable name", fr: "Nom lisible" },
  url: "https://huggingface.co/datasets/benkabongo25/...",
  paper: "kabongo2027xyz",                                  // id de l'article associé (facultatif)
  text: { en: "...", fr: "..." },
  facts: [{ en: "4 datasets", fr: "4 jeux de données" }],   // chiffres clés (facultatif)
},
```

Pensez aussi à ajouter `data: "..."` dans les `links` de l'article associé.

### Ajouter une expérience, un enseignement ou une formation

Listes `experience`, `teaching` et `education`, du plus récent au plus ancien :

```js
{
  period: { en: "Jan 2027 – present", fr: "janv. 2027 – aujourd'hui" },
  title: { en: "...", fr: "..." },
  org: [{ label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" }],
  text: { en: "...", fr: "..." },
  tags: ["Recommender Systems", "NLP"],   // facultatif
  highlight: true,                        // facultatif : point doré (mise en avant)
},
```

Pour `teaching`, remplacez `text` par une liste `items`.

### Ajouter un exposé (avec photos)

Dans `talks` :

```js
{
  date: "2027-06",
  title: "Titre de l'exposé",
  where: "Conférence, Ville",
  links: { slides: "...", paper: "...", event: "..." },
  photos: [{ src: "assets/img/talks/photo.jpg", alt: { en: "...", fr: "..." } }],
},
```

Avant d'ajouter une photo de téléphone, convertissez-la en JPG et réduisez-la (environ 1600 px de large). Cela supprime aussi les métadonnées, dont la localisation GPS. Sur Mac :

```bash
sips -s format jpeg -Z 1600 IMG_1234.HEIC --out assets/img/talks/ma-photo.jpg
```

### Prix et bourses

Dans `honors`. L'icône se choisit avec `icon: "trophy"`, `"star"` ou `"medal"`.

### Liens de la colonne de gauche

Dans `links`, regroupés par catégorie (`Research`, `Code & data`, `Social`). Icônes disponibles : `scholar`, `semanticscholar`, `hal`, `thesis`, `dblp`, `orcid`, `github`, `huggingface`, `linkedin`, `x`.

**Google Scholar** : le lien actuel pointe vers une recherche par nom. Remplacez-le par l'URL de votre profil (celle qui contient `user=...`).

### Photo et CV

- Photo : mettez l'image dans `assets/img/` (carrée, environ 600 × 600 px), puis `photo: "assets/img/photo.jpg"` dans `profile`. Mettez aussi à jour `og:image` dans les fichiers `.html` (aperçu sur les réseaux sociaux).
- CV : mettez le PDF dans `assets/cv/`, puis `cv: "assets/cv/Ben_Kabongo_CV.pdf"` dans `profile`. Un bouton « CV » apparaît alors.

### Textes de l'interface

Les libellés des boutons et des titres (« Get in touch », « Selected », « Thesis », etc.) se trouvent dans le dictionnaire `UI` en haut de `assets/js/main.js`, en anglais et en français.

### Couleurs

En haut de `assets/css/style.css` : le bloc `[data-theme="light"]` définit le thème clair, le bloc `[data-theme="dark"]` le thème sombre. Variables principales : `--accent` (liens, badges) et `--gold` (prix, mises en avant).

---

## 5. Prévisualiser en local

```bash
python3 -m http.server 8000
```

Puis ouvrez http://localhost:8000.

---

## 6. Structure

```
.
├── index.html, publications.html, …   Gabarits des pages (identiques)
├── data/content.js                     ★ Tout le contenu du site
├── assets/
│   ├── css/style.css                   Design (couleurs, typographie, mises en page)
│   ├── js/main.js                      Affichage, langues, filtres, BibTeX
│   └── img/
│       ├── papers/                     Figures des articles
│       ├── talks/                      Photos des exposés
│       └── favicon.svg                 Icône de l'onglet
└── .nojekyll                           Fait servir les fichiers tels quels par GitHub Pages
```
