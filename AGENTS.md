# Consignes pour les agents de code

Matthieu est une application libre pour la spécialité mathématiques de première générale. Elle tient dans une seule page HTML, sans dépendance à l'exécution. Lire `README.md` pour l'organisation, le moteur de maths, l'état central et l'écriture d'un composant.

## Commandes

    npm install && npm run build   # écrit dist/index.html
    npm run check                  # énoncés, documentation, en-têtes, mise en forme
    npm run test:unit              # moteur de maths, règles et contenu, sans navigateur : quelques secondes
    npm test                       # tout : tests unitaires, construction, parcours en navigateur
    black --check outils tests && ruff check outils tests

Une règle sans affichage se teste dans `tests/unit/` ; un parcours (saisie, reprise, largeur d'écran, sauvegarde) dans `tests/test_*.py`.

Un changement est terminé quand ces commandes passent toutes. Après un ajout de contenu, lancer aussi `npm run test:browser -- --complet`.

## Interdits : ils feraient perdre la progression des utilisateurs

- Changer ou réutiliser un identifiant d'exercice ou de formule, une clé de compétence ou un nom de niveau.
- Changer le nom d'une étape de leçon (`LESSON_STEPS`) ou de séance (`STEP_MODES`).
- Changer une clé de `src/core/persistence.js`, un nom court de `src/core/storage-formats.js` ou le format des sauvegardes.

## Code

- En-tête de chaque fichier : `@file`, `@author`, `@date`, `@license`.
- Chaque fonction est documentée : une phrase qui la décrit, une ou deux de plus seulement si besoin, puis `@param` et `@return`. Seules en sont dispensées les courtes fonctions fléchées passées en paramètre ou tenant en une expression.
- Indentation de 4 espaces. Noms explicites en anglais, commentaires et textes affichés en français.
- Un humain doit comprendre à la première lecture : pas de ligne dense ni de conditions imbriquées.
- Préférer un composant web réutilisable à du HTML recopié.
- L'état partagé va dans `store`, l'état propre à un composant dans `setState()`. Pas de variable globale.
- Un module par rôle, 420 lignes au plus. `src/learning/` et `src/math/` ne touchent jamais à la page.
- Ce que l'utilisateur tape passe par `renderFormula()` ou `escapeHtml()` avant d'entrer dans la page.
- Pas de dépendance à l'exécution.
- Compatible avec iOS 15 : ni `(?<=` ni `(?<!` dans les expressions régulières.

## Contenu

- Suivre le programme officiel de spécialité de première générale. Ce qui le dépasse est présenté comme un approfondissement.
- Tout contenu est original ou sous une licence compatible avec CC BY-SA 4.0. Ne recopier ni manuel, ni sujet d'examen.
- Les formats sont décrits dans `data/README.md`. `npm run check:content` tire chaque énoncé 40 fois : la bonne réponse doit être acceptée, les autres refusées.
- Ce contrôle ne sait pas si l'énoncé est juste. Vérifier chaque nouvelle famille d'exercices par un calcul indépendant, comme dans `tests/unit/content.test.js`, et relire plusieurs tirages.
- Une solution est rédigée ligne à ligne : la méthode, chaque étape du calcul, la conclusion. On écrit la formule, on remplace, on calcule, sans sauter d’étape. `npm run check` vérifie les égalités.

## Publier

Suivre « Publier une version » dans `README.md` : version et date dans `app.json`, puis `CHANGELOG.md`.
