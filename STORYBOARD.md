# WAFER — From Matter to Meaning

L’interface est une page continue. Au scroll, ScrollTrigger maintient un cadre fixe pendant cinq hauteurs d’écran. Une timeline GSAP par scène cale les poses sur `entrée`, `exposition` et `passage`. Les six timelines sont assemblées dans l’ordre ci-dessous. Les mêmes transitions se lisent à l’envers en remontant.

| Scène | Mouvement | Transition |
| --- | --- | --- |
| 01 · L’origine | Le quartz est présent dès la première image. Une poussée lente fait apparaître ses facettes. | Fondu sur une forme ronde, avec conservation du centre visuel. |
| 02 · La naissance | Le wafer gagne en échelle et revient légèrement de biais vers la frontalité. | Le gros plan prend le relais de la surface du disque. |
| 03 · La révélation | Un balayage cyan traverse la microarchitecture pendant que la caméra se rapproche. | Raccord sur les reliefs du même univers, avec la plus courte transition du récit. |
| 04 · L’architecture | Poussée accélérée dans la profondeur des circuits. C’est le pic visuel. | Les lignes et les éclats chauds du silicium se fondent dans les villes éclairées. |
| 05 · La connexion | La caméra recule et laisse respirer la courbe de la Terre. C’est le sommet émotionnel. | Fondu plus long vers le disque de silicium. |
| 06 · La promesse | Le wafer revient au centre. La caméra ralentit et la signature apparaît en dernier. | Tenue de la dernière image à la fin du scroll. |

Les cinq visuels sont des créations originales inspirées du brief, livrées en WebP dans `assets/`. Le disque revient volontairement dans deux plans.

## Lancement

Depuis la racine du projet, installer les dépendances avec `npm ci`, puis lancer `npm start`. Le serveur écoute sur le port 8000. Si le cache npm par défaut est en lecture seule, lancer `npm ci --cache /tmp/wafer-npm-cache`.

## Performance et accessibilité

- Le premier visuel est prioritaire. Les cinq WebP totalisent environ 1,32 Mo et sont servis localement. La police système évite tout téléchargement de fonte.
- Les interpolations portent sur `transform` et `opacity`. ScrollTrigger épingle par transformation et la hauteur de scroll est réservée.
- Les amplitudes sont réduites sur tablette et mobile. Sur mobile, le mouvement suit la position de scroll sans délai ajouté.
- En mouvement réduit, sans JavaScript ou sur une fenêtre de moins de 352 px de haut, les six plans se lisent dans le flux, sans mouvement ni épinglage. Les titres et descriptions des images restent disponibles dans l’ordre du document.
- `gsap.matchMedia()` remonte les animations au changement de mode. `gsap.context()`, `revert()` et la restauration de SplitText libèrent les styles et l’épinglage.
- La page est dépourvue de contrôles personnalisés. Les commandes de défilement du clavier restent celles du navigateur.

## Recette navigateur

1. Partir du haut et traverser les six scènes. À chaque étape, observer la stabilité du cadre, la lisibilité du titre et la continuité de la transition. Remonter pour contrôler la réversibilité.
2. Répéter à 1440 × 900, 800 × 1024, 390 × 844, 320 × 700 et 844 × 390. Vérifier le recadrage, l’absence de défilement horizontal et l’arrivée complète de la signature.
3. Redimensionner entre desktop et mobile pendant le scroll. Basculer la préférence de mouvement réduit. Vérifier que les six plans reprennent leur place dans le flux. Refaire le parcours sans JavaScript.
4. Tester Espace, Page suivante, Début et Fin au clavier. Vérifier l’ordre des titres et les descriptions des images avec VoiceOver ou NVDA, puis le reflow à 200 % de zoom.
5. Enregistrer un aller-retour dans Performance et examiner le rendu réel autour du scan et de la plongée. Cible sur écran 60 Hz d’environ 16,7 ms par image et aucun décalage de mise en page. Répéter dans Safari, Firefox et sur un téléphone réel.

## Contrôles réalisés

Chromium headless a validé les cinq tailles de fenêtre, les six poses dans l’ordre, la désactivation et le remontage de l’épinglage, le mode réduit et le repli sans JavaScript. Les touches Espace, Début et Fin ont été testées. L’arbre d’accessibilité expose les sept titres et les six descriptions d’images. Aucun débordement horizontal ou événement de décalage de mise en page sans interaction récente n’a été observé sur le parcours mesuré. La cadence mesurée tourne autour de 59 rappels `requestAnimationFrame` par seconde en aller-retour sur desktop. Cette mesure indique la régularité de la boucle du navigateur. La cadence de rendu sur les appareils cibles, les essais Safari et Firefox et la lecture par un lecteur d’écran restent à valider.
