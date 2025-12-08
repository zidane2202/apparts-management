const express = require('express');
const cors = require('cors');
require('dotenv').config();
const chatRoutes = require('./src/routes/chatRoutes'); // <--- AJOUT 1

const app = express();

app.use(cors());
app.use(express.json());

require('./src/config/db');

app.get('/', (req, res) => {
  res.send('API Immo-IA est en ligne !');
});

// Routes API
app.use('/api/chat', chatRoutes); // <--- AJOUT 2 : Toutes les requêtes vers /api/chat iront vers notre routeur

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur Backend lancé sur http://localhost:${PORT}`);
});