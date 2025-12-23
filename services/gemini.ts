
import { GoogleGenAI, Type } from "@google/genai";
import { Insight, ContentSuggestion, ChatMessage } from "../types";

// Initialize the Google GenAI SDK with the provided API key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Fetches actual social media metrics by searching the live web for the given handle.
 */
export const fetchSocialData = async (platform: string, handle: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Find the most recent publicly available statistics for the ${platform} account with the handle or username "${handle}". 
    Specifically look for: 
    1. Current follower/subscriber count.
    2. Average views per post/video.
    3. Estimated engagement rate.
    4. Primary content niche.
    
    If it's a very small or private account and you can't find data, return realistic baseline estimates of 0 or small numbers. 
    Return the data in a strict JSON format.`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          followers: { type: Type.NUMBER },
          avgViews: { type: Type.NUMBER },
          engagementRate: { type: Type.NUMBER },
          niche: { type: Type.STRING },
          displayName: { type: Type.STRING }
        },
        required: ['followers', 'avgViews', 'engagementRate', 'niche', 'displayName']
      }
    }
  });

  try {
    const text = response.text || "{}";
    return JSON.parse(text.trim());
  } catch (e) {
    console.error("Failed to parse social data", e);
    return { followers: 0, avgViews: 0, engagementRate: 0, niche: 'Unknown', displayName: handle };
  }
};

/**
 * Negotiates a brand deal simulation based on history and creator metrics.
 */
export const negotiateBrandDeal = async (history: ChatMessage[], message: string, creatorMetrics: any) => {
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `You are a tough Brand Manager. The creator has these real metrics: ${JSON.stringify(creatorMetrics)}. 
      Negotiate a sponsorship deal based on their actual reach. Be professional but budget-conscious.`,
    },
    // Convert history to the format expected by the GenAI SDK.
    history: history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    })),
  });
  const response = await chat.sendMessage({ message: message });
  return response.text;
};

/**
 * Generates viral content ideas for a specific niche.
 */
export const generateContentIdeas = async (niche: string): Promise<ContentSuggestion[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest viral content ideas for a creator in the ${niche} niche for 2025.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            hook: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedReach: { type: Type.STRING },
          },
          required: ['title', 'hook', 'hashtags', 'estimatedReach'],
        },
      },
    },
  });
  return JSON.parse(response.text.trim());
};

/**
 * Generates growth insights from the creator's linked account data.
 */
export const generateInsights = async (creatorData: any[]): Promise<Insight[]> => {
  if (creatorData.length === 0) return [];
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this creator's linked accounts and provide 3-4 growth insights: ${JSON.stringify(creatorData)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            type: { type: Type.STRING, enum: ['growth', 'time', 'content', 'monetization'] },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            impact: { type: Type.STRING, enum: ['high', 'medium', 'low'] },
          },
          required: ['id', 'type', 'title', 'description', 'impact'],
        },
      },
    },
  });
  return JSON.parse(response.text.trim());
};

/**
 * Searches the web for current trends related to a specific niche.
 */
export const searchTrends = async (niche: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Current trending topics for a creator in the "${niche}" niche.`,
    config: { tools: [{ googleSearch: {} }] },
  });
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((c: any) => c.web) || []
  };
};

/**
 * Generates an image using the Gemini 2.5 Flash Image model.
 */
export const generateImage = async (prompt: string): Promise<string | null> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
  });
  for (const candidate of response.candidates || []) {
    for (const part of candidate.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

/**
 * Generates a descriptive thumbnail prompt for image generation based on a video idea.
 */
export const generateThumbnailPrompt = async (idea: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a highly descriptive image generation prompt for a YouTube thumbnail based on this content idea: "${idea}". 
    The prompt should focus on high contrast, professional lighting, and viral aesthetics. Return only the descriptive prompt text.`,
  });
  return response.text || "A professional, viral-style YouTube thumbnail design.";
};

/**
 * Provides responses for the AI strategy assistant chatbot.
 */
export const chatWithAssistant = async (history: ChatMessage[], message: string): Promise<string> => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are CreatorNexus AI, a friendly and expert assistant for social media creators. You provide strategy, growth tips, and technical advice on YouTube, Instagram, TikTok, and Twitter.",
    },
    // Map current chat history into the format required by the SDK.
    history: history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    })),
  });
  const response = await chat.sendMessage({ message: message });
  return response.text || "I'm sorry, I'm having trouble thinking of a response right now.";
};
