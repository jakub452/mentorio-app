import { Router } from "express";
import { pool } from "../../db.js";
import { verifyPassword, hashPassword } from "../password.js";

export const router = Router();
const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const fakeHash = await hashPassword('dummypasswordxdlol420');
router.post('/login', async (req, res) => {
    const { email, password } = req.body ?? {};
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!emailRegEx.test(cleanEmail)) {
        return res.status(400).json({ ok: false, error: 'Nieprawidłowe dane' })
    }
    if (typeof password !== 'string' || password.length < 1) {
        return res.status(400).json({ ok: false, error: 'Nieprawidłowe dane' })
    }
    try {
        const { rows } = await pool.query(
            'SELECT id, email, name, role, password_hash FROM users WHERE email = $1',
            [cleanEmail]
        )
        const user = rows[0]
        const valid = await verifyPassword(password, user?.password_hash ?? fakeHash)
        if (!valid || !user) {
            return res.status(401).json({ ok: false, error: 'Nieprawidłowe dane' })
        }
        return res.status(200).json({
            ok: true,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        })

    } catch (err) {
        console.error(err.message)
        return res.status(500).json({ ok: false, error: 'Wystąpił błąd podczas logowania' })
    }

});


