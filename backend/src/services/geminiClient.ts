import { GoogleGenAI } from '@google/genai';
import { env } from '../config/env.js';

let cachedClient: GoogleGenAI | null = null;

/**
 * Returns a singleton GoogleGenAI client configured for Vertex AI using
 * Google Application Default Credentials (ADC) — no hardcoded API keys.
 */
export function getGeminiClient(): GoogleGenAI {
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      vertexai: env.GOOGLE_GENAI_USE_VERTEXAI,
      project: env.GOOGLE_CLOUD_PROJECT,
      location: env.GOOGLE_CLOUD_LOCATION,
    });
  }
  return cachedClient;
}
