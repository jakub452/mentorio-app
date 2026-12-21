// scrypt$131072$8$1$<sól w base64>$<hash w base64>
import { scrypt, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

export function hashPassword(pass) {
    const salt = randomBytes(16);
    
}

export function verifyPassword(pass, stored) {

}

