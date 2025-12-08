const mysql = require('mysql2');
require('dotenv').config();

// Création du pool de connexions (plus efficace qu'une simple connexion)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// On transforme le pool pour utiliser les Promesses (async/await)
const db = pool.promise();

// Petit test pour voir si ça marche au démarrage
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Erreur de connexion MySQL :', err.code);
    console.error('vérifie ton mot de passe dans le fichier .env !');
  } else {
    console.log('✅ Connecté à la base de données MySQL !');
    connection.release();
  }
});

module.exports = db;