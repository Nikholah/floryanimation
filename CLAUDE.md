# CLAUDE.md — Site Flory Animation

Document de référence pour toutes les sessions de travail sur ce dépôt.
Dernière mise à jour : 2026-12-09 (domaine floryanimation.com acheté et en ligne ; clé Web3Forms renseignée ; directrice de la publication).

---

## 0. Contexte projet

- **Client** : Flory Animation, compagnie familiale fondée par **Flory Anne**, magicienne (fille de magiciens, formée au cirque auprès d'Annie Fratellini et des professeurs du Cirque de Pékin).
- **Univers** : magie, jonglerie, bulles de savon. Personnage inspiré des dessins animés et de l'élégance rétro des années 50. Ton poétique et féerique.
- **Prestations actuelles** (liste fournie par la cliente le 2026-11-05, elle remplace toutes les anciennes ; tous les tarifs restent « sur demande », décision ferme). Durées et publics **non communiqués** sauf mention contraire : ne rien inventer.
  | Catégorie | Prestation | Infos connues | Visuel | Ancre (`spectacles.html#…`) |
  |---|---|---|---|---|
  | Spectacles | « Bubble Magic Show » | ambiance Cabaret | `BUBBLE_MAGIC_SHOW.jpg` | `bubble-magic-show` |
  | Spectacles | « La Valise » | ambiance Poétique | `LA_VALISE.png` | `la-valise` |
  | Spectacles thématiques (`#spectacles-thematiques`) | Carnaval (« Le Carnaval de Nani ») | — | `AFFICHE_CARNAVAL_DE_NANI.jpg` | `carnaval` |
  | Spectacles thématiques | **deux fiches séparées depuis le 2026-11-23** : « Nani la Lutine » et « Bulles de Noël » (tag « Spectacle de Noël ») | — | une affiche chacune (`AFFICHE_NOEL_NANI_LA_LUTINE.png`, `AFFICHE_NOEL_BULLES_DE_NOEL.png`) | `spectacle-noel` (Nani la Lutine, ancre du menu), `bulles-de-noel` |
  | Animation déambulation extérieur | Le Jardin des Bulles | en extérieur | `JARDIN_DES_BULLES_CHARIOT.jpg` (photo du chariot) | `jardin-des-bulles` |
  | Atelier | L'Atelier « Bulles de Savon » | à partir de 6 ans, **durée 1 heure, 12 participants maximum** (d'après l'affiche fournie le 2026-11-05) | `AFFICHE_ATELIER_BULLES_DE_SAVON.jpg` | `atelier-bulles` |
  | Mariage | « L'art et l'émotion au cœur de votre mariage » : formules **Instant Précieux** (bulles pendant la séance photo), **Éclat de Bulles** (pendant le vin d'honneur), **Prestige** (« Entre Toi et Moi », spectacle féerique de bulles de savon ; ⚠️ le flyer l'appelle « Magic Bubble Show », voir questions ouvertes) | cible particuliers | `MARIAGE_FLYER_FORMULES.png` (flyer « Sublimez votre mariage », affiché à côté de l'accroche, agrandissable) | `mariage`, `mariage-instant-precieux`, `mariage-eclat-de-bulles`, `mariage-prestige` |
  | Dans ma bulle | Vivre une expérience unique et éphémère : être dans une bulle géante | — | `DANS_MA_BULLE.jpg` | `dans-ma-bulle` |
- **Anciennes prestations supprimées le 2026-11-05** : L'atelier magique, Nani la Lutine Magicienne (ancienne fiche), Cabaret « Étincelle magique », Bar à Bulles, ancien Atelier Bulles (dès 4 ans), ainsi que les mascottes.
- **Textes provisoires** : les textes descriptifs des prestations et des formules Mariage sont **les textes de la cliente depuis le 2026-11-23** (« Modification Texte Site internet.pdf » ; corrections mineures : « où trônent », virgules, « À vivre »). Restent provisoires : les encadrés des informations pratiques, `devis.ts` et toute la version anglaise. Depuis le passage au bilingue, **les textes ne sont plus dans les pages mais dans `src/i18n/`** : `prestations.ts` (cartes, Mariage, informations pratiques), `home.ts` (bio : **texte définitif fourni par la cliente le 2026-11-08**, en français et en anglais ; la version anglaise est à faire vérifier de son côté), `devis.ts` ; les pages légales (`mentions-legales.astro`, `confidentialite.astro` et leurs versions `en/`) sont des modèles balisés `<!-- TEXTE PROVISOIRE -->`. **Toute la version anglaise est une première traduction à faire relire** par une personne anglophone. Infos manquantes : commentaires `TODO`. Chercher `TEXTE PROVISOIRE`, `TEXTE MODIFIÉ` et `TODO` pour les retrouver.
- **Cibles** : collectivités (écoles, mairies, centres culturels, centres de loisirs), événementiel (soirées d'entreprise, arbres de Noël des CSE), particuliers (mariages, anniversaires).
- **Zone d'intervention : France entière et international.** Le site doit donc être **bilingue français / anglais** (voir §6, décision D1).
- **Objectif n°1** : générer des **demandes de devis et des réservations**.
- **Action attendue** : appeler le **06 67 78 54 19** (`tel:+33667785419`, à l'international `+33 6 67 78 54 19`), écrire à **floryanimation@free.fr** (adresse de réception vérifiée), ou remplir le **formulaire de devis** (`devis.html`, Web3Forms : clé renseignée le 2026-12-09, compte Web3Forms floryanimation@free.fr, formulaire « Site Flory Animation »). Instagram : [@floryanimation](https://www.instagram.com/floryanimation/). YouTube : [@amzell2790](https://www.youtube.com/@amzell2790) (ajouté le 2026-11-08 : bloc Contact, pied de page, mentions légales et JSON-LD `sameAs`, via `YOUTUBE_URL` dans `src/lib/contact.ts`).
- **Informations pratiques validées** (à afficher sur le site et dans la fiche technique) :
  - temps de montage : **1 h 30** ;
  - jauge : **ne plus mentionner de nombre de spectateurs** (demande de la cliente, 2026-11-06 ; les 600 spectateurs ont été retirés du site) ;
  - **sonorisation et lumières fournies selon la taille du spectacle** (l'électricité n'est plus mentionnée, demande de la cliente du 2026-11-23) ; détails réglés au moment du devis ;
  - en extérieur : **pas besoin d'électricité** ;
  - facturation : **sur facture** (rester sobre sur l'administratif, ne pas détailler).
- **Informations légales** (vérifiées le 2026-11-05 dans l'annuaire des entreprises, recherche-entreprises.api.gouv.fr) : **FLORY ANIMATION, association déclarée** (catégorie juridique 9220), activité « arts du spectacle vivant » (90.01Z), **SIRET 822 373 395 00018** (le numéro communiqué au départ, à 13 chiffres, était incomplet), siège à **Saint-Étienne (42000)**, active. Valeurs centralisées dans `src/lib/legal.ts`. **Directrice de la publication : Anne Marie Zellag** (communiquée le 2026-12-09). Reste à fournir, si elle le souhaite : l'adresse complète du siège.
- **Maintenance** : le site est monté et maintenu par Nicolas (à l'aise avec Git, Node.js et l'outillage front).

---

## 1. Vue d'ensemble technique

### Stack (depuis le 2026-11-05)
- **Astro 7** (site 100 % statique, `output: static`), TypeScript pour les scripts, CSS natif. Polices via l'API `fonts` d'Astro : Parisienne, Playfair Display et Lato téléchargées depuis Fontsource au build ; **Fraunces** (nom « Flory Animation ») en fichier local `src/assets/fonts/fraunces-latin-full-normal.woff2` (version variable complète, licence OFL dans `FRAUNCES-OFL.txt`) ; toutes servies par le site, aucune requête vers Google chez le visiteur ; le build a donc besoin d'Internet). Seule dépendance : `astro` (avec `sharp` pour les images).
- **Node.js ≥ 22.23.4** (installé en local : Node 26 LTS, dans `C:\Program Files\nodejs`).
- Migration faite **à l'identique** : même rendu, mêmes URL françaises (`/index.html`, `/spectacles.html`… grâce à `build.format: 'preserve'`, qui produit aussi `en/index.html`), mêmes ancres. Seules différences voulues : images optimisées en WebP avec `srcset` et lazy loading, favicon de 64 px, code mort supprimé, styles inline remplacés par des classes, `onclick` remplacés par des écouteurs, boutons du carrousel et de la lightbox avec `aria-label`, ordre du menu déroulant harmonisé.
- **Site bilingue FR / EN** (depuis le 2026-11-05) : français à la racine, anglais sous `/en/` (`en/`, `en/shows.html`, `en/quote.html`, `en/review.html`, `en/legal-notice.html`, `en/privacy.html`). Chaque page a ses balises `hreflang` (fr, en, x-default = fr) et un bouton de langue (« EN » / « FR ») qui mène à la page équivalente. Routes et libellés communs : `src/i18n/ui.ts` (`ROUTES`, `pageUrl(page, lang, ancre)`, `UI`).

### Structure du dépôt
```
floryanimation/
├── astro.config.mjs        # site/base via SITE_URL et BASE_PATH, build.format 'preserve', i18n fr/en
├── package.json            # scripts dev / build / preview / deploy:nas
├── src/
│   ├── layouts/Base.astro  # <head> : title, description, canonical, hreflang, favicons, Open Graph (image 1200×630 générée), JSON-LD ; Header, Footer, boutons flottants ; props lang, page, schema
│   ├── components/         # Header.astro (menu, sélecteur de langue, téléphone), Footer.astro, FloatingButtons.astro (retour en haut, barre d'action mobile ; bouton Instagram flottant retiré le 2026-11-08, Instagram reste dans Contact et le pied de page),
│   │                       # Prestation.astro (carte de prestation), ContactSection.astro (bloc Contact de l'accueil et des prestations)
│   ├── views/              # Home.astro, Prestations.astro, Devis.astro, Avis.astro : contenu des pages, commun aux deux langues (prop lang)
│   ├── pages/              # index.astro, spectacles.astro, devis.astro, avis.astro (une ligne : <Vue lang="fr" />), mentions-legales.astro, confidentialite.astro
│   │   └── en/             # index.astro, shows.astro, quote.astro, review.astro (<Vue lang="en" />), legal-notice.astro, privacy.astro
│   │                       # + robots.txt.ts et sitemap.xml.ts : générés au build à partir de SITE_URL, BASE_PATH et ROUTES
│   ├── i18n/               # ui.ts (langues, routes, pageUrl, libellés communs), home.ts, prestations.ts, devis.ts, avis.ts (textes FR et EN ; avis.ts contient aussi TEMOIGNAGES)
│   ├── styles/             # global.css (commun, dont le pied de page), index.css, spectacles.css, devis.css, legal.css
│   ├── scripts/common.ts   # défilement fluide, ombre navbar, retour en haut, menu burger et sous-menu (ouverture/fermeture, Échap)
│   ├── scripts/form.ts     # setupForm() : envoi Web3Forms commun aux formulaires Devis et Avis (messages en data-*, repli email si pas de clé)
│   ├── lib/url.ts          # url('chemin') : préfixe avec le base (utilisé par pageUrl)
│   ├── lib/legal.ts        # dénomination, forme, SIRET, siège, directeur de publication, hébergeur (mentions légales, confidentialité)
│   ├── lib/schema.ts       # données structurées JSON-LD : PerformingGroup (accueil), + liste des prestations (page Prestations)
│   ├── lib/contact.ts      # téléphone, email, Instagram, YouTube, clé Web3Forms, GOOGLE_REVIEW_URL, PRESTATIONS_DEVIS (id + libellés FR/EN), devisHref(id, lang) => devis.html?prestation=<id>
│   └── assets/img/         # images sources, optimisées au build ; assets/fonts/ : Fraunces (fichier local + licence OFL)
├── public/                 # copié tel quel : favicon.svg (source), favicon-32.png et apple-touch-icon.png (générés depuis le SVG avec sharp)
├── scripts/deploy-nas.mjs  # npm run deploy:nas : build + copie miroir de dist/ sur le NAS Synology (réseau local)
├── deploy-nas.config.example.json  # modèle de réglages du NAS (à copier en deploy-nas.config.json, non versionné)
├── .github/workflows/deploy.yml   # build + déploiement GitHub Pages
├── .claude/launch.json     # serveurs astro-preview / astro-dev pour l'aperçu dans Claude
├── .gitignore              # node_modules, dist, .astro, .idea, réglages locaux
└── CLAUDE.md
```

### Images (sources dans `src/assets/img/`)
| Fichier | Poids | Dimensions | Usage |
|---|---|---|---|
| `FOND_DECOR_FLORY_ANIMATION.jpg` | 1,6 Mo | 2000×1414 | bannière de l'accueil + section À propos. Le nom « Flory Animation » est écrit dans l'image. Reçue sous le nom `01_DECOR_FEERIQUE_FORET_OUVERTURE_OK.pdf`, mais c'était un JPEG : renommée |
| `BUBBLE_MAGIC_SHOW.jpg` | 2,3 Mo | 2592×2452 | prestation Bubble Magic Show |
| `LA_VALISE.png` | 2,2 Mo | 1086×1448 | prestation La Valise |
| `AFFICHE_CARNAVAL_DE_NANI.jpg` | 550 Ko | 1024×1536 | spectacle thématique Carnaval |
| `AFFICHE_NOEL_NANI_LA_LUTINE.png`, `AFFICHE_NOEL_BULLES_DE_NOEL.png` | 1,8 et 1,7 Mo | 1024×1536, 843×1264 | spectacle thématique Noël (les deux affiches) |
| `DANS_MA_BULLE.jpg` | 490 Ko | 1728×3072 | prestation Dans ma bulle |
| `JARDIN_DES_BULLES_CHARIOT.jpg` | 356 Ko | 1231×848 | Jardin des Bulles : Flory Anne et le chariot décoré dans un champ de fleurs |
| `AFFICHE_ATELIER_BULLES_DE_SAVON.jpg` | 336 Ko | 768×1210 | Atelier Bulles de Savon (affiche : public, durée, participants) |
| `MARIAGE_FLYER_FORMULES.png` | 2,2 Mo | 1024×1403 | section Mariage : flyer des 3 formules (lightbox au clic) |
| `FLORY_ANIMATION_FAMILLE.jpg` | 211 Ko | 864×1152 | À propos : portrait illustré de l'équipe familiale, **en petit (200 px), centré à la fin du texte**. La photo décor reste en haut de la section : la cliente veut que l'on voie d'abord l'univers, pas les visages |

Les poids indiqués sont ceux des sources : Astro les convertit en WebP redimensionnés au build.

Fichiers supprimés le 2026-11-05 (récupérables via l'historique Git, par exemple `git checkout a99ee47 -- img/photo_cabaret.jpg`) : `BULLE_SAVON_TABLE_LUMINEUSE.jpg` et `les_bulles.jpeg` (anciennes photos remplacées par le chariot et l'affiche de l'Atelier), `FLORY_ANNE.jpg` (ancien favicon, remplacé par `public/favicon.svg`), `public/robot.txt` et `public/sitemap.xml` (remplacés par des fichiers générés), anciennes images de prestations et de l'accueil (`SPECTACLE_ENFANTS_AVEC_NOUNOURS1.jpeg`, `noel.jpeg`, `noel2.jpeg`, `CABARET.jpeg`, `famille.jpg`, `theatre-curtain.svg`), photos des mascottes (`LA_LICORNE`, `LA_POULE`, `LE_CLOWN`, `NOUNOURS`, `SAPIN_DE_NOEL`), `theatre.jpg` (4,9 Mo), `IMG_20220204_190840.jpg`, `Magie.jpg`, `FLORY_ANIMATION_L_ATELIER_MAGIQUE_1.jpg`, `LE_LAPIN.jpg`, `duo.jpeg`, `photoNoel.jpg`, `photo_cabaret.jpg`, `description/rideau theatre.webp`. `.idea/` et `.claude/settings.local.json` ne sont plus suivis par Git.

### Lancer le site en local
```bash
npm install
```
```bash
npm run dev
```
Serveur de développement sur http://localhost:4321 (rechargement à chaud).
```bash
npm run build
```
Génère `dist/`. Puis `npm run preview` pour servir ce build.
- Sous **Git Bash**, préfixer les variables de chemin avec `MSYS_NO_PATHCONV=1` (sinon `/floryanimation` est converti en chemin Windows), par exemple : `MSYS_NO_PATHCONV=1 SITE_URL=https://nikholah.github.io BASE_PATH=/floryanimation npm run build`.
- Si `node` est introuvable dans un terminal ouvert avant l'installation, ajouter `C:\Program Files\nodejs` au `PATH` ou rouvrir le terminal.

### Déploiement et domaine
- **Branche de travail : `v2`.** Dépôt GitHub `Nikholah/floryanimation`, actuellement servi par GitHub Pages (`https://nikholah.github.io/floryanimation/`).
- **GitHub Pages via GitHub Actions** (`.github/workflows/deploy.yml`) : à chaque push sur `main`, build avec `SITE_URL=https://nikholah.github.io` et `BASE_PATH=/floryanimation`, puis déploiement.
- ⚠️ **Avant de fusionner `v2` dans `main`** : dans GitHub, Settings > Pages > Source, choisir **« GitHub Actions »**. Sinon GitHub Pages continuera de servir la racine de `main`, qui ne contient plus de `index.html` : le site serait cassé.
- Liens internes : toujours passer par `pageUrl(page, lang, ancre)` (`src/i18n/ui.ts`), qui s'appuie sur `url()` (`src/lib/url.ts`) ; les images par `astro:assets` ; les `url()` CSS en chemin relatif vers `src/assets`. Le site fonctionne ainsi à la racine (Cloudflare) comme sous `/floryanimation/` (GitHub Pages).
- **Cloudflare Workers (décision du 2026-12-08, hébergement retenu car gratuit et autorisé pour un usage commercial)** : dépôt connecté par Nicolas, site en ligne sur https://floryanimation.nikholahlyfoung.workers.dev/ (Workers Builds, Worker « floryanimation »). Configuration dans `wrangler.jsonc` (site statique servi depuis `dist/`, `html_handling: auto-trailing-slash`, `not_found_handling: 404-page`, donc `src/pages/404.astro` est indispensable) ; Node fixé par `.node-version` (24). Pendant un build Cloudflare (`WORKERS_CI=1`, ou `CF_PAGES=1`, ou `CLOUDFLARE=1` en local), exposé en `import.meta.env.CLOUDFLARE` par `astro.config.mjs` : `url()` retire l'extension `.html` (Cloudflare redirige `/spectacles.html` vers `/spectacles` en 307) et `HEBERGEUR` passe à Cloudflare. Tant que le domaine n'est pas branché, définir `SITE_URL` dans les variables de build du Worker (adresse `workers.dev`), sinon les URL canoniques visent un domaine qui ne répond pas. Test local : `CLOUDFLARE=1 npm run build` puis `npx wrangler dev`.
- **Domaine `floryanimation.com`** : **acheté par Nicolas le 2026-12-09 et en ligne** (https://floryanimation.com/ répond via Cloudflare). Le site vise déjà ce domaine par défaut (`astro.config.mjs`) : retirer toute variable `SITE_URL` des réglages de build du Worker. Réglages Cloudflare faits le 2026-12-09 et vérifiés : **Always Use HTTPS** (http → https en 301) et `www` (enregistrement DNS proxifié + règle de redirection 301 `https://www.*` → `https://${1}`, chaîne de requête conservée). Restent à faire : mettre l'URL du site à jour dans les réglages du formulaire Web3Forms, faire un envoi de test des formulaires. **Google Search Console** : propriété de type Domaine `floryanimation.com` validée par DNS (enregistrement TXT créé via l'intégration Cloudflare) et `sitemap.xml` envoyé le 2026-12-09 (« Opération effectuée », 12 pages découvertes).
  - Si l'hébergement passe sur **Cloudflare Pages** : build Astro natif, déploiement à chaque push, HTTPS, mais **25 Mio maximum par fichier** (à respecter pour les vidéos).
  - Le site reste conçu **100 % statique** pour rester portable (GitHub Pages ou Cloudflare Pages), même si Cloudflare permettrait des fonctions serveur.
- En attendant le domaine : les URL canoniques, Open Graph, `sitemap.xml` et `robots.txt` cibleront `https://floryanimation.com/`. On les écrit dès maintenant pour ce domaine (une seule valeur à changer si besoin, centralisée dans la config Astro).

### NAS Synology (réseau local, depuis le 2026-11-10)
- **Décision D9** : le site est aussi hébergé sur le NAS Synology de Nicolas, **en réseau local uniquement** (pas d'ouverture de port, pas de tunnel). La mise en ligne publique reste à décider quand le domaine sera libéré (GitHub Pages, Cloudflare, ou NAS exposé via un tunnel Cloudflare).
- **Côté NAS (une seule fois)** : installer **Web Station** (Centre de paquets ; il crée le dossier partagé `web`), créer le dossier `web/floryanimation` (vide), puis dans Web Station > Portail Web > Créer : service **Static website** (aucun PHP nécessaire), type **basé sur le port** (par exemple HTTP 8080), racine du document `web/floryanimation`. Le site est alors servi à la racine sur `http://<NAS>:8080/` (d'où `basePath: "/"`). Variante sans portail : servir le dossier sous `http://<NAS>/floryanimation/` et mettre `basePath: "/floryanimation"`.
- **Côté PC (une seule fois)** : vérifier que `\\<NAS>\web\floryanimation` s'ouvre dans l'Explorateur (identifiants DSM d'un compte qui a le droit d'écriture sur `web`), puis copier `deploy-nas.config.example.json` en `deploy-nas.config.json` et y mettre ce chemin (`dest`) et `basePath`. Ce fichier n'est pas versionné. Variables d'environnement possibles à la place : `NAS_DEST`, `NAS_BASE_PATH`, `NAS_SITE_URL`.
- **À chaque mise à jour** : `npm run deploy:nas`. Le script construit le site avec le bon chemin de base, copie `dist/` sur le NAS et supprime les fichiers qui n'existent plus. **Garde-fou** : il ne fait rien si le dossier cible n'est pas vide et ne contient pas le fichier témoin `.floryanimation-site` (déposé au premier déploiement) ; une erreur de chemin ne peut donc pas effacer un autre dossier du NAS. Testé le 2026-11-10 sur un dossier local (refus sans réglage, refus d'un dossier introuvable ou étranger, premier déploiement, nettoyage des fichiers périmés).
- Les URL canoniques, `sitemap.xml` et Open Graph continuent de viser `https://floryanimation.com/` (sans effet en réseau local). Les mentions légales ne changent pas tant que le site du NAS n'est pas public ; **s'il le devient**, mettre à jour `HEBERGEUR` dans `src/lib/legal.ts` (pour un auto-hébergement, l'hébergeur est la personne ou l'association qui exploite le NAS).
- Sécurité : ne jamais exposer DSM (ports 5000/5001) sur Internet ; garder DSM et Web Station à jour.

---

## 2. Points forts

1. **Contenu éditorial de qualité** : textes poétiques et évocateurs (le grenier, la malle, l'étincelle), cohérents avec l'univers.
2. **Parcours artistique très crédible** : famille de magiciens, sur scène dès 6 ans, Annie Fratellini, Cirque de Pékin. C'est la réassurance principale en l'absence d'avis clients, mais elle est enfouie dans un long texte.
3. **Vraies photos** de spectacles (pas de banque d'images).
4. **Les 3 cibles sont déjà nommées** dans le hero (Collectivité / Événementiel / Particulier).
5. **Fiches prestations structurées** : description, contenu, public, durée, format.
6. **Liens `tel:` et `mailto:` fonctionnels.**
7. **Site léger, sans dépendance, hébergement gratuit.**
8. Bases techniques correctes : `lang="fr"`, viewport, meta description sur l'accueil, ancres stables par prestation, lightbox photo.

---

## 3. Points faibles, par priorité

Légende : **CONV** conversion · **CIBLE** cibles · **DESIGN** · **MOBILE** · **PERF** · **SEO** · **A11Y** accessibilité · **CODE** · **I18N** bilinguisme.

### 🔴 Critique

| # | Axe | Problème | Où |
|---|---|---|---|
| C1 | MOBILE | ✅ *Corrigé le 2026-11-05 (étape 3).* **Aucune navigation sur mobile** : sous 768 px, `.nav-links { display: none }` sans menu burger. Le menu déroulant « Prestations » ne s'ouvre qu'au survol (`:hover`) : inutilisable au doigt et au clavier. | `index.html`, `spectacles.html` (`@media`, `.dropdown:hover`) |
| C2 | CONV | **Le test des 5 secondes échoue** : le titre « …vous invite à découvrir son univers enchanté… » ne dit ni *quoi*, ni *où*, ni *quoi faire*. Le seul bouton renvoie vers les prestations. | `index.html` hero |
| C3 | CONV | ✅ *Corrigé le 2026-11-05 (étape 2).* **Aucun appel à l'action par prestation** (pas de « Demander un devis » ni « Appeler ») ; téléphone absent du header ; contact uniquement en bas de page. | `spectacles.html` |
| C4 | CONV | ✅ *Formulaire créé le 2026-11-05 (étape 4) ; clé Web3Forms à renseigner.* **Pas de formulaire de devis.** Le `mailto:` échoue souvent sur ordinateur. | — |
| C5 | I18N | ✅ *Corrigé le 2026-11-05 (étape 8) ; traduction à faire relire.* **Site uniquement en français** alors que la zone est nationale et internationale. Un organisateur étranger ne peut ni comprendre l'offre ni la trouver sur Google. | tout |
| C6 | CONV | *Infos pratiques (étape 5) et accroches sur le parcours (étape 6) ajoutées le 2026-11-05 ; restent : avis et vidéo.* **Réassurance faible** : ni avis, ni vidéo, ni infos pratiques (montage 1 h 30, 600 spectateurs, son et lumière fournis). Le parcours de Flory Anne n'est pas mis en avant sous forme d'accroches. | — |
| C7 | légal | ✅ *Corrigé le 2026-11-05 (étape 7) ; directrice de la publication renseignée le 2026-12-09.* **Pas de pied de page ni de mentions légales** (éditeur, SIRET, hébergeur) ni de politique de confidentialité (obligatoire avec un formulaire). | — |
| C8 | CONV/SEO | ✅ *Zone rétablie le 2026-11-05 dans les informations pratiques (étape 5) ; à reprendre dans le pied de page (étape 7) et le SEO (étape 9).* **Zone d'intervention absente** : rien n'indique « partout en France et à l'international ». | — |

### 🟠 Important

| # | Axe | Problème | Où |
|---|---|---|---|
| I1 | CONV | **Saisonnalité ignorée** : on est en pleine période de réservation des arbres de Noël (CSE, écoles, mairies) et le spectacle de Noël n'est pas mis en avant sur l'accueil. | `index.html` |
| I2 | CIBLE | **Pas de parcours par cible** : les 3 blocs du hero ne sont pas cliquables et n'apportent aucun argument propre à chaque public. | `index.html` hero |
| I3 | CONV | ✅ *Formulaire d'avis ajouté le 2026-11-05 (étape 11) ; reste à créer la fiche Google Business Profile.* **Aucun moyen de laisser un avis** : le site ne sollicite pas de retours après une prestation, et il n'existe pas de fiche Google Business Profile. | — |
| I4 | SEO | ✅ *Corrigé le 2026-11-05 (étapes 8 et 9).* `spectacles.html` sans meta description ; titles sans métier ni zone ; aucune balise Open Graph ; pas de JSON-LD ; pas de `hreflang` ni de canonical. | `<head>` |
| I5 | SEO | ✅ *Corrigé (un seul h1 par page, aucun niveau sauté, pas d'émoji lu dans les titres).* **Hiérarchie des titres incorrecte** (h1 puis h3 ; prestations découpées en deux h3 ; émojis dans les titres). | les 2 pages |
| I6 | SEO | ✅ *Corrigé le 2026-11-05 (étape 9) : robots.txt et sitemap.xml générés.* `robot.txt` mal nommé ; `sitemap.xml` liste des URLs inexistantes. | racine |
| I7 | PERF | **Images non optimisées** (pas de WebP, de `loading="lazy"` ni de `width`/`height` ; `famille.jpg` 406 Ko pour une vignette de 150 px). | `img/` |
| I8 | A11Y | ✅ *Corrigé le 2026-11-08 (étape 14) : tous les textes au-dessus de 7:1.* **Contraste insuffisant** du bleu `#4a90e2` (3,3:1 sur blanc, minimum AA 4,5:1), y compris en blanc sur bleu dans la section Contact. | partout |
| I9 | DESIGN | ✅ *Charte refaite le 2026-11-08 (étape 14) ; reste la vidéo (étape 10).* **Univers visuel générique** (bleu « template », Arial, verre dépoli, rouge vif) qui ne traduit ni le rétro des années 50 ni le cabaret. Photos petites ; aucune vidéo pour donner envie de voir Flory Anne sur scène. | CSS |
| I10 | CONV | ✅ *Corrigé le 2026-11-05 (étape 6).* **Bio qui date la personne** : « devient maman en 1995, puis en 1999 » permet de déduire l'âge. Contraire à la consigne de ne pas mettre l'âge en avant (voir §6, ton). | `index.html` À propos |
| I11 | MOBILE | ✅ *Corrigé le 2026-11-05 (étapes 2 et 3).* Boutons flottants de 60 px qui masquent le contenu ; menu en 25 px qui risque de déborder entre 769 et 1 000 px ; header fixe qui masque le haut des ancres (pas de `scroll-margin-top`). | CSS |

### 🟡 Secondaire

| # | Axe | Problème |
|---|---|---|
| S1 | A11Y | Lightbox inaccessible au clavier ; croix de fermeture en `<span>` ; bouton ↑ sans `aria-label`. (Le carrousel disparaît avec les mascottes.) |
| S2 | A11Y | *En partie corrigé le 2026-11-08 : `prefers-reduced-motion`, `:focus-visible` partout, émojis retirés de la navbar, du pied de page et du bloc Contact ; reste le lien d'évitement.* Émojis lus par les lecteurs d'écran ; pas de `prefers-reduced-motion`, de lien d'évitement ni de `:focus-visible`. |
| S3 | CODE | **Duplication** d'environ 70 % du CSS et du JS commun entre les deux pages ; avec le bilinguisme, chaque modification devrait être faite 4 fois. |
| S4 | CODE | **Code mort** : styles et JS de modale (environ 250 lignes), observer `.card`, `.bubble` sur l'accueil, `theatre.jpg` en commentaire. |
| S5 | CODE | Styles inline, `</br>` invalides, ordre du menu déroulant différent selon la page. |
| S6 | DESIGN | ✅ *Corrigé le 2026-11-08 : « Tarif sur demande » en texte discret à côté du bouton.* Badge « 💰 Tarif : sur demande » en rouge vif (connotation d'alerte). |
| S7 | SEO | ✅ *Corrigé le 2026-11-05 (étape 9) : favicon SVG dédié.* Favicon = photo JPG de 92 Ko déclarée `image/png`. |

---

## 4. Recommandation sur la stack

| Option | Avantages | Inconvénients | Effort |
|---|---|---|---|
| A. Rester en HTML/CSS/JS + `css/` et `js/` partagés | Aucun outil | Header et footer dupliqués dans **chaque page et chaque langue** (4 fichiers au minimum, 10 et plus avec une page par prestation) ; images optimisées à la main ; traductions dispersées | 2-3 h, puis coûteux à chaque évolution |
| B. Eleventy | Simple, 100 % statique, i18n possible via plugin | Images et i18n à configurer soi-même | 1-2 j |
| **C. Astro** ⭐ | **Routage i18n intégré** (`/` en français, `/en/` en anglais, `hreflang`) ; composants `Header`, `Footer`, `CtaDevis` uniques ; **optimisation d'images intégrée** (WebP/AVIF, `srcset`, lazy) ; HTML statique, idéal pour le SEO ; **supporté nativement par Cloudflare Pages** et par GitHub Pages ; le HTML actuel se reprend presque tel quel | Build Node.js (sans difficulté pour Nicolas) | 1-2 j |
| D. React / Vue (SPA) | — | **Déconseillé** : SEO dégradé, JS inutile pour un site vitrine | 3-5 j |

**Recommandation mise à jour : Astro, et le faire _au début_ plutôt qu'à l'étape 12.**
Trois éléments nouveaux justifient d'avancer la migration :
1. Le **bilinguisme** double toutes les pages : en HTML pur, chaque correction (menu, footer, boutons) serait à faire en 4 endroits et plus.
2. La **migration prévue vers Cloudflare** est le bon moment pour introduire un build (Cloudflare Pages construit Astro sans configuration).
3. Le mainteneur est à l'aise avec l'outillage.

Proposition : **migration Astro à l'identique d'abord** (étape 0, sans changement visuel), puis tous les chantiers suivants directement dans Astro. La décision finale appartient à Nicolas.

Structure cible envisagée :
```
src/
├── components/   Header.astro, Footer.astro, CtaDevis.astro, PrestationCard.astro, LangSwitch.astro, VideoVertical.astro
├── layouts/      Base.astro (head, SEO, OG, hreflang, JSON-LD)
├── i18n/         fr.json, en.json (libellés d'interface)
├── content/      prestations/{fr,en}/*.md (textes de chaque prestation)
├── pages/        index.astro, spectacles.astro, devis.astro, mentions-legales.astro
│   └── en/       index.astro, shows.astro, quote.astro, legal-notice.astro
└── assets/img/   images sources (optimisées au build)
public/           robots.txt, favicon, vidéos
```

---

## 5. Plan d'action

Ordonné par impact sur les réservations rapporté à l'effort. Effort : S (moins de 2 h), M (une demi-journée à une journée), L (plus d'une journée). Branche : `v2`.

| # | Action | Résout | Effort |
|---|---|---|---|
| 0 | ✅ **Fait le 2026-11-05.** Migration Astro à l'identique : layout, Header, pages FR, images optimisées, workflow de déploiement, code mort supprimé. Rendu comparé élément par élément avec l'ancien site (positions et tailles identiques en desktop, pas de débordement en 375 px). | S3, S4, S5, I7 (en partie) | M/L |
| 1 | ✅ **Fait le 2026-11-05.** Hero : bandeau saisonnier « Noël : réservez Nani, la Lutine Magicienne » (affiché automatiquement de septembre à décembre, côté navigateur) qui renvoie vers `#spectacle-noel` ; accroche « Magie · Jonglerie · Bulles de savon » ; h1 « Spectacles de magie pour enfants, familles et événements » ; « Partout en France et à l'international » ; boutons « Demander un devis » (email prérempli via `devisHref()`, à remplacer par le formulaire à l'étape 4) et « 📞 06 67 78 54 19 » ; lien « Découvrir nos spectacles ». Le hero passe en `min-height` (le contenu n'est plus coupé en mobile), et le bouton devis est visible sans défiler en 375 px. Mascottes retirées (section, menu, CSS, JS, images). **Remplacé le jour même à la demande de la cliente** : la bannière est désormais la photo décor (sans rideaux, sans bandeau de Noël, sans accroche, sans zone ni blocs Collectivité / Événementiel / Particulier), avec « Découvrir nos prestations » au centre et deux boutons discrets « Demander un devis » et téléphone. Le h1 est conservé mais masqué visuellement (`.visually-hidden`). En mobile, la photo s'affiche en entier, avec les boutons dessous. ⚠️ « Partout en France et à l'international » n'apparaît donc plus nulle part (C8 à retraiter, par exemple dans le pied de page à l'étape 7). | C2, I1 | S |
| 2 | ✅ **Fait le 2026-11-05.** Bouton « Demander un devis » sur chaque prestation et chaque formule Mariage, avec l'objet de l'email prérempli. Téléphone en pastille dans la navbar au-delà de 1 100 px (`.nav-phone`). Jusqu'à 1 100 px, barre fixe « 📞 Appeler / Demander un devis » en bas de l'écran (`.action-bar`, dans `FloatingButtons.astro`), qui remplace le bouton Instagram flottant (Instagram reste dans Contact). Le bouton « retour en haut » est réduit à 48 px et placé au-dessus de la barre, et le `body` a un `padding-bottom` pour que la barre ne masque pas le bas de page. Le badge « Tarif : sur demande » est **conservé** (demande de la cliente) ; son style rouge sera revu à l'étape 14. | C3, I11, S6 (en partie) | S |
| 3 | ✅ **Fait le 2026-11-05.** Menu burger sous 768 px (`.nav-toggle`, `aria-expanded`, croix animée) avec panneau déroulant ; sous-menu Prestations ouvrable au toucher et au clic (bouton flèche `.dropdown-toggle`) et, sur grand écran, au survol et au clavier (`:focus-within`) ; fermeture au clic sur un lien, au clic en dehors et avec Échap (le focus revient au bouton) ; contour `:focus-visible` ; navbar sur une seule ligne de 771 à 1 100 px (liens en 19 px, sans retour à la ligne) ; `scroll-margin-top` sur toutes les ancres. Testé en 375, 800 et 1280 px, avec de vrais clics, au clavier et sur les ancres d'une page à l'autre. | C1, I11 (en partie) | S |
| 4 | ✅ **Fait le 2026-11-05, sauf la clé.** Page `devis.html` (`src/pages/devis.astro`, `src/styles/devis.css`) avec un formulaire Web3Forms : vous êtes, prestation (liste `PRESTATIONS_DEVIS`), date, lieu (ville, pays), nombre de spectateurs, âge du public, intérieur ou extérieur, nom, email, téléphone, message ; piège à robots `botcheck`, mention RGPD, message de confirmation ou d'erreur affiché sur la page (envoi en `fetch`). Tous les boutons « Demander un devis » mènent à cette page via `devisHref(libellé)`, avec la prestation présélectionnée par `?prestation=` (testé sur les 11 liens). Clé `WEB3FORMS_ACCESS_KEY` renseignée le 2026-12-09 dans `src/lib/contact.ts` (vide, l'envoi ouvrirait un email prérempli). Envoi réel à tester après déploiement (succès et erreur testés avec une réponse simulée). Version anglaise : à faire à l'étape 8. | C4 | M |
| 5 | ✅ **Fait le 2026-11-05.** Section `#infos-pratiques` en bas de la page Prestations (lien « Informations pratiques » en dernier dans le menu Prestations) : 6 encadrés (Où ? France et international ; installation 1 h 30 ; son, lumière et électricité fournis selon la taille, point au moment du devis ; pas d'électricité en extérieur ; tarifs sur demande et devis gratuit ; facturation) et un bouton « Demander un devis gratuit ». Uniquement des faits validés par la cliente ; la formulation est balisée `TEXTE PROVISOIRE`. Grille de 3 colonnes en desktop, 2 en tablette, 1 en mobile. **FAQ retirée** le même jour, car elle répétait les encadrés. N'en ajouter une que pour des questions non couvertes (délai de réservation, déplacements…), une fois les réponses de la cliente connues. Fiche technique PDF : pas faite (rien à mettre de plus pour l'instant). | C6 (en partie), C8 | S |
| 6 | ✅ **Fait le 2026-11-05, puis retiré le 2026-11-08 à la demande de la cliente** (bandeau d'accroches supprimé du site et de la maquette ; la bio est remplacée par son nouveau texte, sans la phrase « devenue maman »). Bandeau d'accroches `.atouts` entre la bannière et À propos sur l'accueil : « Née dans une famille de magiciens », « Formée auprès d'Annie Fratellini et du Cirque de Pékin », « Son et lumière fournis selon le spectacle », « Partout en France et à l'international ». 4 colonnes en desktop, 2 en tablette, 1 en mobile ; balisé `TEXTE PROVISOIRE`. Dans la bio, « devient maman en 1995, puis en 1999 » devient « devenue maman à deux reprises » (balisé `TEXTE MODIFIÉ`, à faire valider). Plus aucune année ni durée de carrière sur le site ; restent seulement des âges au moment des faits (« dès l'âge de 6 ans », « à 14 ans »), autorisés par la consigne. | C6 (en partie), I10 | S |
| 7 | ✅ **Fait le 2026-11-05, sauf 2 informations.** Pied de page commun (`Footer.astro`, dans `Base.astro`) : présentation et zone « Partout en France et à l'international », contact (téléphone, email, Instagram), navigation (Accueil, Prestations, Informations pratiques, Devis), © et liens légaux. Pages `mentions-legales.html` (éditeur, directeur de publication, hébergeur GitHub Pages, propriété intellectuelle, liens externes) et `confidentialite.html` (données du formulaire, finalité, base légale, destinataires Web3Forms et hébergeur, conservation 3 ans au plus, droits, CNIL, aucun cookie), balisées `TEXTE PROVISOIRE` (modèles, pas un avis juridique). La mention RGPD du formulaire de devis renvoie vers la politique. 116 liens internes testés sur les 5 pages. ⚠️ À compléter : durée de conservation à valider (`TODO`) ; directrice de la publication renseignée le 2026-12-09. ⚠️ À mettre à jour : hébergeur (`HEBERGEUR` dans `legal.ts`) lors du passage sur Cloudflare, et la section Cookies si on ajoute un outil d'audience ou une vidéo YouTube. Liens FR/EN : à l'étape 8. | C7, C8 | S |
| 8 | ✅ **Fait le 2026-11-05.** Version anglaise complète sous `/en/` (accueil, prestations, devis, mentions légales, confidentialité) : contenu des pages dans `src/views/` (une seule mise en page pour les deux langues), textes dans `src/i18n/`, libellés communs et routes dans `ui.ts`. Bouton de langue dans la navbar (visible aussi sur mobile, entre le logo et le burger), `hreflang` réciproques et `x-default`, `lang` correct sur `<html>`. Formulaire anglais : libellés traduits, mais **noms de champs et valeurs envoyés en français** (la cliente reçoit toujours un email en français, avec « Langue du visiteur : Anglais »). Les pages légales anglaises indiquent que la version française fait foi. Noms des spectacles et des formules Mariage gardés en français, avec une traduction entre parenthèses. Testé : 244 liens internes sur les 10 pages, présélection du devis, aucun débordement en 375 et 1 280 px, navbar sur une ligne de 775 à 1 280 px. Au passage : `build.format` passe à `'preserve'`, et l'email du bloc Contact peut désormais passer à la ligne (il débordait entre 900 et 1 020 px). ⚠️ **Traduction à faire relire** par une personne anglophone. | C5 | M/L |
| 9 | ✅ **Fait le 2026-11-05.** Titles (≤ 60 caractères) et descriptions (≤ 156) revus par page et par langue, balise `keywords` retirée (ignorée par Google) ; URL canonique ; Open Graph et Twitter Card (titre, description, image de partage 1200×630 générée depuis la photo décor, alignée en haut pour garder le nom, `og:locale` fr_FR / en_GB) ; nouveau favicon (bulles irisées et étoile dorée sur bleu nuit : `public/favicon.svg`, PNG 32 px et 180 px pour Apple) ; `robots.txt` et `sitemap.xml` générés au build (10 URL avec leurs versions FR/EN), qui suivent automatiquement le domaine ; JSON-LD `PerformingGroup` (nom, fondatrice, contact, Instagram, siège à Saint-Étienne, zone France et international, langues) sur l'accueil, avec en plus les 10 prestations en `makesOffer` sur la page Prestations (sans prix). Vérifié sur les 10 pages : un seul h1, aucun niveau de titre sauté, 244 liens valides. Site et sitemap déclarés dans **Google Search Console** le 2026-12-09. Reste à tester l'aperçu de partage (par exemple avec l'outil de débogage de partage de Facebook). | I4, I5, I6, S7 | S/M |
| 10 | **Vidéo verticale** (assets attendus) : composant `VideoVertical` au format 9:16, `<video controls playsinline preload="none" poster>`, MP4 H.264 environ 720×1280, **moins de 25 Mio par fichier** (limite Cloudflare Pages), sous-titres si texte parlé ; repli possible sur un Short YouTube intégré en mode « façade » (pas d'iframe tant qu'on ne clique pas, `youtube-nocookie`). Emplacements : hero ou haut de l'accueil, et une vidéo par spectacle si disponible. | C6, I9 | M |
| 11 | ✅ **Fait le 2026-11-05.** Page `avis.html` / `en/review.html` (`src/views/Avis.astro`) : prénom, structure ou événement, prestation vue, note (5 étoiles cliquables, ajoutées le 2026-11-09 : vrais boutons radio masqués, flèches au clavier, valeur envoyée « 1/5 » à « 5/5 »), avis, email facultatif, case d'autorisation de publication ; envoi Web3Forms via le script commun `src/scripts/form.ts` (même clé que le devis). Appel à avis sur l'accueil (`.avis-cta`, avant Contact) et lien dans le pied de page. Section « Ils en parlent » prête mais **masquée tant que `TEMOIGNAGES` (`src/i18n/avis.ts`) est vide** : n'y mettre que de vrais avis, avec l'accord de leur auteur. Bouton « Laisser un avis sur Google » affiché dès que `GOOGLE_REVIEW_URL` (`src/lib/contact.ts`) est renseigné. Politique de confidentialité FR et EN mise à jour. Au passage : le titre « Contact » de l'accueil était invisible (bleu sur bleu) et passe en blanc ; fond blanc explicite sur `html`. Testé : 304 liens sur les 12 pages, validation et envoi simulés, devis toujours fonctionnel. Envoi réel non testé faute de clé. Hors site : **créer la fiche Google Business Profile** (zone desservie, sans adresse publique). | I3 | S |
| 12 | **Bloc « Vous êtes… »** : 3 cartes cliquables (Collectivité, Entreprise/CSE, Particulier) avec arguments et prestations conseillées. | I2 | M |
| 13 | **Images** : WebP/AVIF, `srcset`, `width`/`height`, `loading="lazy"` (automatique avec Astro) ; moins de 500 Ko par page hors vidéo. | I7 | S |
| 14 | ✅ **Fait le 2026-11-08, sauf la passe accessibilité complète.** Maquette validée par la cliente : https://claude.ai/artifact/QhBtUDiSsqGErbaTaLNSR8 (retours du 2026-11-06 : ambiance classe, noir, marron, or et ivoire, photos plus petites ; du 2026-11-08 : bandeau d'accroches supprimé, nouveau texte À propos, l'univers d'abord et la photo de l'équipe en petit à la fin). Intégration : jetons de couleurs et de polices dans `:root` (`global.css`), classes `.kicker`, `.btn` (`.btn-or`, `.btn-sombre`, `.btn-marron`, `.btn-contour`) et style des `.section > h2` communs ; navbar et pied de page noirs à filet doré, logo en Parisienne ; bloc Contact unique (`ContactSection.astro`) en noir, pleine largeur ; accueil : bannière inchangée, À propos centré avec photo décor et photo de l'équipe encadrées d'or ; Prestations : en-tête noir, visuels encadrés (260 px, affiches 220 px), étiquette en accroche manuscrite, bandeau Mariage marron pleine largeur avec le flyer à côté du titre, informations pratiques à filet doré ; Devis, Avis et pages légales aux mêmes couleurs. Vérifié : 12 pages en 375 et 1 280 px sans débordement, navbar sur une ligne de 770 à 1 280 px (FR et EN), 304 liens internes valides, polices servies par le site (y compris sous `/floryanimation/`). Reste : lien d'évitement, accès clavier de la lightbox (images cliquables non focalisables), test au lecteur d'écran. | I8, I9, S1, S2 | M/L |
| 15 | **Mesure d'audience sans cookie** (Cloudflare Web Analytics, gratuit avec la migration, ou GoatCounter) et suivi des clics sur le téléphone, l'email et le formulaire. | — | S |
| 16 | **Une page par prestation** (FR et EN) pour le référencement, par exemple `/spectacle-noel/`, `/en/christmas-show/`. | I4 | M |

---

## 6. Décisions et conventions

### Décisions prises (2026-11-05)
- **D1 Bilingue FR/EN** (confirmé et mis en place le 2026-11-05) : pages séparées, `/` en français et `/en/` en anglais, avec un bouton de langue.
- **D2 Domaine** `floryanimation.com` conservé, migration vers Cloudflare à venir ; travail sur la branche **`v2`**.
- **D3 Formulaire : Web3Forms** (mis en place le 2026-11-05 ; clé renseignée le 2026-12-09 dans `src/lib/contact.ts`, compte floryanimation@free.fr, même clé pour Devis et Avis ; nouvelle prestation = l'ajouter aussi dans `PRESTATIONS_DEVIS`) (gratuit jusqu'à 250 envois par mois, sans backend, compatible GitHub Pages et Cloudflare Pages). Nicolas doit générer la clé d'accès sur web3forms.com avec floryanimation@free.fr ; elle peut figurer dans le code (clé publique par conception). Penser à vérifier le dossier spam de Free au premier test.
- **D4 Tarifs** : toujours « sur demande », jamais de montant ni de fourchette.
- **D5 Mascottes** retirées de l'offre et du site.
- **D6 Administratif** sobre : « Sur facture », pas de détail (pas de GUSO, de bon de commande, etc.).
- **D7 Fichiers inutilisés** supprimés ; `.idea/` et `.claude/settings.local.json` ignorés.
- **D8 Jauge** : ne mentionner aucun nombre de spectateurs (2026-11-06).
- **D9 NAS Synology** : hébergement sur le NAS en réseau local, déploiement par `npm run deploy:nas` depuis le PC (2026-11-10). Voir §1, « NAS Synology ».

### Code
- HTML5 sémantique, **indentation de 4 espaces**, guillemets doubles, classes en **kebab-case**, pas de styles inline.
- **Conserver les ancres des prestations** (utilisées par le menu Prestations) : `#bubble-magic-show`, `#la-valise`, `#spectacles-thematiques` (`#carnaval`, `#spectacle-noel`), `#jardin-des-bulles`, `#atelier-bulles`, `#mariage` (`#mariage-instant-precieux`, `#mariage-eclat-de-bulles`, `#mariage-prestige`), `#dans-ma-bulle`, `#infos-pratiques`, ainsi que `#accueil`, `#nous-connaitre`, `#contact`. Les anciennes ancres (`#spectacle-enfants`, `#spectacle-cabaret`, `#animation-bar-bulles`, `#mascottes`) ont disparu avec leurs prestations. Toute ancre (`[id]`) a un `scroll-margin-top` pour ne pas passer sous la navbar.
- Nouvelle prestation : ajouter ses textes FR **et** EN dans `src/i18n/prestations.ts`, l'afficher avec le composant `Prestation.astro` dans `src/views/Prestations.astro`, ajouter l'entrée du menu dans `UI.fr.prestationsMenu` et `UI.en.prestationsMenu` (`src/i18n/ui.ts`), et l'ajouter dans `PRESTATIONS_DEVIS` (`src/lib/contact.ts`, avec un `id` et ses libellés FR/EN, puis `devisId` sur la carte) ; cette liste alimente aussi le formulaire d'avis. Signaler tout texte non validé par un commentaire `// TEXTE PROVISOIRE`.
- Astro : un élément répété sur plusieurs pages devient un **composant** dans `src/components/` ; le `<head>` vit dans `src/layouts/Base.astro`. Styles communs dans `src/styles/global.css` (couleurs et polices **uniquement par les variables** `--noir`, `--marron`, `--or`, `--ivoire`, `--font-titre`… ; l'or n'est jamais utilisé pour du texte sur fond clair, contraste 2,1:1), styles d'une page dans `src/styles/<page>.css` (importés dans le frontmatter de la page, CSS global non scopé, pour rester proche de l'existant). Scripts en TypeScript dans des balises `<script>` (bundlées par Astro), **jamais d'`onclick` inline**.
- Liens internes avec `pageUrl(page, lang, ancre)` de `src/i18n/ui.ts` (ou `url()` pour un fichier hors pages), jamais de chemin absolu en dur.
- Téléphone, email, Instagram et lien de devis : toujours via `src/lib/contact.ts` (une seule source à modifier).
- Rien qui exige un serveur (`output: static`). Pas de nouvelle dépendance sans validation.
- Images : sources dans `src/assets/img/`, nom en `MAJUSCULES_AVEC_UNDERSCORES`, affichées avec `<Image>` d'`astro:assets` (`width` = largeur affichée, `densities={[1, 2]}`), `alt` descriptif (traduit en anglais pour la version EN). Pas de recadrage au build quand le CSS recadre déjà (`object-fit: cover`).
- Vérifier `npm run build` sans avertissement avant de proposer une modification.
- ⚠️ **Media queries** : au build, le minifieur CSS **fusionne les media queries identiques d'un même fichier et les remonte** à la position de la première. Une règle mobile placée dans un second `@media (max-width: 768px)` peut alors se retrouver *avant* la règle de base qu'elle doit surcharger, et être ignorée. Dans un fichier qui contient déjà ce seuil : ajouter la règle dans le bloc existant, utiliser un seuil distinct (par exemple 760 px pour le pied de page) ou un sélecteur plus spécifique. Toujours vérifier le résultat dans le navigateur.
- ⚠️ **Ordre des feuilles CSS** : la feuille commune (`global.css`) est chargée **après** celle de la page. À spécificité égale, une règle de `global.css` l'emporte donc sur la page : ne pas y mettre de `background` sur `body` (il annulerait le dégradé des pages Prestations, Devis et Avis ; le fond par défaut est sur `html`).
- **Bilingue** : aucun texte en dur dans les composants et les vues ; libellés communs dans `src/i18n/ui.ts`, textes de page dans `src/i18n/<page>.ts` (objets `fr` / `en` de même forme) ; chaque nouvelle page existe dans les deux langues (route ajoutée dans `ROUTES`) ; les pages légales sont écrites en double (`pages/` et `pages/en/`) et doivent être modifiées ensemble ; dans le formulaire, garder les `name` et `value` en français.
- Liens externes : `target="_blank" rel="noopener noreferrer"`.
- Tester en **375 px** et en desktop, dans les deux langues.
- Travailler sur **`v2`**. Ne **jamais commiter ni pousser** sans demande explicite. Mettre à jour ce fichier à chaque décision.

### Ton des textes
- **Poétique, féerique, chaleureux**, mais **clair d'abord** : quoi, pour qui, combien de temps, puis la poésie.
- Vouvoiement en français ; en anglais, ton chaleureux et élégant, sans traduction mot à mot.
- **Ne jamais mettre l'âge en avant ni dater la carrière** : ni « 57 ans », ni « plus de 50 ans de scène », ni années de naissance des enfants. Préférer : « Née dans une famille de magiciens », « Sur scène depuis l'enfance », « Une vie consacrée à la magie », « Formée par Annie Fratellini et les maîtres du Cirque de Pékin ». Mettre l'accent sur la **maîtrise**, la **transmission** et l'**héritage**, pas sur la durée.
- Vocabulaire : émerveiller, malle, grenier, étincelle, magie de l'instant, poésie, enchanter, féerique.
- Prix : « Tarif sur demande » / « Devis gratuit sur demande ».
- Émojis : décoratifs seulement (`aria-hidden="true"`), jamais dans les titres Hn.
- Orthographe soignée, accents sur les majuscules (« À propos »).

### Charte graphique (validée le 2026-11-08, variables dans `src/styles/global.css`)
| Rôle | Valeur |
|---|---|
| Noir (navbar, en-têtes, Contact, pied de page) | `--noir` `#14110F` |
| Marron (bandeau Mariage, boutons Devis, accroches) | `--marron` `#3B2A1E` ; texte secondaire `--marron-doux` `#5C4A3A` |
| Or (filets, cadres, bouton principal et texte sur fond sombre) | `--or` `#C6A45A`, `--or-clair` `#E2C88A` |
| Fonds clairs | `--ivoire` `#F8F3EA` (fond de page), `--sable` `#ECE2D2` (appel à avis) |
| Texte | `--texte` `#2B2420` |
| Typographies | **Fraunces 600 « doux »** (`--font-nom`, réglage `"SOFT" 100, "WONK" 1` : nom « Flory Animation » de la navbar et du pied de page, depuis le 2026-11-25), Parisienne (accroches manuscrites), Playfair Display 500 (titres), Lato 400/700 (texte) |
| Formes | coins de 2 px, cadres photo blancs à filet doré de 1 px, filet doré de 56 px sous les titres de section, pas d'ombres marquées |
| Contrastes | texte sur ivoire 13,8:1, or sur noir 7,9:1, ivoire sur marron 12,4:1, texte secondaire 7,6:1 |

---

## 7. Questions encore ouvertes

1. ~~Migration Astro~~ : décidée et faite le 2026-11-05.
2. ~~Bilingue~~ : pages séparées `/en/`, confirmé et fait le 2026-11-05.
3. ~~SIRET~~ : vérifié, `822 373 395 00018`.
4. **Mentions légales** : l'éditeur est l'association Flory Animation (vérifié). Directrice de la publication : Anne Marie Zellag (2026-12-09). Reste la décision d'afficher ou non l'adresse complète du siège. Durée de conservation des données (3 ans proposés) à valider.
5. **Cloudflare** : hébergement sur Cloudflare Pages, ou seulement le DNS chez Cloudflare avec GitHub Pages derrière ? Date approximative de libération du domaine ?
6. **Vidéos** : durée et nombre de clips attendus ; texte parlé (sous-titres FR et EN à prévoir) ?
7. **Traduction anglaise** : faite (première version). Une personne anglophone peut-elle la relire ? Les textes sont dans `src/i18n/*.ts` (partie `en`) et `src/pages/en/`.
8. **Photos** : de nouvelles photos arrivent-elles avec les vidéos (pour la refonte et l'image de partage Open Graph) ?
9. **Textes définitifs** des prestations (remplacer les blocs `TEXTE PROVISOIRE`), avec durées et publics (`TODO`). L'Atelier est désormais complet (1 heure, dès 6 ans, 12 participants maximum).
10. ~~Photos manquantes~~ : flyer Mariage, chariot du Jardin des Bulles et affiche de l'Atelier reçus et intégrés le 2026-11-05.
11. **Logo texte de la navbar** (« ✨ Flory Animation ») : conservé. La demande « remplacer le titre texte du bandeau » a été appliquée à la bannière de l'accueil. À confirmer avec la cliente.

12. **Nom de la formule Prestige** : le brief parle de « Entre Toi et Moi », spectacle féerique de bulles de savon ; le flyer Mariage parle de « Magic Bubble Show ». Lequel garder sur le site ? (Le site affiche pour l'instant « Entre Toi et Moi ».)
13. ~~Bio~~ : nouveau texte reçu et intégré le 2026-11-08 (FR et EN fournis par la cliente).
14. **Champ « Nombre de spectateurs » du formulaire de devis** : la cliente ne veut plus de jauge affichée ; garder ou retirer cette question posée au visiteur ?
15. ~~Police « Toledo »~~ : le fichier fourni (kit fonts2u, « Copyright 1990-1993 FontBank, Inc. », intégration « Restricted License », aucune licence web) n'a **pas** été intégré. La cliente a choisi le 2026-11-25 **Fraunces en version douce** (police libre OFL), appliquée au logo de la navbar et du pied de page. Le nom écrit dans la photo décor ne change pas. Ne pas mettre Toledo sur le site sans licence web écrite de l'ayant droit.
