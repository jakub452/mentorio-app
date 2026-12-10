import e from "express";
import { pool } from "./db.js";
const app = e();

app.use(e.json());

app.get('/api/hello', (req, res) => {
    res.json("hello", { ok: true })
})

app.get('/api/health', async(req, res) => {
    try {
        const { rows } = await pool.query('SELECT now() AS czas_bazy');
        res.json({ ok: true, ...rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ ok: false, error: 'Brak połączenia z bazą' });
    }
})

app.get('/api/tutors', async(req, res) => {
    try {
        const { rows } = await pool.query("SELECT * FROM tutors ORDER BY id");
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ ok: false, error: 'wystąpił błąd podczas pobierania danych' })
    }
})

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Serwer działa na http://localhost:${port}`));