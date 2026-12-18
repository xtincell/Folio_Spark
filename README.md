# Xtincell Folio · Folio_Spark

Portfolio bilingue d’Alexandre « Xtincell » Djengue, directeur de la création à Douala. Le même dépôt héberge le site de l’agence UPgraders.

Le folio utilise Next.js 15, React 19, TypeScript strict, CSS Modules et des polices locales. Voir [DESIGN.md](DESIGN.md) pour la couverture, les crédits et les choix typographiques. Utiliser Node.js 22 ou supérieur.

## Dev

```bash
npm install
npm run dev               # http://localhost:1009
npm run build             # production build
npm run typecheck         # strict TS check
node scripts/folio/scenes/render.mjs  # Recomposer les 17 mockups web depuis les originaux
npm run lint              # next lint
```

> Le port est forcé à **1009** (depuis `package.json`) au lieu du 3000 par défaut.

Le CV de deux pages se régénère avec `npm run cv:pdf`. Vérifier les coordonnées, les dates, les liens et le cadrage du portrait avant de versionner `public/cv.pdf`. Les versions PowerPoint restent des archives.

Le site recompose `public/folio.pdf` au démarrage en développement et à chaque build. Pour le générer seul, lancer `npm run folio:pdf`.

L’édition de 22 pages s’ouvre sur un sommaire interactif et deux études pleine page, Shinkiro et NEO-KINARA, composées par `scripts/folio/opening.mjs`. Les 19 pages suivantes présentent deux projets chacune. Le fichier `scripts/folio/edition.fr.json` fixe les paires, les titres, les textes, les légendes et le format de chaque planche (4:3 ou 3:4). Les noms des clients, crédits d’agence, métiers, années et liens proviennent du catalogue du site. Le générateur vérifie que chaque projet public de l’édition figure une seule fois et signale les projets à renseigner avant publication. La fiche Dr Ikito est exclue du PDF.

Le site et le PDF partagent les planches de `public/folio-planches/`. Chaque source de l’édition indique son usage (`usage`) et son support de présentation (`presentation`). Une capture de produit conserve la navigation du produit. Une campagne d’affichage reprend la proportion du master et un décor qui donne l’échelle. Une étiquette apparaît sur son conditionnement, une couverture sur son édition. La légende précise les simulations.

Le champ `social` est réservé aux créations destinées aux réseaux. Le générateur projette les posts dans un fil et les créations verticales de story sur un téléphone. Pour une composition mêlant plusieurs supports, le champ `panel` de chaque source fixe sa place sur la page blanche et, si nécessaire, le support ImageGen à utiliser dans `scripts/folio/assets/mounts/`. Les coordonnées de projection se trouvent dans `scripts/folio/mounts.json`.

Pour actualiser une fiche, vérifier d’abord les masters de campagne ou la version distribuée du produit. Le champ `artwork` conserve les sources, leur empreinte SHA-256 et la description des supports. Régénérer et contrôler la planche, enregistrer le WebP en 1440 × 1080 ou 1080 × 1440, puis mettre à jour les empreintes et la légende. Le build signale tout remplacement de source que la planche ne prend pas encore en compte. Les supports ImageGen et leurs coordonnées de projection sont conservés dans `scripts/folio/assets/supports/` et `scripts/folio/supports.json`. À chaque build, les planches calibrées sont recomposées à partir des masters. Les autres reprennent la photographie de présentation validée.

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Portrait animé, trois chapitres, six études de cas, Shinkiro et NEO-KINARA, cartes à jouer, carnet, profil, showreel et publications |
| `/work` | Treize études en images et index filtrable des 41 projets |
| `/work/[slug]` | Dossier, rôle, crédits et visuels |
| `/galerie` | Collections photographiques et liens Pixieset |
| `/cv` | Parcours professionnel et CV imprimable |
| `/tech` | Shinkiro, NEO-KINARA, neuf autres projets, galeries et mini-jeu |
| `/tarifs` | Prestations et préparation du brief |
| `/upgraders` | Site de l’agence |

---

## Déploiement — Coolify (prod)

**Prod : https://xtincell.powerupgraders.com** (alias : folio.powerupgraders.com) — app Coolify
« Xtincell », branche `main`, commit `HEAD` (jamais épinglé). `NEXT_PUBLIC_SITE_URL` est définie
côté Coolify (build-time). Le projet Vercel `folio-spark` est un reliquat : préversions de PR
uniquement — à déconnecter dans le dashboard Vercel si inutile.

**Déploiement automatique** (rétabli le 10 novembre 2026) : un webhook GitHub `push` appelle
`https://coolify.powerupgraders.com/webhooks/source/github/events/manual`, signé avec le secret
« manual webhook » de l'app ; l'option *auto deploy* est active côté Coolify. Chaque push sur
`main` (donc chaque PR fusionnée) déclenche un build.

> Jusqu'au 10 novembre 2026, aucun webhook n'existait et l'app suivait une branche de travail avec
> un commit épinglé : la prod ignorait `main`. Si un déploiement ne part pas, vérifier dans Coolify
> la branche (`main`), le commit (`HEAD`) et l'option *auto deploy*, puis relancer à la main :
> `POST /api/v1/deploy` avec `{"uuid": "<uuid de l'app>"}` (le `GET` est refusé).

**Liens agence** : les CTA « UPgraders » du folio pointent vers le site officiel
**https://powerupgraders.com**. Les pages internes `/upgraders/*` restent en ligne (archive,
non mises en avant) ; leur contenu est consolidé dans `docs/upgraders-content-export.md`
pour portage sur le site officiel.

Deux modes de build possibles côté Coolify :

| Build Pack | Comportement |
| --- | --- |
| **Dockerfile** (recommandé) | Image multi-stage `node:22-alpine`, build avec `NEXT_OUTPUT_STANDALONE=1`, runtime non-root minimal (`node server.js`), `EXPOSE 1009`, `HEALTHCHECK` sur `/api/health`. |
| Nixpacks (statu quo) | `npm run build` + `npm run start` (port 1009). Le flag standalone étant opt-in, rien ne change. |

Réglages Coolify (mode Dockerfile) :
- **Port exposé** : `1009`
- **Healthcheck** : `GET /api/health` (route dédiée, réponse `{"status":"ok"}`)
- **Variables** :
  - `NEXT_PUBLIC_SITE_URL` — URL canonique publique (défaut `https://xtincell.powerupgraders.com` ; le domaine `xtincell.com` ne résout plus depuis novembre 2026) ; **build-arg** car inliné au build (metadata, sitemap, JSON-LD)
  - `WORDPRESS_API_URL` / `WORDPRESS_FILTER_*` / `WORDPRESS_REVALIDATE` — optionnels, cf. `.env.example`

Test local du conteneur : `docker build -t folio-spark . && docker run -p 1009:1009 folio-spark`
(ou sans Docker : `NEXT_OUTPUT_STANDALONE=1 npm run build && node .next/standalone/server.js`).

---

## Langues (FR / EN)

Politique assumée : **le français est la langue indexée** (SSR, crawlers, `<html lang="fr">`).
L'anglais est une **vue client** de confort, activée par le toggle FR/EN (contexte `src/lib/i18n.tsx`,
persistée en localStorage + cookie `folio-lang`) — pas de routes `/en`, pas de hreflang.

- Folio perso (`/`, `/work`, `/cv`, `/tech`, `/galerie`, `/tarifs`, `/conditions`) : bilingue via `useT()`/`Bi`.
- Sous-site agence (`/upgraders`, `/services`, `/contact` + chrome nav/footer/cards blog) : bilingue via `Bi`.
- **Blog UPgraders : éditorial FR-only** (articles WordPress/fallback en français) ; seul le chrome des cards est traduit.
- `/design` : page 100 % anglaise par design (folio design EN), servie avec `lang="en"` sur son root.

Si un jour l'EN doit être indexé : passer à des routes `/en/*` + `alternates.languages` (voir AUDIT-2026-07.md, Phase 3).

---

## Structure

```
src/
  app/
    layout.tsx              # root layout (fonts + globals)
    page.tsx                # /
    cv/page.tsx             # /cv
    tech/page.tsx           # /tech (+ TechClient.tsx 'use client' island)
    work/page.tsx           # /work
    galerie/page.tsx        # /galerie
    upgraders/
      layout.tsx            # /upgraders + Fraunces font scope
      page.tsx
      Terminal.tsx          # 'use client' island
  components/studio/        # Cover, StudioHome, Showreel, StudioShell
  components/folio/
    data/                   # data modules
      contact.ts            # email, WhatsApp, socials
      cases.ts              # catalogue des projets
      project-editorial.ts  # sélection et dossiers
      practices.ts          # pratiques
      method.ts             # ADVE/RTIS framework
      agencies.ts           # MATANGA, Bimstr, Her Media, …
      pillars.ts
      editopics.ts
      galleries.ts          # ⚙️  AUTO-GENERATED (Pixieset)
      social-feed.ts        # ⚙️  AUTO-GENERATED (YouTube)
  styles/
    globals.css
    studio.module.css
    portrait.module.css
    cv.module.css
    project-editorial.module.css
    studioPages.module.css
    upgraders.module.css
scripts/
  sync-galleries.mjs        # Pixieset + YouTube auto-sync
public/                     # portrait, logos, agency assets
```

Server components par défaut ; les sections interactives (StarField, Method picker, AgencyTooltip, Terminal) sont des `'use client'` islands.

---

## ⚙️ Sync auto Pixieset + YouTube

La galerie photo et le feed YouTube sont régénérés à la commande depuis les sources publiques. Aucune clé API requise.

```bash
npm run sync-galleries        # fetch + write les deux fichiers
npm run sync-galleries:dry    # preview verbose, n'écrit rien
```

### Ce que fait le script

`scripts/sync-galleries.mjs` :

1. **Fetch `xtincell.pixieset.com`** via `curl --http1.1` avec headers browser (bypass du Cloudflare TLS-fingerprint check qu'`undici` de Node ne passe pas).
2. **Parse les 18+ collections** : slug, titre, cover (`images.pixieset.com`), date FR, lock state, `bgPosition` éventuel.
3. **Préserve les `category`** que tu as édités manuellement, matchées par `slug`. Re-sync = covers/titres/dates rafraîchis sans écraser tes overrides.
4. **Détecte le channel ID YouTube** depuis `youtube.com/@x-tincell` (regex sur `"externalId"`).
5. **Fetch le RSS public** `feeds/videos.xml?channel_id=…` → 8 dernières vidéos avec titre, date, ID. Thumbnails stables sur `i.ytimg.com/vi/{ID}/hqdefault.jpg`.
6. **Écrit deux fichiers** :
   - `src/components/folio/data/galleries.ts`
   - `src/components/folio/data/social-feed.ts`

### Logs

Le script imprime :
- nombre de collections parsées
- nombre de catégories préservées
- slugs nouveaux (sans catégorie pour l'instant)
- slugs disparus de Pixieset (leurs catégories seront perdues)
- titres + dates des vidéos YouTube

### Workflow

| Action | Commande |
| --- | --- |
| Tu publies une nouvelle galerie Pixieset | `npm run sync-galleries` |
| Tu publies une vidéo YouTube | `npm run sync-galleries` |
| Tu veux changer la catégorie d'une galerie | Édite `galleries.ts` à la main, sync respecte ton override |
| Tu veux preview avant d'écrire | `npm run sync-galleries:dry` |

### Si le script casse

- **Cloudflare interstitial** : Pixieset peut renforcer son challenge. Re-tente, change de réseau, ou debug les headers `curl` dans le script.
- **0 collections parsées** : Pixieset a probablement changé sa structure HTML (`class="collection-item"`). Inspecte le HTML brut et adapte les regex de `parseGalleries()`.
- **YouTube channel ID introuvable** : YouTube a changé son markup. Le script fallback sur `null` et n'écrit pas de vidéos — ajuste la regex dans `fetchYouTubeVideos()`.

### Limites connues

- **Instagram & Facebook** ne sont pas scrapables sans auth — la galerie n'affiche que des cards de profil link-out, pas les posts. Si tu veux des posts spécifiques, ajoute-les manuellement dans une nouvelle structure de données.

---

## Contact

Le lien Contact mène au pied de page partagé. Le visiteur peut écrire directement à Alexandre ou préparer un brief via `/tarifs#point-de-depart`. Les coordonnées sont dans `src/components/folio/data/contact.ts`.

---

## Données du CV — alignement LinkedIn

Le CV (`/cv`) est aligné avec le profil LinkedIn `/in/dmalexandre` :

- **Né** : 1991 · Cameroun
- **Diplôme** : Ingénieur des Travaux — télécommunications & réseaux · **Iftic-Sup** (2008–2013). Bac D Sciences (Collège Saint-Michel, 2008).
- **Parcours** : MATANGA Agency (2025+, DC&A) · UPgraders (2017+, CEO depuis 2023) · Friends Photography Studio (2023+) · Motion19 Brand Manager (2021–2023) · Bimstr Agency (2019–2021) · Studio44 + W&B (2018) · Universal Music Africa freelance (2016–2022) · Chococam freelance (2014–2020) · Orange / McCann (2013–2018) · Freelance graphiste/webdesigner (2011–2016).
- **Langues** : Français natif · Anglais intermédiaire pro · Japonais notions élémentaires.

UMA, Chococam direct, Orange/McCann, KEMCARE, Omenkart sont **off-LinkedIn** car missions en marque blanche / via UPgraders. Conservés dans le parcours volontairement.

**Brand vanity assumée** :
- "Ingénieur télécom" en shorthand prose ([cv/page.tsx §01](src/app/cv/page.tsx)) — au Cameroun, bac+3 pro = Ingénieur des Travaux, titre officiel.
- **"Vol. 15" / "VER 15.0"** sur le masthead = **15 ans de pratique professionnelle** (2011 → 2026, depuis le premier statut freelance Graphiste/Webdesigner per LinkedIn). Ancré factuellement, défendable, harmonisé avec le CV §01 ("15 ans en marketing & design"). Aucun nombre vanity arbitraire.
- "15 ans" sur le CV §01 et eyebrow `/work` = compte réel depuis le début freelance 2011.

---

## Vérification du folio

Lancer le serveur puis, dans un autre terminal, exécuter les commandes suivantes.

```bash
npm run check:interactions
npm run check:studio
```

Les scripts utilisent Chromium et ciblent le port 1009 par défaut. Adapter `PUPPETEER_EXECUTABLE_PATH` et `STUDIO_BASE_URL` si nécessaire. Pour inclure les contrôles d’accessibilité, fournir à `AXE_SCRIPT_PATH` le chemin local vers `axe.min.js`. Les parcours testent la préparation du brief sans envoyer de message.
