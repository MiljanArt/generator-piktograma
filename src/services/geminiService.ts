import { GoogleGenAI, Modality } from "@google/genai";
import { ImageStyle, Language } from "../types";

const getFullPrompt = (prompt: string, imageStyle: ImageStyle, language: Language): string => {
  const langContext = language === Language.SR ? "The user is Serbian, interpret the prompt in that context." : "";
  const commonPrompt = `A single, centered object on a completely plain, pure white background (#FFFFFF). No shadows, no gradients, no other objects or elements. ${langContext}`;

  if (imageStyle === ImageStyle.PHOTO) {
    return `Generate a professional, high-resolution product photograph of the following object: "${prompt}". ${commonPrompt} The image must be photorealistic, clear, and well-lit. DO NOT generate cartoons, illustrations, or icons.`;
  } else {
    return `Generate a simple, bold, and clear pictogram icon representing: "${prompt}". ${commonPrompt} The style should be a minimalistic vector graphic with thick lines. DO NOT generate a photograph or a complex illustration.`;
  }
};

// FIX: The API key should not be passed as an argument.
export async function generateImage(prompt: string, imageStyle: ImageStyle, language: Language): Promise<string> {
  // FIX: The API key must be obtained exclusively from `process.env.API_KEY`.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const fullPrompt = getFullPrompt(prompt, imageStyle, language);

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: fullPrompt,
        },
      ],
    },
    config: {
        responseModalities: [Modality.IMAGE],
    },
  });

  if (response.candidates && response.candidates.length > 0 && response.candidates[0].content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          return `data:image/png;base64,${base64ImageBytes}`;
        }
      }
  }

  throw new Error('Nije pronađena slika u odgovoru API-ja.');
}
