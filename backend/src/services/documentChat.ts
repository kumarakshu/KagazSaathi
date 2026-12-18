import { Type, type Schema } from '@google/genai';
import { env } from '../config/env.js';
import { AppHttpError } from '../middleware/upload.js';
import {
  askResponseSchema,
  type AskRequest,
  type AskResponse,
} from '../schemas/document.schema.js';
import { getGeminiClient } from './geminiClient.js';

const askSchema: Schema = {
  type: Type.OBJECT,
  required: ['answer', 'groundedIn', 'needsVerification'],
  properties: {
    answer: { type: Type.STRING },
    groundedIn: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    needsVerification: { type: Type.BOOLEAN },
  },
};

export async function askAboutDocument(
  input: AskRequest
): Promise<AskResponse> {
  const ai = getGeminiClient();

  const langHint =
    input.preferredLanguage === 'auto'
      ? 'Match the language of the user question (Hindi, Hinglish, or English).'
      : `Respond in ${input.preferredLanguage}.`;

  const historyText =
    input.history.length > 0
      ? input.history
          .map((item) => `${item.role === 'user' ? 'User' : 'KagazSaathi'}: ${item.content}`)
          .join('\n')
      : 'No prior messages.';

  const prompt = `You are KagazSaathi, an assistant answering follow-up questions about a document the user uploaded.

Structured Document Analysis:
${JSON.stringify(input.analysis, null, 2)}

Recent Conversation:
${historyText}

User Question: ${input.question}

Instructions:
- ${langHint}
- Keep the answer simple, jargon-free, and strictly grounded in the extracted document context above.
- If the document is marked "isSampleDocument": true, remind the user that dates/amounts are sample placeholders and not genuine obligations.
- If the user asks about a detail not present in the extracted document analysis, explicitly state that it is not visible in the analyzed document instead of guessing.
- List the specific sections/facts used in "groundedIn" (short strings).
- Set "needsVerification" to true if the question involves payments, legal deadlines, or suspicious claims that should be verified on an official portal.`;

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      temperature: 0.2,
      responseMimeType: 'application/json',
      responseSchema: askSchema,
    },
  });

  if (!response.text) {
    throw new AppHttpError(
      502,
      'EMPTY_AI_RESPONSE',
      'Gemini returned an empty answer.'
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(response.text);
  } catch {
    throw new AppHttpError(
      502,
      'INVALID_AI_JSON',
      'Gemini Q&A response could not be parsed as JSON.'
    );
  }

  const validated = askResponseSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AppHttpError(
      502,
      'AI_SCHEMA_MISMATCH',
      'Gemini Q&A response did not match the expected schema.'
    );
  }

  return validated.data;
}
