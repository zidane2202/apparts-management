const db = require('../config/db');
const { generateResponse } = require('../services/aiService');

exports.handleChat = async (req, res) => {
  const { message, userId } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message vide" });
  }

  try {
    // ÉTAPE 1 : On récupère les données "fraîches" de la base de données
    // On prend les 5 derniers apparts par exemple, ou ceux disponibles
    const [apartments] = await db.execute('SELECT id, title, city, price_per_night FROM apartments LIMIT 5');

    // ÉTAPE 2 : On transforme ces données en texte pour l'IA
    // L'IA ne lit pas le SQL, elle lit du texte.
    const contextData = apartments.map(apt => 
      `- ${apt.title} situé à ${apt.city} pour ${apt.price_per_night}€/nuit (ID: ${apt.id})`
    ).join('\n');

    console.log("Données envoyées à l'IA :", contextData); // Pour voir dans ton terminal ce qu'on donne à l'IA

    // ÉTAPE 3 : On envoie la question + les données à Gemini
    const aiReply = await generateResponse(message, `Voici la liste des appartements disponibles dans notre agence :\n${contextData}`);

    // ÉTAPE 4 : Sauvegarde de la conversation (Log)
    await db.execute(
      'INSERT INTO ai_chat_logs (user_id, user_message, ai_response) VALUES (?, ?, ?)',
      [userId || null, message, aiReply]
    );

    // ÉTAPE 5 : Réponse au client
    res.json({ reply: aiReply });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur lors du traitement IA" });
  }
};