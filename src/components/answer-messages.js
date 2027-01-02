/**
 * @file Conseils et messages du champ où l'on tape sa réponse.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

import { ANSWER_STATUS } from '../math/number-sets.js';

/** Ce qu'il faut corriger dans l'écriture, sans compter d'erreur. */
export const MESSAGES = {
    [ANSWER_STATUS.UNREADABLE]: 'Je n’arrive pas à lire cette réponse. Vérifiez son écriture.',
    [ANSWER_STATUS.OTHER_FORM]: 'C’est bien égal, mais ce n’est pas la forme demandée.',
    [ANSWER_STATUS.PARENTHESES]:
        'Ajoutez des parenthèses autour du dénominateur, par exemple 1/(2a) : regardez l’aperçu.',
    [ANSWER_STATUS.EXPONENT]:
        'Entourez tout l’exposant de parenthèses, par exemple e^(2x) : regardez l’aperçu.',
    [ANSWER_STATUS.NOT_COMPUTED]:
        'C’est bien égal, mais on demande la valeur : un nombre, sans cos ni sin.',
    [ANSWER_STATUS.APPROXIMATE]: 'Vous y êtes presque : donnez la valeur exacte, pas arrondie.',
};

export const NO_ANSWER_MESSAGE =
    'Terminez par une ligne qui donne la réponse, par exemple « donc x = 3 ».';

export const WORK_ADVICE =
    'Une ligne par étape, avec Entrée. Vous pouvez aussi écrire des phrases. La dernière ligne donne votre réponse.';

export const SINGLE_MESSAGE =
    'Vous donnez une seule solution. S’il y en a une autre, ajoutez-la sur la même ligne : x = 1 ou x = 2. Sinon, validez de nouveau.';

export const DRAFT_ADVICE =
    'Une ligne par étape, avec Entrée. Vous pouvez aussi écrire des phrases.';
