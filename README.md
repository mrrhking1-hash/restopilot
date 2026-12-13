# RestoPilot

Application de gestion pour restaurant : caisse, commandes, tables, menu QR, stocks et rapports.

## Application en ligne

**Lien public :** [https://mrrhking1-hash.github.io/restopilot/](https://mrrhking1-hash.github.io/restopilot/)

L’application sera accessible sans mot de passe, conformément au choix actuel. Les données restent enregistrées dans le navigateur utilisé (`localStorage`) et ne sont pas synchronisées entre appareils.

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

## Données et confidentialité

- Les informations saisies sont conservées localement dans le navigateur de l’appareil.
- Effacer les données du site dans le navigateur supprime les informations locales.
- Il n’y a pas de connexion ni de mot de passe actuellement.

## Publication web

Publier le contenu du dossier du projet sur un hébergeur de sites statiques, puis remplacer le lien ci-dessus par l’adresse publique. Pour l’instant, ce dossier n’est relié à aucun dépôt Git distant ni à un service de déploiement.
