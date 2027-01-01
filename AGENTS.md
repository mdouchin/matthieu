# Consignes pour les agents de code

Matthieu est une application libre pour la spécialité mathématiques de première générale. Elle tient dans une seule page HTML, sans dépendance à l'exécution. Lire `README.md` pour l'organisation, le moteur de maths, l'état central et l'écriture d'un composant ; `data/README.md` pour le format du contenu.

Elle sert surtout sur un téléphone, par un élève seul. En cas de doute, choisir ce qui se comprend sans explication sur un écran de 320 px.

## Commandes

    npm install && npm run build   # écrit dist/index.html
    npm run check                  # contenu, documentation, en-têtes, mise en forme
    npm run test:unit              # moteur de maths, règles et structure, sans navigateur : quelques secondes
    npm test                       # tout, dans cet ordre : check, tests unitaires, construction, parcours en navigateur
    black --check outils tests && ruff check outils tests

Un changement est terminé quand `npm test` et la ligne `black` passent. L'ensemble tient en moins de trois minutes : le garder ainsi.

- Une règle sans affichage se teste dans `tests/unit/` ; un parcours (saisie, reprise, largeur d'écran, sauvegarde) dans `tests/test_*.py`.
- Une règle n'est vérifiée qu'à un endroit. Les nombres tirés et les réponses acceptées le sont par `npm run check:content` ; le navigateur n'affiche chaque exercice qu'une fois, avec son tirage le plus large (`tests/test_exercises.py`).
- Un test utile échoue quand on casse la règle qu'il protège : la casser exprès pour le vérifier.
- Un délai se teste avec une fausse horloge (`mock.timers`, `page.clock`), pas en attendant.
- Un bug corrigé a son test, écrit d'abord pour le reproduire.
- Un test ne dépend pas du hasard : donner la graine d'un exercice (`sd-equ-04#1`) et la forme d'une formule (`#3` pour l'écrire en entier).
- Regarder le résultat : une capture à 320 et 360 px, en clair et en sombre. Les tests ne voient ni une couleur fausse, ni une ligne coupée.

## Interdits : ils feraient perdre la progression des utilisateurs

- Changer ou réutiliser un identifiant d'exercice, de formule, de fiche ou de chapitre, une clé de compétence ou un nom de niveau.
- Changer le nom d'une étape de leçon (`LESSON_STEPS`) ou de révision (`STEP_MODES`).
- Changer une clé de `src/core/persistence.js`, un nom court de `src/core/storage-formats.js` ou le format des sauvegardes. Ajouter est permis.
- Changer le numéro d'une forme de formule (`FORMULA_FORMS`) : il est dans les repères enregistrés.

## Code

- En-tête de chaque fichier : `@file`, `@author`, `@date`, `@license`.
- Chaque fonction est documentée : une phrase qui la décrit, une ou deux de plus seulement si besoin, puis `@param` et `@return`. Seules en sont dispensées les courtes fonctions fléchées passées en paramètre ou tenant en une expression.
- Le type d'un `@param` est vrai : un objet qui circule a son `@typedef`, à compléter quand il gagne un champ. Une constante dont le nom ne suffit pas a son commentaire.
- Indentation de 4 espaces. Noms explicites en anglais, commentaires et textes affichés en français.
- Un humain doit comprendre à la première lecture : pas de ligne dense ni de conditions imbriquées.
- Un module par rôle, 420 lignes au plus. Au-delà de 350, chercher le rôle à sortir.
- Les dépendances vont dans un seul sens : `core` ← `math` ← `content` ← `learning` ← `components` ← `exercises` ← `screens`. `tests/unit/structure.test.js` le vérifie. `src/learning/` et `src/math/` ne touchent jamais à la page.
- Une règle n'est écrite qu'une fois : ce qui est à revoir vient de `reviews.js`, l'état d'une leçon de `path.js`, l'égalité de deux réponses de `answer.js`.
- Ce qui dépend d'un chapitre est une donnée de `src/content/chapters.js`, jamais un test sur son identifiant.
- Préférer un composant web réutilisable à du HTML recopié. Un champ de réponse étend `AnswerField`.
- L'état partagé va dans `store`, l'état propre à un composant dans `setState()`. Pas de variable globale.
- Il n'y a pas de shadow DOM : une classe CSS vaut pour toute la page. Avant d'en créer une, chercher si le nom sert déjà (`done`, `goal`, `now`…).
- Ce que l'utilisateur tape passe par `renderFormula()`, `renderPreview()` ou `escapeHtml()` avant d'entrer dans la page.
- Pas de dépendance à l'exécution.
- Compatible avec iOS 15 : ni `(?<=` ni `(?<!` dans les expressions régulières, ni méthode plus récente comme `findLast`.

## Réponses et correction

- Seule une réponse fausse compte comme une erreur. Une écriture illisible, une forme à reprendre ou un arrondi donnent un message, sans pénalité.
- Une réponse égale mais pas dans la forme demandée est refusée : recopier l'énoncé ne doit jamais suffire.
- Un message affiché avant la correction ne dit pas si la réponse est juste.
- Une nouvelle sorte de réponse (`expect`) se déclare à cinq endroits : la correction dans `src/math/answer.js`, l'exemple et les touches d'ordinateur dans `src/components/field-keys.js`, le clavier dans `keyboard-keys.js`, les messages dans `answer-messages.js`, et le tableau de `data/README.md`. Si elle ne tient pas sur une ligne, lui faire un composant comme `variation-table.js`.

## Contenu

- Suivre le programme officiel de spécialité de première générale. Ce qui le dépasse est présenté comme un approfondissement.
- Tout contenu est original ou sous une licence compatible avec CC BY-SA 4.0. Ne recopier ni manuel, ni sujet d'examen.
- `npm run check:content` tire chaque énoncé 40 fois : la bonne réponse doit être acceptée, les autres refusées. Il refuse aussi un chapitre prêt mais incomplet.
- Ce contrôle ne sait pas si l'énoncé est juste. Vérifier chaque nouvelle famille d'exercices par un calcul indépendant, comme dans `tests/unit/content.test.js`, et relire plusieurs tirages.
- L'application vouvoie l'élève. Phrases courtes, sans jargon.

Une leçon est bonne si l'élève peut faire ses exercices avec sa seule fiche :

- **Fiche** : toute technique demandée par un exercice ou un coup de pouce y figure, avec sa formule et un exemple calculé. On nomme la règle utilisée (« identité remarquable $a^2 - b^2$ »), même quand elle vient d'une autre leçon.
- **Ordre** : un exercice n'utilise rien qui arrive dans une leçon suivante.
- **Énoncé** : une seule lecture possible. Chaque lettre, fonction ou équation est présentée avant de servir.
- **Problème** : chaque question dit d'où vient ce qu'elle utilise, surtout après une question qui a fait un détour.
- **Solution** : rédigée ligne à ligne, la méthode, chaque étape du calcul, la conclusion. On écrit la formule, on remplace, on calcule, sans sauter d'étape. `npm run check` vérifie les égalités.
- **Formules** : varier les questions (trou, erreur à trouver, situation) plutôt que répéter la même.

## Ajouter un chapitre

Suivre « Ajouter un chapitre » dans `README.md`. Écrire une leçon complète, la montrer, puis continuer sur ce modèle.

## Publier

Suivre « Publier une version » dans `README.md` : version et date dans `app.json` et `package.json`, puis `CHANGELOG.md`. L'auteur met en ligne lui-même.
