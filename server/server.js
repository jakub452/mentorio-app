import e from "express";
const app = e();

app.use(e.json());

app.get('/api/hello', (req, res) => {
    res.json("hello", { ok: true })
})

app.listen(3000);