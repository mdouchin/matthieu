/**
 * @file Règles de qualité du code.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import jsdoc from 'eslint-plugin-jsdoc';
import globals from 'globals';

/** Fonctions qui doivent être documentées : toutes, sauf les courtes fonctions passées en paramètre. */
const DOCUMENTED_FUNCTIONS = [
    'FunctionDeclaration',
    'MethodDefinition',
    'VariableDeclarator > ArrowFunctionExpression[body.type="BlockStatement"]',
    'Property > FunctionExpression',
];

/** Étiquettes de l'en-tête de chaque fichier. */
const HEADER_TAG = { mustExist: true, preventDuplicates: true, initialCommentsOnly: true };

export default [
    { ignores: ['dist/', 'node_modules/'] },
    {
        files: ['**/*.js'],
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
        plugins: { jsdoc },
        settings: {
            jsdoc: {
                tagNamePreference: { returns: 'return', file: 'file' },
            },
        },
        rules: {
            // documentation
            'jsdoc/require-file-overview': [
                'error',
                {
                    tags: {
                        file: HEADER_TAG,
                        author: HEADER_TAG,
                        date: HEADER_TAG,
                        license: HEADER_TAG,
                    },
                },
            ],
            'jsdoc/require-jsdoc': [
                'error',
                {
                    require: { FunctionDeclaration: false, ClassDeclaration: true },
                    contexts: DOCUMENTED_FUNCTIONS,
                },
            ],
            'jsdoc/require-description': 'error',
            'jsdoc/require-param': ['error', { checkDestructured: false }],
            'jsdoc/require-param-type': 'error',
            'jsdoc/require-param-description': 'error',
            'jsdoc/require-returns': ['error', { forceRequireReturn: true }],
            'jsdoc/require-returns-type': 'error',
            'jsdoc/check-param-names': ['error', { checkDestructured: false }],
            'jsdoc/check-tag-names': ['error', { definedTags: ['date'] }],
            // lisibilité
            complexity: ['error', 12],
            curly: 'error',
            'id-length': ['error', { min: 2, properties: 'never', exceptions: ['i', 'j'] }],
            'max-depth': ['error', 3],
            'max-lines': ['error', 420],
            'max-lines-per-function': ['error', { max: 75, skipComments: true }],
            'max-statements-per-line': ['error', { max: 1 }],
            'no-nested-ternary': 'error',
            'no-sequences': 'error',
            'no-undef': 'error',
            'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
            'no-var': 'error',
            'prefer-const': 'error',
        },
    },
];
