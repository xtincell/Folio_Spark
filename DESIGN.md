# Xtincell · Parce qu’il y a toujours un moyen.

## Le fil

Le regard, la direction et la fabrique forment un parcours dans le travail d’Alexandre. Le regard passe du concert de Lydol au terrain du KOF. La direction passe des créations de MATANGA aux responsabilités chez Motion19. La fabrique part de la cuisine et du métier pour aboutir à SPAWT et La Barre. Le carnet permet de repasser du travail à la personne, puis « Diriger sans perdre la main » donne une direction à la suite.

Les textes fondateurs figurent dans [la note éditoriale](docs/folio-editorial-2026-10.md) et [la note sur les dossiers](docs/folio-selection-2026-10-27.md).

## Composition

La couverture assemble des pièces indépendantes. Le portrait noir et blanc vient de `public/portrait.jpg`. Son détourage SVG est tracé à la main dans `Cover.tsx`. Les négatifs portent des photographies d’Alexandre. L’autre portrait apparaît au chapitre « Diriger sans perdre la main ». Le logo d’origine reste en tête. Les pièces de la couverture peuvent être déplacées sans redessiner ni régénérer le visage.

Les huit découpes et le disque dans `public/atelier` sont des illustrations de présentation générées avec ImageGen, isolées sur fond transparent. L’appareil, la main au crayon, la manette et le joker reprennent des éléments du récit. La bande encrée est une réserve pour les futures compositions. Les textures servent aux marges et aux légendes. Conserver les œuvres originales et leur cadrage. Ne pas intégrer ces illustrations aux créations client.

| Usage | Choix |
| --- | --- |
| Fond de couverture | Noir encre `#131311` |
| Papier | Ivoire `#f6efdf` |
| Accent sur fond sombre | Orange `#ff6224` |
| Accent sur papier | Terre cuite `#a43708` |
| Titres | Instrument Serif, romain et italique |
| Lecture | Space Grotesk |
| Légendes | JetBrains Mono |
| Annotations | Caveat |

Les polices sont locales. La typographie manuscrite du nom est une composition et ne reproduit pas une signature authentique.

## Études de cas

La page d’accueil présente six études à travers trois chapitres. Chaque carrousel doit garder ses textes FR et EN, son crédit et son lien vers le dossier complet. Les légendes des simulations doivent rester visibles. Le travail de Brand Manager et les créations retail de 2025 chez Motion19 restent distincts.

La pellicule de couverture alterne le portrait et neuf projets. La sélection manuelle suspend la lecture, tout comme l’ouverture du film. La préférence de mouvement réduit laisse les commandes disponibles. La table de jeu à la fin de « La fabrique » met en main trois cartes du dossier Puissance Lactée.

Dans `/work`, la sélection réunit treize études. L’index conserve les 41 projets publics. Les informations métier viennent de `cases.ts`. Les choix de création documentés par des pièces sont dans `project-editorial.ts`. Le rôle vient de la fiche ou, pour les fiches courtes, de la discipline renseignée.

Chaque étude identifie son visuel de couverture et présente le rôle, une question de création et les étapes commentées. `src/components/studio/dossiers.ts` associe chacune des 43 étapes à un fichier, à ses deux légendes et à son statut. Les commentaires portent sur le travail visible. Aucun résultat commercial ne peut être déduit d’une simulation.

## Outils et expériences

Shinkiro et NEO-KINARA ouvrent la sélection et figurent dans « La fabrique ». Ils ouvrent également le portfolio PDF, avec une page chacun. Le [portail Shinkiro](https://github.com/xtincell/shinkiro/tree/6fdc413/portail) illustre la direction de création par la conception d’un robot. Les illustrations utilisent les portraits d’Alexandre comme références. Les mises en situation sur écran et sur téléphone intègrent des captures de cette version du portail. Les portraits et la maquette de NEO-KINARA sont des recherches visuelles du fonds du projet. Le mini-jeu de l’ordinateur est indépendant de NEO-KINARA.

Les neuf autres fiches de `/tech` et leurs légendes se trouvent dans `src/app/tech/content.ts`. Les cinq galeries distinguent les versions d’un produit. Les quatre illustrations et l’ordinateur créés avec ImageGen sont sur fond transparent dans `public/tech`.

## Mises en situation

Les cinq décors vierges de `scripts/folio/scenes` ont été créés avec ImageGen. Le script `render.mjs` y projette les fichiers source des projets, avec correction de perspective et modulation de la lumière. Les 17 rendus de `public/scenes` sont indépendants du PDF. Dans une séquence, le préfixe `@` désigne une de ces projections. Le bouton « Voir l’original » retrouve le fichier correspondant dans `public/work/cases`. Pour les autres images, la légende indique s’il s’agit d’un original ou d’une simulation.

## Vérifier une évolution

Relire les deux langues et parcourir le site au clavier et sur écran tactile. Vérifier les liens du sommaire, les six carrousels, le carnet, le changement de langue, la sélection, les filtres, les crédits et la visionneuse, le film et le brouillon de brief. Conserver une version statique si la personne demande la réduction des animations. Le détail des contrôles est dans le README.

La copie navigable dans `public/shinkiro/` provient de `portail/site/` au commit `6fdc413` du dépôt Shinkiro. Elle conserve la licence UPgraders, ajoute un retour à l’étude et demande aux moteurs de ne pas l’indexer. Elle permet de consulter la version montrée dans les captures même si le domaine du programme évolue.
