# Night City Collector — démo

Un classeur de collection indépendant créé par des fans. Cette démo contient 24 impressions fictives, avec des visuels dessinés en CSS. Elle permet de feuilleter le classeur, rechercher et filtrer les cartes, modifier les quantités, changer la couverture et importer ou exporter une sauvegarde de démo.

## Essayer dans un navigateur

Ouvrir `collection.html` dans un navigateur moderne. La démo fonctionne hors ligne. Ses sauvegardes JSON sont propres à cette édition.

## Compiler pour Android

Prévoir PowerShell 7, OpenJDK 17, la plateforme Android 35 et les Android Build Tools 35.0.0. Le script attend un répertoire `.android-tools` contenant le JDK dans un dossier `jdk-*` et le SDK dans `sdk`. Si ces outils sont ailleurs, définir `NCC_TOOLCHAIN` avec le chemin absolu du dossier qui contient le JDK et le SDK.

Depuis la racine de ce dossier, lancer `./android/build.ps1`. Le script génère `NCC-Demo-debug.apk`, signé avec une clé de test locale. Android 11 ou plus récent est nécessaire. Le paquet de démo utilise le nom `com.nightcitycollector.demo` et dispose de son propre stockage.

## Crédits et licences

Voir `credits.txt` pour les notices de tiers et `Electrolize-LICENSE.txt` pour la police. Le code propre à la démo est sous licence MIT. La police et les éléments de tiers conservent leurs propres licences et notices.
