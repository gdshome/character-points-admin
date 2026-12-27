// A page where an administrator sees and changes every account's points of Character Rewards.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { accounts, admin, answer, cardFile, dataRoot, nameOf, readCard, Refused } from './lib.js';

export const info = { id: 'character-points-admin', name: 'Character Points Admin', description: 'See and change every account\'s points.' };

const LABEL = 'Character Points Admin';
const HERE = path.dirname(fileURLToPath(import.meta.url));

function rewards() {
    if (!globalThis.characterRewards) throw new Refused('This needs the server plugin of Character Rewards, version 2.3.0 or later.');
    return globalThis.characterRewards;
}

function list() {
    const all = rewards().all();
    return { accounts: accounts().sort().map(handle => ({ handle, characters: Object.entries(all[handle] ?? {}).map(([avatar, e]) => ({ avatar, name: e.name || avatar, points: e.points })).sort((a, b) => b.points - a.points) })) };
}

function change(request) {
    const { handle, avatar, add, set } = request.body;
    if (!accounts().includes(handle)) throw new Refused('There is no such account.');
    const known = rewards().of(handle);
    let name = Object.hasOwn(known, avatar) ? known[avatar].name : '';
    if (!name) {
        const card = cardFile(path.join(dataRoot(), handle, 'characters'), avatar);
        if (!card) throw new Refused('This account doesn\'t have that character.');
        name = nameOf(readCard(card));
    }
    const amount = Number(add ?? set);
    if (!Number.isInteger(amount) || Math.abs(amount) > 1e9) throw new Refused('Points are whole numbers.');
    return { points: add !== undefined ? rewards().add(handle, avatar, name, amount) : rewards().set(handle, avatar, name, amount) };
}

export async function init(router) {
    router.get('/status', answer(LABEL, request => ({ admin: !!request.user.profile.admin })));
    router.get('/manage', admin, (_, response) => response.set('Cache-Control', 'no-cache').sendFile('manage.html', { root: HERE, cacheControl: false }));
    router.get('/list', admin, answer(LABEL, list));
    router.post('/change', admin, answer(LABEL, change));
}
