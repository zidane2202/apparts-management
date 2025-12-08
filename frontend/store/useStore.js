import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import api from '../lib/api'; // On importe notre configuration Axios

const useStore = create(
  persist(
    (set, get) => ({
      // --- ÉTAT ---
      user: null,
      chatHistory: [],
      apartments: [],
      currentFlat: null,
      isLoading: false, // Sert pour le chargement des apparts ET du chat

      // --- ACTIONS ---
      login: (userData) => set({ user: userData }),
      logout: () => set({ user: null, chatHistory: [] }),

      // Récupérer les apparts (Simulation pour l'instant, on connectera ça après)
      fetchApartments: async () => {
        set({ isLoading: true });
        setTimeout(() => {
          set({
            apartments: [
              { id: 1, title: "Studio Cosy Montmartre", price: 85, city: "Paris", image: "https://placehold.co/600x400/png?text=Paris" },
              { id: 2, title: "Loft Vue Mer", price: 120, city: "Nice", image: "https://placehold.co/600x400/png?text=Nice" }
            ],
            isLoading: false
          });
        }, 800);
      },

      fetchFlatById: (id) => {
        const flats = get().apartments;
        const flat = flats.find(f => f.id === parseInt(id));
        set({ currentFlat: flat || null });
      },

      // --- 🚀 LA NOUVELLE ACTION INTELLIGENTE ---
      sendMessageToAI: async (text) => {
        // 1. On affiche tout de suite le message de l'utilisateur
        set((state) => ({
          chatHistory: [...state.chatHistory, { sender: 'user', text, timestamp: new Date() }],
          isLoading: true // On active le petit rond de chargement
        }));

        try {
          // 2. On envoie le message au Backend
          // Le backend va parler à Gemini et sauvegarder dans MySQL
          const response = await api.post('/chat', { 
            message: text,
            userId: get().user?.id || null // On envoie l'ID si le user est connecté
          });

          const aiReply = response.data.reply;

          // 3. On affiche la réponse de l'IA
          set((state) => ({
            chatHistory: [...state.chatHistory, { sender: 'ai', text: aiReply, timestamp: new Date() }],
            isLoading: false
          }));

        } catch (error) {
          console.error("Erreur Chat:", error);
          // En cas d'erreur, on prévient l'utilisateur
          set((state) => ({
            chatHistory: [...state.chatHistory, { sender: 'ai', text: "Oups, j'ai perdu la connexion avec mon cerveau serveur...", timestamp: new Date() }],
            isLoading: false
          }));
        }
      },
      
      // Juste pour ajouter manuellement (utile au reset)
      clearChat: () => set({ chatHistory: [] })
    }),
    {
      name: 'immo-storage',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

export default useStore;