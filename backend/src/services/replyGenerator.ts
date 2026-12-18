import { Type, type Schema } from '@google/genai';
import { env } from '../config/env.js';
import { AppHttpError } from '../middleware/upload.js';
import {
  replyResponseSchema,
  type ReplyRequest,
  type ReplyResponse,
} from '../schemas/document.schema.js';
import { getGeminiClient } from './geminiClient.js';

const replySchema: Schema = {
  type: Type.OBJECT,
  required: ['subject', 'body', 'tips', 'preSendWarning'],
  properties: {
    subject: { type: Type.STRING },
    body: { type: Type.STRING },
    tips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    preSendWarning: { type: Type.STRING },
  },
};

export async function generateDocumentReply(
  input: ReplyRequest
): Promise<ReplyResponse> {
  const ai = getGeminiClient();

  const languageInstructions: Record<ReplyRequest['language'], string> = {
    english: 'Write the reply in clear, professional Indian official English.',
    hindi: 'Write the reply in respectful, formal Devanagari Hindi (औपचारिक और स्पष्ट हिंदी).',
    hinglish:
      'Write the reply in polite, clear Hinglish (Roman script) suitable for quick email or message communication.',
  };

  const sampleContext = input.analysis.understanding.isSampleDocument
    ? `IMPORTANT: This document was identified as a SAMPLE / DEMO / TEST document (${input.analysis.understanding.sampleIndicators.join(', ')}). Populate "preSendWarning" clearly reminding the user that this is only a practice/template draft for a sample document and should NOT be sent as a real legal or payment communication.`
    : '';

  const prompt = `You are KagazSaathi, helping an Indian citizen draft a safe, accurate response to an official document.

Document Context:
${JSON.stringify(input.analysis.understanding, null, 2)}

Fraud / Verification Notes:
${JSON.stringify(input.analysis.fraudAnalysis, null, 2)}

${sampleContext}

User Goal: ${input.userGoal}
Requested Tone: ${input.tone}
Language Requirement: ${languageInstructions[input.language]}

Rules:
- Reference actual sender, reference numbers, and dates from the document context when present; use clear placeholders like [Your Name], [Account/PAN Number] for missing personal details.
- Never fabricate reference IDs or advise sharing OTPs, PINs, or CVV.
- If the document has suspicious indicators or high/caution risk, populate "preSendWarning" telling the user NOT to reply to unverified WhatsApp numbers, personal emails, or shortened links — contact only via the organization's official portal or verified helpline.
- If no special warning is needed, set "preSendWarning" to an empty string or brief verification reminder.
- Provide 2-4 short practical "tips" before sending.`;

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      temperature: 0.25,
      responseMimeType: 'application/json',
      responseSchema: replySchema,
    },
  });

  if (!response.text) {
    throw new AppHttpError(
      502,
      'EMPTY_AI_RESPONSE',
      'Gemini returned an empty reply draft.'
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(response.text);
  } catch {
    throw new AppHttpError(
      502,
      'INVALID_AI_JSON',
      'Gemini reply response could not be parsed as JSON.'
    );
  }

  const validated = replyResponseSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AppHttpError(
      502,
      'AI_SCHEMA_MISMATCH',
      'Gemini reply response did not match the expected schema.'
    );
  }

  return validated.data;
}
