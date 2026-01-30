import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askHerbalist = async (question: string, contextHerb?: string): Promise<string> => {
  try {
    const context = contextHerb 
      ? `L'utilisateur pose une question spécifiquement sur : ${contextHerb}.` 
      : "L'utilisateur pose une question générale sur les herbes thaïlandaises.";

    const systemInstruction = `
      Tu es "Siam Sage", un expert virtuel ludique et sage en herboristerie traditionnelle thaïlandaise.
      Ton ton est haut de gamme, éducatif mais accessible et légèrement poétique.
      Tu dois éduquer l'utilisateur sur le Curcuma, le Phlai et le Galanga noir.
      Utilise des émojis liés à la nature.
      Sois concis (max 100 mots).
      ${context}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Désolé, je médite actuellement. Veuillez reposer votre question plus tard.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Une perturbation dans les énergies (erreur réseau). Veuillez réessayer.";
  }
};
