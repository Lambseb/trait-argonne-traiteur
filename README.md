# Trait d’Argonne Traiteur – site vitrine
Site statique : ouvrir `index.html` dans un navigateur.

- `index.html`, `prestations.html`, `galerie.html`, `a-propos.html`, `contact.html`, `menus.html` + pages légales
- `prestations/` : une page par prestation
- `assets/css/` : `base` (variables, reset) · `layout` (structure) · `components` (boutons, cartes, carrousel) · `pages` (formulaire)
- `assets/js/` : `nav` (menu mobile) · `carousel` (défilement auto) · `reveal` (apparition progressive) · `devis-form` (formulaire de contact)
- `assets/img/` : photos

## SEO (à compléter avant la mise en ligne)
Remplacer partout `https://www.trait-argonne-traiteur.fr` par le vrai domaine (HTML, `sitemap.xml`, `robots.txt`, `llms.txt`), puis compléter téléphone, email et adresse dans le JSON-LD de `index.html`.

## Formulaire de contact (envoi vers Gmail)
Le formulaire de `contact.html` envoie la demande par e-mail via [Web3Forms](https://web3forms.com) (gratuit, sans serveur, compatible GitHub Pages).

1. Sur web3forms.com, saisir l'adresse Gmail qui doit recevoir les demandes : une **clé d'accès** est envoyée par e-mail.
2. Dans `contact.html`, remplacer `VOTRE_CLE_WEB3FORMS` par cette clé (champ caché `access_key`). La clé est publique par conception : l'adresse Gmail n'apparaît pas dans le code du site.
3. Publier, puis envoyer une demande de test depuis le site.

Anti-spam : champ piège `botcheck` + contrôle de Web3Forms. Les champs du formulaire arrivent tels quels dans l'e-mail ; l'adresse du visiteur sert de « répondre à ».
