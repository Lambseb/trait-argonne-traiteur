# Trait d’Argonne Traiteur – site vitrine
Site statique : ouvrir `index.html` dans un navigateur.

- `index.html`, `prestations.html`, `galerie.html`, `a-propos.html`, `contact.html`, `menus.html` + pages légales
- `prestations/` : une page par prestation
- `assets/css/` : `base` (variables, reset) · `layout` (structure) · `components` (boutons, cartes, carrousel) · `pages` (contact, mentions)
- `assets/js/` : `nav` (menu mobile) · `carousel` (défilement auto) · `reveal` (apparition progressive)
- `assets/img/` : photos



## Référencement local
- Mots-clés visés : traiteur Argonne, traiteur Meuse (55), traiteur Marne (51), traiteur mariage / fête de famille / événement professionnel.
- Pages de zones : `traiteur-meuse.html`, `traiteur-marne.html`, `traiteur-argonne.html` (listes de communes à tenir à jour dans ces fichiers).
- Les titres, descriptions, balisage JSON-LD (FAQ, zone, adresse) et `sitemap.xml` sont à mettre à jour ensemble quand le contenu change.
- `menus.html` est en `noindex` tant qu'il n'a pas de vrai contenu : retirer cette balise et l'ajouter au sitemap une fois la page remplie.
