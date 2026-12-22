import e from "express";
import { pool } from "./db.js";
import { router as registerRouter } from "./auth/routes/register.js";
import { router as loginRouter } from "./auth/routes/login.js";
const app = e();

app.use(e.json({ limit: '10kb' }));
app.use('/api/auth', registerRouter);
app.use('/api/auth', loginRouter);

app.get('/api/hello', (req, res) => {
    res.json({ message: 'hello', ok: true });
});

app.get('/api/health', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT now() AS czas_bazy');
        res.json({ ok: true, ...rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ ok: false, error: 'Brak połączenia z bazą' });
    }
});

app.get('/api/tutors', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM tutors ORDER BY id');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ ok: false, error: 'Wystąpił błąd podczas pobierania danych' });
    }
});

app.get('/api/tutor/:id', async (req, res) => {
    const id = Number(req.params.id)
    if(!Number(id) || id < 0 || !Number.isInteger(id)) return res.status(400).json({ ok: false, error: 'Podano niewłaściwą wartość w miejscu id' })
    try {
        const { rows } = await pool.query('SELECT * FROM tutors WHERE id = $1', [id]);
        if (!rows[0]) {
            return res.status(404).json({ ok: false, error: 'Nie znaleziono korepetytora' });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ ok: false, error: 'Wystąpił błąd podczas pobierania korepetytora' });
    }
});

app.get('/api/slots/:id', async (req, res) => {
    const id = Number(req.params.id)
    if(!Number(id) || id < 0 || !Number.isInteger(id)) return res.status(400).json({ ok: false, error: 'Podano niewłaściwą wartość w miejscu id' })
    try {
        const { rows } = await pool.query('SELECT * FROM available_slots WHERE tutor_id = $1', [id]);
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ ok: false, error: 'Wystąpił błąd podczas pobierania terminów' });
    }
});



const port = process.env.PORT || 3000;
app.listen(port, '127.0.0.1', () => console.log(`Serwer działa http://localhost:${port}/api/hello`));