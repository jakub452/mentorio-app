import { Router } from "express";
import { hashPassword } from '../password.js'
import { pool } from "../../db.js";
export const router = Router();

const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const roles = ['user', 'teacher'];



router.post('/register', async (req, res) => {
    const { email, name, password, role } = req.body ?? {};
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!emailRegEx.test(cleanEmail)) {
        return res.status(400).json({ ok: false, error: 'Niepoprawny email' })
    }
    const cleanName = typeof name === 'string' ? name.trim() : '';
    if (cleanName.length < 2 || cleanName.length > 50) {
        return res.status(400).json({ ok: false, error: 'Niepoprawne imie' })
    }
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        return res.status(400).json({ ok: false, error: 'Niepoprawne haslo' })
    }
    if (!roles.includes(role)) {
        return res.status(400).json({ ok: false, error: 'Niepoprawna rola' })
    }


    try {
        const hash = await hashPassword(password);
        const { rows } = await pool.query(
            'INSERT INTO users (email, name, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role',
            [cleanEmail, cleanName, hash, role]
        )
        return res.status(201).json({ ok: true, user: rows[0] });
    } catch (err) {
        if(err.code === '23505'){
            return res.status(409).json({ ok: false, error: 'Email juz istnieje' })
        }
        console.error(err.message)
        return res.status(500).json({ ok: false, error: 'Wystąpił błąd podczas rejestracji' });
    }
})
