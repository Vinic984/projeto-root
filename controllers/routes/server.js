const express = require('express');
const itemsRoutes = require('./itemsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parse do body
app.use(express.json());

// Middleware para CORS (corrigido)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    next();
});

// Rotas
app.use('/api/items', itemsRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;