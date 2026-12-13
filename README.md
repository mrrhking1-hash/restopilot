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

- Le compte administrateur Firebase protège les commandes, produits, tables, stocks, réglages, clients et opérations de caisse.
- Les données sont liées au compte `admin` et peuvent se synchroniser entre appareils.
- Le mot de passe est remis directement au propriétaire ; il n’est pas enregistré dans ce dépôt public.
- Les copies hors ligne sont conservées dans le navigateur de chaque appareil.

## Publication web

Le site est déployé automatiquement sur GitHub Pages depuis la branche `main`. Firebase Auth et Firestore sont configurés dans le projet `restopilot-20261213`.
