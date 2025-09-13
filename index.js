const express = require('express');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Array para almacenar las frases
let quotes = [
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    "No sueñes tu vida, vive tu sueño.",
    "La motivación nos impulsa a comenzar, pero el hábito nos mantiene en movimiento."
];

// GET /random/quotes → devuelve todas las frases
app.get('/random/quotes', (req, res) => {
    res.json(quotes);
});

// GET /random/quotes/random → devuelve una frase aleatoria
app.get('/random/quotes/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    res.json({ quote: quotes[randomIndex] });
});

// POST /random/quotes → agregar una nueva frase
app.post('/random/quotes', (req, res) => {
    const { quote } = req.body;
    if(!quote) {
        return res.status(400).json({ error: "Debes enviar la frase" });
    }
    quotes.push(quote);
    res.status(201).json({ message: "Frase agregada", quotes });
});

// Servidor escuchando
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
