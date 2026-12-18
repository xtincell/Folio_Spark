# Xtincell · Directeur de la création

## Couverture

Le portrait d’Alexandre traverse les lettres de XTINCELL. Le trait orange reprend la couleur de la flamme. Le nom, le métier, Douala et le film restent visibles dès le premier écran.

La composition vit dans `src/components/studio/Cover.tsx` et `src/styles/portrait.module.css`. Le tracé de découpe suit précisément le portrait de `public/portrait-p2.jpg`. Si la photo change, reprendre le tracé, les cadrages portrait et paysage et la vignette de partage `public/studio/xtincell.jpg`.

## Identité

| Usage | Valeur |
| --- | --- |
| Papier | `#f6f5ef` |
| Encre | `#121210` |
| Texte secondaire | `#5a5a54` |
| Trait | `#c7c6bf` |
| Accent | `#ff4819` |

Anton compose le nom. Inter porte les titres, le texte et les commandes. Les polices locales et leurs licences sont dans `public/fonts`. Les couleurs et marges partagées viennent de `src/styles/studio.module.css`. UPgraders conserve sa propre identité.

## Projets et crédits

La sélection de l’accueil montre une décision de création par projet. Chaque entrée de `stories` dans `StudioHome.tsx` associe trois images, les légendes françaises et anglaises, un crédit et un lien vers le dossier complet. Garder les visuels dans leur format d’origine et préciser les simulations. Vérifier le rôle d’Alexandre et le crédit d’agence à chaque mise à jour.

Les dossiers de `/work` utilisent le catalogue `cases.ts` et les textes de `project-editorial.ts`. Les collections photographiques conservent leurs liens Pixieset. Les couvertures locales sont référencées dans `src/lib/gallery-assets.ts`.

## Contrôles

Pour chaque langue, vérifier la couverture, les légendes, la recherche, le film et la préparation d’un brief. Sur mobile, les flèches doublent le balayage. Au clavier, Échap ferme le menu, la visionneuse ou le film et rend le focus au déclencheur. Préserver les commandes quand la réduction des animations est activée.
