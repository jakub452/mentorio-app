// scrypt$131072$8$1$<sól w base64>$<hash w base64>
import { scrypt, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const N = 2 ** 17;
const r = 8;
const p = 1;
const KEYLEN = 64;
const MAXMEM = 256 * 1024 * 1024;

export async function hashPassword(pass) {
    const salt = randomBytes(16);
    const hash = await scryptAsync(pass.normalize('NFC'), salt, KEYLEN, { N, r, p, maxmem: MAXMEM });
    return `scrypt$${N}$${r}$${p}$${salt.toString('base64')}$${hash.toString('base64')}`;
}

export async function verifyPassword(pass, stored) {
    const parts = stored.split('$');
    if(parts.length !== 6 || parts[0] !== 'scrypt') return false;
    const [, storedN, storedR, storedP, saltB64, hashB64] = parts;
    const salt = Buffer.from(saltB64, 'base64');
    const expected = Buffer.from(hashB64, 'base64');
    if (expected.length !== KEYLEN) return false;

    const actual = await scryptAsync(pass.normalize('NFC'), salt, expected.length, {
        N: Number(storedN),
        r: Number(storedR),
        p: Number(storedP),
        maxmem: MAXMEM,
    });

    return actual.length === expected.length && timingSafeEqual(actual, expected);
}

