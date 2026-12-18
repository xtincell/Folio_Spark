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

Dans `/work`, cinq planches présentent la sélection et l’index donne accès aux 39 dossiers publics. Les informations métier viennent de `cases.ts`. Les lectures commentées de FrieslandCampina, du KOF, de Motion19, de SPAWT, de La Barre et de NSIA sont dans `project-editorial.ts`. Le premier visuel du dossier est une création source. La planche de présentation vient ensuite avec sa légende. Ne jamais déduire des résultats commerciaux de ces images.

## Vérifier une évolution

Relire les deux langues et parcourir le site au clavier et sur écran tactile. Vérifier les liens du sommaire, les six carrousels, le carnet, le changement de langue, la sélection, les filtres, les crédits et la visionneuse, le film et le brouillon de brief. Conserver une version statique si la personne demande la réduction des animations. Le détail des contrôles est dans le README.
