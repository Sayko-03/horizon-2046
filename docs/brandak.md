# MEMENTO — Défi Brandak / Nuit de l'Info 2026

Équipe EPI The Last of Us. Source : [pack officiel](https://www.brandak.app/fr/p/chl4UMzBx3zw?sample=n2i).

## Designs intégrés
- **Welcome to MEMENTO** (première visite, puis bouton Welcome) : export réel `brandak-scr-onb-explore-explorer-2046.png`, catégorie Illustrations d’onboarding. La boussole introduit la mission, avec accès direct au musée, au guide et au catalogue accessible.
- **Lost Memory** (Memories, accessible depuis l'en-tête) : export réel `brandak-scr-spot-search-explorer-2046.png`, catégorie États vides et erreurs, illustration de recherche sans résultat. Détournement : au lieu d'un résultat absent, l'illustration signale un souvenir manquant dans le récit. Le bouton Recover memory dirige vers le premier département dont le fragment manque ; en catalogue accessible il ouvre une exposition de ce département. L'état disparaît lorsque tous les fragments sont collectés.
- **Explorer Guide** (Guide, accessible depuis l'en-tête et Guided tour) : export réel `brandak-scr-tuto-how-explorer-2046.png`, catégorie Tutoriels et aide. L'illustration en trois étapes accompagne les instructions Enter, Explore, Recover, ainsi que les commandes réelles de déplacement.

Les trois exports personnalisés sont conservés sans redessin dans public/brandak. L'identité MEMENTO utilise le logo validé et les couleurs existantes du musée (ardoise, bleu acier, ivoire, accents cyan et or). Les contrôles restent du HTML accessible ; les images accompagnent le texte, ne le remplacent pas.

## Vérification pour le jury
Depuis le lien public, ouvrir Welcome, Guide, puis Memories et Recover memory. Inspecter une exposition ou collecter un cristal, puis vérifier la progression. Les captures doivent être réalisées sur la version réellement déployée. Le déploiement public n'est pas revendiqué à ce stade. Compléter avec le lien final et la vérification navigateur après fusion par l'équipe.

## Vérification sur la branche final-polish

Les trois fichiers sont identiques à ceux du commit `a0c06e8`. Chromium a chargé les trois illustrations et vérifié que Recover memory mène au premier département dont le fragment manque. Captures du build de prévisualisation : [Welcome](final-polish/brandak-welcome.jpg), [Guide](final-polish/brandak-guide.jpg), [Memories](final-polish/brandak-memories.jpg). La publication publique reste à confirmer par l’équipe.

## Introduction cinématique

La fin ou le passage de la vidéo ouvre le même écran Welcome avec l’export Brandak original. Les écrans Guide et Memories conservent leurs exports et le bouton Recover memory conserve le parcours des fragments. La liste des souvenirs du récit ouvre les stations correspondantes, avec un suivi distinct des fragments. [Audit narratif](narrative-audit.md).
