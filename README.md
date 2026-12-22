# RestoPilot

Application de gestion pour restaurant : caisse, commandes, tables, menu QR, stocks et rapports.

## Application en ligne

**Lien public :** [https://mrrhking1-hash.github.io/restopilot/](https://mrrhking1-hash.github.io/restopilot/)

L’application s’ouvre avec l’identifiant administrateur `admin`. Les données de gestion se synchronisent avec Firebase Firestore. Le menu QR publié et les commandes envoyées depuis le téléphone passent aussi par Firestore pour arriver à la borne. Les copies locales restent disponibles dans le navigateur en cas de coupure réseau.

## Démarrage local

Prérequis : Node.js et npm.

```bash
npm install
npm run start
```

Ouvrir ensuite [http://127.0.0.1:5173](http://127.0.0.1:5173).

Pour reconstruire le bundle JavaScript :

```bash
npm run build
```

## Application mobile avec Capacitor

Capacitor permet d’emballer cette application web dans des projets Android et iOS. Installer ses outils et les plateformes souhaitées :

```bash
npm install @capacitor/core
npm install --save-dev @capacitor/cli
npm install @capacitor/android @capacitor/ios
```

Préparer les fichiers web puis créer/synchroniser les projets natifs :

```bash
npm run build:mobile
npx cap add android
npx cap add ios
npx cap sync
```

Les plateformes natives peuvent ensuite être ouvertes dans Android Studio ou Xcode avec `npx cap open android` et `npx cap open ios`. La compilation et la publication dans les magasins nécessitent les outils de développement propres à chaque plateforme.

## Connexion et données

- Chaque restaurant est identifié par un slug : `?restaurant=mon-restaurant` (par défaut `restopilot`). Le portail plateforme reste sur `?superadmin`.
- Les droits d’accès sont gérés par restaurant dans `restaurants/{id}/members/{email}` : un membre autorisé se connecte avec son e-mail et son mot de passe Firebase. Le portail super admin ajoute les membres et peut créer le compte Firebase du gérant à la création du restaurant.
- Les données du restaurant (commandes, commandes QR, clients, caisse, produits, tables, stocks, catégories) sont stockées par document dans des sous-collections Firestore dédiées. Seuls les petits réglages restent dans `localData`.
- Les anciennes données `localData` (commandes, clients, caisse, produits, etc.) sont migrées automatiquement vers les collections au premier chargement de cette version.
- Le mot de passe administrateur n’est pas enregistré dans ce dépôt public. Il est conservé dans le trousseau macOS sous le service `restopilot-admin` (compte `admin@restopilot.app`) ; pour le récupérer sur cet ordinateur : `security find-generic-password -s restopilot-admin -a admin@restopilot.app -w`.
- Les copies hors ligne sont conservées dans le navigateur de chaque appareil, isolées par restaurant.

## Sécurité QR, App Check et mode hors ligne

- **App Check** : Firebase App Check (reCAPTCHA Enterprise) est initialisé pour l’application admin et pour le menu QR anonyme. L’application envoie donc un jeton App Check à Firebase Auth et Firestore. Les services `firestore` et `auth` sont en mode `enforced` dans la console Firebase : toute requête sans jeton App Check valide est refusée.
- **Jeton de table** : chaque table reçoit un jeton aléatoire (`token`) inclus dans son URL QR (`&t=...`) et publié dans `restaurants/{id}/publicTables/{token}`. Les règles Firestore vérifient que le jeton existe et correspond au nom de la table pour chaque commande QR. Les commandes d’un même client sont liées à son UID anonyme (`clientUid`) pour empêcher la modification d’une commande par un autre client.
- **Anciens QR codes** : les QR codes déjà imprimés (sans `&t=...`) restent acceptés pendant une période de transition jusqu’au **30 juin 2027** (constante `legacyGraceWindow()` dans `firestore.rules`). Après cette date, il faut régénérer/imprimer les QR codes depuis l’écran « Plan de salle ». Un QR code dont le jeton n’est plus reconnu affiche un message d’alerte sur le menu.
- **Validation des commandes QR** : les règles Firestore imposent la forme et les bornes des champs ; côté application admin, les lignes et totaux reçus sont revalidés et les prix sont recalculés depuis le catalogue du restaurant (les prix déjà acceptés sont conservés lors d’une modification).
- **Service worker** : `sw.js` précache la coque de l’application (`index.html`, `styles.css`, `app.bundle.js`, `manifest.webmanifest` et les images du menu) et sert une version en cache en cas de coupure réseau (navigation network-first avec repli hors ligne, ressources same-origin en stale-while-revalidate). Les sons et autres ressources sont mis en cache à la demande. Incrémenter `CACHE_VERSION` dans `sw.js` à chaque nouvelle version de la coque.

## Qualité, tests et accessibilité

- **Scripts** : `npm run lint` (ESLint), `npm test` (tests unitaires Node dans `tests/`, exécutés via `scripts/run-tests.mjs` avec mock Firestore pour `firestore-sync.js` et mock Service Worker pour `sw.js`) et `npm run check` (lint + tests + build).
- **Modules testables** : la logique du menu QR et des tables est isolée dans `tenant.js` (contexte multi-restaurant), `table-tokens.js` (jetons de table) et `qr-order.js` (validation/prix des commandes QR).
- **Intégration continue** : chaque push sur `main` exécute `npm ci`, le lint, les tests et le build avant de déployer GitHub Pages (`.github/workflows/pages.yml`). Une workflow `CI` vérifie aussi les pull requests.
- **Accessibilité** : les boîtes de dialogue de l’application sont des modales accessibles (rôle `dialog`, `aria-modal`, piège de focus, fermeture par Échap, retour du focus) au lieu des `confirm`/`prompt`/`alert` natifs ; le zoom tactile (pinch-zoom) reste autorisé sur toutes les pages, y compris le menu QR public. Les tests d’hygiène vérifient ces règles.

## Publication web

Le site est déployé automatiquement sur GitHub Pages depuis la branche `main` après validation du lint, des tests et du build. Firebase Auth et Firestore sont configurés dans le projet `restopilot-20261213`.
