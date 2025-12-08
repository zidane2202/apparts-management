const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// --- AJOUTE CE BLOC DE DEBUG ---
console.log("------------------------------------------------");
console.log("TEST DE LA CLÉ API :");
if (!process.env.GEMINI_API_KEY) {
    console.error("❌ ERREUR : La variable GEMINI_API_KEY est vide ou introuvable !");
} else {
    console.log("✅ La clé est chargée et commence par :", process.env.GEMINI_API_KEY.substring(0, 6) + "...");
}
console.log("------------------------------------------------");
// -------------------------------

// Debug (Tu pourras l'enlever plus tard)
console.log("------------------------------------------------");
console.log("TEST CLÉ :", process.env.GEMINI_API_KEY ? "Chargée OK" : "Vide !");
console.log("------------------------------------------------");
// Initialisation de Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function generateResponse(userMessage, contextData = "") {
  try {
    // On définit le rôle de l'IA (System Instruction)
    const prompt = `
      RÔLE : Tu es un agent immobilier expert et chaleureux pour l'application "Immo-IA".
      
      RÈGLES DE PRÉSENTATION :
      1. Ne mentionne JAMAIS les "ID" techniques (ex: ID: 1) ou les termes de base de données.
      2. Si tu proposes plusieurs appartements, utilise une liste à puces (tiret -) pour que ce soit lisible.
      3. Mets en gras les éléments importants (Ville, Prix) avec des astérisques (ex: **Paris**).
      4. Sois concis mais vendeur. Utilise des emojis pour rendre le texte vivant 🏠✨.
      
      DONNÉES DISPONIBLES (CONTEXTE) :
      ${contextData}

      QUESTION UTILISATEUR : 
      "${userMessage}"
    `;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Erreur Gemini:", error);
    return "Désolé, je suis en maintenance neuronale pour le moment.";
  }
}

module.exports = { generateResponse };