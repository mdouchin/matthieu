<img src="assets/logo.svg" width="96" alt="">

# Matthieu

Application libre pour la spécialité mathématiques de première générale. Une seule page HTML, sans compte ni publicité, utilisable hors connexion.

Pour les élèves de première, la révision du bac et l'entrée en terminale. Cinq chapitres sont écrits : **les suites numériques**, **le second degré**, **la dérivation**, **les variations des fonctions** et **les probabilités conditionnelles**.

- Un accueil qui liste les chapitres, avec l'avancement de chacun et la leçon en cours
- Un parcours en quatre étapes par leçon : lire, apprendre les formules, s'exercer de ★ à ★★★, résoudre des problèmes
- Une carte de chaque chapitre : acquis, en cours, fragile, à faire
- Révisions du jour, espacées de plus en plus, tous chapitres confondus
- 87 formules et propriétés à savoir par cœur, réunies par chapitre dans « À retenir »
- Un bilan de départ par chapitre, sur ce qu'il faut déjà savoir
- 371 questions à nombres variables : on tape sa réponse ou on la choisit
- Sur téléphone, un clavier de maths remplace celui du système
- Tableaux de variations à compléter : valeurs, signe de la dérivée et flèches
- Lecture de courbes, d'arbres pondérés et de tableaux croisés
- 25 démonstrations à remettre dans l'ordre
- 37 problèmes guidés, corrigés question par question, dont 4 en deux parties : étude d'une fonction, puis situation concrète
- 56 fiches de cours, avec recherche
- Des exercices au choix : un chapitre ou une leçon, une difficulté, et 10, 20 ou 30 minutes
- Tests par niveau, et devoir blanc chronométré noté sur 20
- Automatismes : une courte séance de calcul mental par jour, selon la liste officielle de l'épreuve anticipée
- Une série, un test et un devoir peuvent rester en cours : on les reprend ou on les abandonne depuis l'accueil

Le contenu suit le programme officiel de spécialité de première générale. Il n'a pas été relu par un professeur de mathématiques. Corrections bienvenues.

## Un exercice, du calcul à la solution

<img src="docs/ecrire-une-reponse.gif" width="360" alt="Résolution de x² + 7x + 6 = 0 sur un téléphone : une phrase, le discriminant, une erreur de calcul marquée « à revoir » puis corrigée, et les deux solutions données par une phrase.">

1. On écrit son calcul ligne à ligne. Entrée, en bas à droite du clavier, passe à la ligne suivante. On peut aussi écrire des phrases, avec la touche « abc » : `src/math/prose.js` sépare les mots des calculs, et lit la réponse à la fin de la dernière ligne.
2. Chaque égalité est vérifiée : ✓ si elle est juste, « à revoir » sinon, sans compter d'erreur.
3. On touche une ligne pour la corriger.
4. La dernière ligne est la réponse. Deux solutions peuvent s'écrire sur deux lignes, `x1 = …` puis `x2 = …`.
5. Après « Valider », la solution montre chaque étape, sous le calcul de l'élève.

L'appli montre la même animation, plus légère, avec le lien « Voir un exemple ». Pour la refaire quand l'écran change : `npm run build && python3 outils/demo.py && npm run build` (demande Playwright et Pillow).

## Le parcours

Les règles sont dans `src/learning/path.js` (étapes et états), `path-plans.js` (choix des questions), `path-series.js` (séries, mini-test) et `path-diagnosis.js` (recherche de ce qui manque).

| Étape     | Contenu                                                          | Validée quand                   |
| --------- | ---------------------------------------------------------------- | ------------------------------- |
| Lire      | La fiche de cours                                                | elle est ouverte                |
| Formules  | Les formules de la fiche                                         | toutes sont écrites sans modèle |
| S'exercer | Les exercices courts, de ★ (une idée) à ★★★ (chercher, combiner) | 2 ★, 2 ★★ et 1 ★★★ sont réussis |
| Problèmes | Problèmes et démonstrations                                      | 2 sont réussis                  |

- Une formule nouvelle a un seul entraînement (compléter, trouver l'erreur ou l'appliquer à une phrase), puis s'écrit en entier. « Je la connais » (`mastery.js`) passe directement à l'écriture.
- « S'exercer » pose deux exercices par niveau, du plus simple au plus dur. Un niveau où l'on a assez réussi n'est plus posé.
- Les étoiles sont les niveaux `bases`, `methodes` et `defis` des données. Chaque leçon qui a des exercices courts en a au moins trois à chaque niveau : un test le vérifie.
- L'ancienne étape `apply` (« Appliquer ») a été réunie à `train` : son nom reste dans les parcours enregistrés et ne doit pas resservir.
- Une étape sans exercice n'existe pas ; s'il y a moins d'exercices que demandé, il faut tous les réussir.
- Pour sauter des étapes, on réussit sans faute un mini-test de trois questions au plus, prises dans ces étapes.
- À la deuxième erreur d'une série, deux formules de la leçon sont posées. Si elles sont ratées, l'application renvoie aux formules ; sinon, à l'étape précédente ou à la fiche.
- Une étape validée devient fragile quand une erreur la fait repasser sous son but. Elle ne bloque pas la suite : les révisions la consolident.

## Les révisions

Les règles sont dans `src/learning/reviews.js`. Un exercice ou une formule réussis reviennent après 1, 3, 7, 21, puis 60 jours.

- L'accueil les annonce sur une ligne, absente quand il n'y a rien à revoir. Ce que l'on a vu le jour même attend le lendemain.
- Une série compte dix questions, et jusqu'à vingt si le retard s'accumule. Un test simule 180 jours pour vérifier que ce retard reste contenu.
- La tranche `daily` de l'état garde la série commencée, pour la reprendre avec les mêmes nombres.

## Construire et tester

    npm install                # une fois
    npm run build              # écrit dist/index.html
    npm run check:content      # tire chaque énoncé 40 fois et contrôle chaque réponse
    npm run check              # idem, plus la documentation, les en-têtes et la mise en forme
    npm run test:unit          # moteur de maths, règles et contenu, sans navigateur : quelques secondes
    npm test                   # tout, en moins de trois minutes : contenu, règles, construction, parcours en navigateur ; demande : pip install playwright && playwright install chromium

`dist/index.html` contient toute l'application, en 1,5 Mo environ : on peut l'ouvrir directement ou la mettre en ligne. Les outils installés par npm ne servent qu'à la construction : la page finale n'a aucune dépendance.

Ouvrir `dist/index.html#test` contrôle les données dans le navigateur.

## Organisation

| Dossier           | Contenu                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/main.js`     | Démarrage de l'application                                                                                                                 |
| `src/core/`       | Socle : état central (`store.js`, `state.js`), enregistrement, base des composants, passage d'un écran à l'autre, textes, dates, hasard    |
| `src/math/`       | Moteur de maths : lecture et affichage des formules, correction des réponses, tirage des nombres, courbes, tableaux de variations et plans |
| `src/content/`    | Contenu pédagogique : chapitres, compétences, exercices, fiches                                                                            |
| `src/learning/`   | Règles d'apprentissage, sans affichage : progression, révisions, tests, devoir, sauvegarde                                                 |
| `src/components/` | Composants web réutilisables                                                                                                               |
| `src/exercises/`  | Un composant par sorte d'exercice : question, formule, démonstration, problème                                                             |
| `src/layout/`     | Éléments communs à tous les écrans : navigation, bandeau                                                                                   |
| `src/screens/`    | Les écrans, un dossier par partie de l'application                                                                                         |
| `src/styles/`     | Les feuilles de style, par thème                                                                                                           |
| `build/`          | Construction de la page                                                                                                                    |
| `data/`           | Tout le contenu, en Markdown, un dossier par chapitre. Décrit dans `data/README.md`.                                                       |
| `assets/`         | La police Nunito, le logo et les icônes (refaits par `outils/logo.py`)                                                                     |
| `docs/`           | Images de la documentation                                                                                                                 |
| `outils/`         | Fabrication du logo, et enregistrement de la démonstration animée (`outils/demo.py`)                                                       |
| `tests/unit/`     | Les tests unitaires, sans navigateur                                                                                                       |
| `tests/`          | Les parcours dans un vrai navigateur : `npm run test:browser`                                                                              |

Les dépendances vont dans un seul sens : `core` ← `math` ← `content` ← `learning` ← `components` ← `exercises` ← `screens`. Une règle d'apprentissage ne touche jamais à l'affichage. Seule exception : `src/learning/content-check.js` appelle les fonctions d'affichage de `src/math/`, pour vérifier que chaque formule s'écrit.

## Moteur de maths

Les énoncés contiennent des formules entre deux signes `$` et des nombres variables entre accolades :

    Factorisez $f(x) = x^2 - {r+s}x + {r*s}$.

1. `template.js` tire les nombres et remplit les accolades. La même graine donne toujours les mêmes nombres : un exercice se retrouve par son repère, `sd-fac-04#1234`.
2. `parser.js` lit la formule, `tidy.js` l'allège (`1x` devient `x`, `+ -3` devient `- 3`), `display.js` l'affiche en HTML et en texte simple.
3. `answer.js` corrige ce que l'on tape, avec `number-sets.js` (nombres et ensembles), `intervals.js` et `forms.js` (forme demandée). `1/2`, `2/4` et `0,5` sont égaux. Une expression juste mais pas dans la forme demandée est signalée, sans compter d'erreur.
4. `work.js` vérifie un calcul écrit ligne à ligne, et `prose.js` en sépare les mots.
5. `figure.js` dessine une figure selon le début de sa description : `curve.js` pour les courbes, `table.js` pour les tableaux de variations, `plan.js` pour les figures géométriques, `tree.js` pour les arbres pondérés, `grid.js` pour les tableaux croisés, `cloud.js` pour les nuages de points, `program.js` pour les programmes en Python. Une nouvelle figure s'ajoute aussi à `FIGURE_PATTERN` dans `build/sheets.js`.

## Automatismes

- `data/automatisms/<thème>/` contient un fichier par savoir-faire, avec sa méthode rapide. Les thèmes sont dans `src/content/automatism-themes.js`.
- Le groupe « À l'épreuve du bac » suit la liste du Bulletin officiel n° 24 du 12 juin 2025, pour l'année 2025-2026. Vérifier chaque année si elle change. « En complément » vient du programme de seconde et du document Éduscol d'août 2019.
- `src/learning/automatism-picker.js` choisit les questions : ce qui est à revoir, puis des nouveautés, avec un thème différent à chaque fois.
- `src/learning/automatism-series.js` mène la séance : six questions, les erreurs reposées à la fin, le temps compté sans être montré.
- Ces questions ont leur progression, mais ne comptent ni dans le niveau estimé, ni dans les tests, ni dans les révisions de l'accueil.

## Travaux en cours

- `src/learning/running-work.js` décrit ce qui peut rester en cours : une série, un test et un devoir au plus.
- Un bouton qui change d'écran pendant un travail passe par `leaveTo()`. Un bouton qui en démarre un passe par `startInstead()`, ou `openStep()` pour une étape de leçon.
- `src/learning/saved-series.js` enregistre la série à chaque changement, dans la tranche `savedSeries`. Les tests, les devoirs et les révisions ont déjà leur tranche.
- La question posée est dans la tranche `dialog`, affichée par `<m-dialog>`.

## Clavier de l'application

Sur un écran tactile, un champ marqué `data-keyboard` n'ouvre pas le clavier du téléphone. `src/components/math-keyboard.js` suit le curseur, s'ouvre en bas de l'écran et écrit dans ce champ. Ses touches sont dans `keyboard-keys.js`, selon la sorte de réponse ; les lettres viennent de l'énoncé et de la correction (`src/content/letters.js`), puis du chapitre (`chapters.js`). Un champ étend `AnswerField` : il fournit `submit()`, `giveUp()`, `goNext()` et `getNextKey()`. Le choix de l'élève (`usesPhoneKeyboard`) est retenu.

## État central

Tout ce que l'application sait est dans `store` (`src/core/state.js`), découpé en tranches : `progress`, `journal`, `series`, `daily`, `tests`, `route`…

    store.get('series')                          // lire
    store.patch('series', { position: 3 })       // changer quelques champs
    store.subscribe(['series'], callback)        // être prévenu

- Les tranches de `src/core/persistence.js` sont enregistrées dans le navigateur à chaque changement.
- Un composant ne change la progression que par les fonctions de `src/learning/`.
- Ce qui ne concerne qu'un composant (une case cochée, un bouton armé) reste dans son `state`, changé par `setState()`.

## Écrire un composant

    /** Compteur : <m-counter label="Exercices"></m-counter>. */
    class CounterComponent extends Component {
        static slices = ['journal'];            // redessiné quand cette tranche change

        /**
         * Affiche le compteur.
         *
         * @return {string} HTML.
         */
        render() {
            return `<button data-action="reset">${this.getAttribute('label')}</button>`;
        }

        /**
         * Remet le compteur à zéro. Appelée par data-action.
         *
         * @return {void}
         */
        reset() {}
    }

    defineComponent('m-counter', CounterComponent);

Les valeurs simples passent par des attributs, les objets et les fonctions par `setProps()`. Il n'y a pas de shadow DOM, pour garder un style commun. Ajouter ensuite le fichier à l'`index.js` de son dossier.

## Règles à respecter

Les agents de code (Claude Code, Codex, Cursor…) lisent ces règles dans `AGENTS.md`.

- **Ne jamais changer ni réutiliser un identifiant d'exercice** : il relie l'exercice à la progression enregistrée.
- **Ne jamais changer un nom enregistré** : les clés de `src/core/persistence.js`, les noms courts de `src/core/storage-formats.js`, les compétences et les niveaux.
- Chaque fichier commence par un en-tête (description, auteur, date, licence), et chaque fonction a sa documentation avec `@param` et `@return`. Seules les fonctions fléchées courtes, passées en paramètre ou tenant en une expression, en sont dispensées.
- Indentation de 4 espaces, 420 lignes par fichier au plus, pas de conditions imbriquées sur une ligne. `npm run check` le vérifie.
- Pas de `(?<=` ni de `(?<!` dans les expressions régulières : ils bloquent les iPhone restés à iOS 15.

## Ajouter un chapitre

1. Déclarer ses compétences dans `src/content/skills.js` : un groupe par activité (calculer, lire, raisonner, chercher). Leurs clés commencent par deux lettres propres au chapitre.
2. Créer un dossier du nom du chapitre dans chaque dossier de `data/` : `sheets/`, `formulas/`, `questions/`, `problems/`, `proofs/` et `checks/`. Les fiches se suivent dans l'ordre du cours : leur nom de fichier commence par leur rang.
3. Dans `src/content/chapters.js`, ajouter `letters` (les lettres courantes, pour le clavier), et `hasEvents` si l'on y tape des événements.
4. Si le chapitre demande une nouvelle sorte de réponse ou de figure, voir « Réponses et correction » dans `AGENTS.md`, et `src/math/figure.js`.
5. Passer `isReady` à `true` : `npm run check` dit ce qui manque encore. L'icône est déjà dans `src/content/chapter-icons.js`.
6. Vérifier les résultats par un calcul indépendant dans `tests/unit/content.test.js`, puis lancer `npm test`.

Ordre de grandeur d'un chapitre : dix fiches, une quinzaine de formules, quatre-vingt-dix exercices courts, huit problèmes, cinq démonstrations et six questions de bilan.

## Publier une version

1. Changer `version` dans `app.json` et `package.json`, `date` dans `app.json`, et compléter `CHANGELOG.md`.
2. Construire et tester.
3. Sur GitHub, déposer `dist/index.html` à la racine de la branche `main` (Add file > Upload files). GitHub Pages sert cette branche (Settings > Pages > Deploy from a branch).

Les autres fichiers de `dist/` (icônes, `manifest.json`, `service-worker.js`) sont aussi à la racine, et ne changent presque jamais : les déposer seulement s'ils ont changé.

## Installer sur un téléphone

Ouvrir le site dans Safari (iPhone) ou Chrome (Android), puis l'ajouter à l'écran d'accueil. `src/service-worker.js` garde l'application sur l'appareil : elle s'ouvre sans réseau, et prend la dernière version en ligne quand il y en a une. La progression de l'icône est à part de celle du navigateur : la transférer avec Progrès > Sauvegarde.

## Auteur et licences

© 2026 Michaël Douchin. Le code et le contenu ont été écrits avec Claude (Anthropic). L'architecture vient de [Germaine](https://github.com/mdouchin/germaine), du même auteur.

| Partie                                                         | Licence                          |
| -------------------------------------------------------------- | -------------------------------- |
| Code (`src/`, `build/`, `outils/`, `tests/`)                   | GPL-3.0-or-later, voir `LICENSE` |
| Contenu (`data/`) et logo                                      | CC BY-SA 4.0, voir `licences/`   |
| Police (`assets/nunito.woff2`) : © The Nunito Project Authors | OFL 1.1                          |

Matthieu n'est lié ni au ministère de l'Éducation nationale, ni à aucun organisme d'examen.
