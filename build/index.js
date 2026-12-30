/**
 * @file Construction de la page.
 * @author Michaël Douchin
 * @date 2026-12-28
 * @license GPL-3.0-or-later
 */

import fs from 'node:fs';
import * as esbuild from 'esbuild';
import { contentPlugin } from './content-module.js';
import { getPath, listFiles, readJson, readText } from './paths.js';

/** Plus ancien navigateur pris en charge : l'iPhone 7 s'arrête à iOS 15. */
const OLDEST_BROWSER = 'safari15';

/**
 * Assemble les modules JavaScript en un seul script, sans le réduire, pour qu'il reste lisible.
 *
 * @return {Promise<string>} Code du script.
 */
async function bundleScript() {
    const result = await esbuild.build({
        entryPoints: [getPath('src', 'main.js')],
        bundle: true,
        write: false,
        format: 'iife',
        target: OLDEST_BROWSER,
        charset: 'utf8',
        plugins: [contentPlugin],
    });
    const [{ text }] = result.outputFiles;
    if (/\(\?<[=!]/.test(text)) {
        throw new Error('(?<= et (?<! bloquent toute la page avant Safari 16.4');
    }
    return text;
}

/**
 * Assemble les feuilles de style, avec la police.
 *
 * @return {Promise<string>} Feuille de style complète.
 */
async function bundleStyles() {
    const result = await esbuild.build({
        entryPoints: [getPath('src', 'styles', 'index.css')],
        bundle: true,
        write: false,
        charset: 'utf8',
        loader: { '.woff2': 'dataurl' },
    });
    return result.outputFiles[0].text;
}

/**
 * Remplit un repère de la page.
 *
 * @param {string} page Page.
 * @param {string} mark Repère, présent une seule fois.
 * @param {string} content Contenu à mettre à la place.
 * @return {string} Page complétée.
 */
function fillMark(page, mark, content) {
    if (page.split(mark).length !== 2) {
        throw new Error(`repère absent ou en double : ${mark}`);
    }
    return page.replace(mark, () => content);
}

/**
 * Construit la page : tout est dans un seul fichier.
 *
 * @return {Promise<string>} HTML.
 */
async function buildPage() {
    const app = readJson('app.json');
    if (!/^\d+\.\d+\.\d+$/.test(app.version)) {
        throw new Error(`version invalide : ${app.version}`);
    }
    const year = app.date.slice(0, 4);
    const notice = [
        `${app.nom} ${app.version} – © ${year} ${app.auteur}`,
        'Programme libre, sans aucune garantie. Code : GPL-3.0-or-later. Contenu : CC BY-SA 4.0.',
    ].join('\n');
    const logo = encodeURIComponent(readText('assets', 'logo.svg'));
    const marks = {
        '{{title}}': `${app.nom} – ${app.accroche}`,
        '{{notice}}': notice,
        '{{logo}}': `data:image/svg+xml,${logo}`,
        '/*{{styles}}*/': await bundleStyles(),
        '/*{{script}}*/': await bundleScript(),
    };
    const template = readText('src', 'page.html');
    return Object.entries(marks).reduce(
        (page, [mark, content]) => fillMark(page, mark, content),
        template,
    );
}

/**
 * Écrit dans dist/ la page, ses icônes et le fichier qui la garde sur l'appareil. La même page
 * sert en ligne et hors connexion.
 *
 * @return {Promise<void>}
 */
async function writeDistribution() {
    const page = await buildPage();
    fs.rmSync(getPath('dist'), { recursive: true, force: true });
    fs.mkdirSync(getPath('dist'), { recursive: true });
    fs.writeFileSync(getPath('dist', 'index.html'), page);
    console.log(`dist/index.html : ${Math.round(Buffer.byteLength(page) / 1000)} ko`);
    fs.copyFileSync(getPath('src', 'service-worker.js'), getPath('dist', 'service-worker.js'));
    for (const fileName of listFiles('assets/icones', '')) {
        fs.copyFileSync(getPath('assets', 'icones', fileName), getPath('dist', fileName));
    }
}

await writeDistribution();
