const express = require('express');
const itemsRoutes = require('../controllers/routes/itemsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/items', itemsRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
