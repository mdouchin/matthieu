/**
 * @file Valeurs où l'on compare deux expressions : égales là, elles le sont partout.
 * @author Michaël Douchin
 * @date 2026-12-31
 * @license GPL-3.0-or-later
 */

/**
 * Essais. Les valeurs de x ne sont ni entières, ni symétriques, pour ne pas tomber sur une égalité
 * de hasard ; h, dans un taux de variation, n'a pas de lien simple avec x ; n est un rang.
 */
export const SAMPLES = [
    { x: -2.7, h: -0.85, n: 1, u_n: 2.7, v_n: 0.6 },
    { x: -1.3, h: -0.38, n: 2, u_n: -1.3, v_n: 3.2 },
    { x: 0.4, h: 0.18, n: 3, u_n: 0.4, v_n: -2.1 },
    { x: 1.9, h: 0.68, n: 4, u_n: 5.9, v_n: 1.7 },
    { x: 3.1, h: 1.08, n: 7, u_n: -3.1, v_n: 4.4 },
];
