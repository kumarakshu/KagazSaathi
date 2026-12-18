import { Type, type Schema } from '@google/genai';
import { env } from '../config/env.js';
import { AppHttpError } from '../middleware/upload.js';
import {
  documentAnalysisSchema,
  type DocumentAnalysis,
} from '../schemas/document.schema.js';
import { getGeminiClient } from './geminiClient.js';

const analysisResponseSchema: Schema = {
  type: Type.OBJECT,
  required: ['understanding', 'explanations', 'fraudAnalysis', 'actionPlan'],
  properties: {
    understanding: {
      type: Type.OBJECT,
      required: [
        'documentType',
        'category',
        'sender',
        'recipient',
        'purpose',
        'referenceNumbers',
        'keyDates',
        'amounts',
        'isSampleDocument',
        'sampleIndicators',
        'sampleExplanation',
      ],
      properties: {
        documentType: { type: Type.STRING },
        category: {
          type: Type.STRING,
          enum: [
            'government_notice',
            'banking_finance',
            'tax_compliance',
            'utility_bill',
            'legal_court',
            'employment_education',
            'insurance_medical',
            'other',
          ],
        },
        sender: { type: Type.STRING },
        recipient: { type: Type.STRING },
        purpose: { type: Type.STRING },
        referenceNumbers: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        keyDates: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ['label', 'value', 'isDeadline', 'isSampleValue'],
            properties: {
              label: { type: Type.STRING },
              value: { type: Type.STRING },
              isDeadline: { type: Type.BOOLEAN },
              isSampleValue: { type: Type.BOOLEAN },
            },
          },
        },
        amounts: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ['label', 'amount', 'context', 'isSampleValue'],
            properties: {
              label: { type: Type.STRING },
              amount: { type: Type.STRING },
              context: { type: Type.STRING },
              isSampleValue: { type: Type.BOOLEAN },
            },
          },
        },
        isSampleDocument: { type: Type.BOOLEAN },
        sampleIndicators: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        sampleExplanation: { type: Type.STRING },
      },
    },
    explanations: {
      type: Type.OBJECT,
      required: ['english', 'hindi', 'hinglish', 'oneLineSummary'],
      properties: {
        english: { type: Type.STRING },
        hindi: { type: Type.STRING },
        hinglish: { type: Type.STRING },
        oneLineSummary: { type: Type.STRING },
      },
    },
    fraudAnalysis: {
      type: Type.OBJECT,
      required: [
        'assessmentCategory',
        'riskLevel',
        'summary',
        'flags',
        'verificationDisclaimer',
      ],
      properties: {
        assessmentCategory: {
          type: Type.STRING,
          enum: [
            'sample_document',
            'suspicious_indicators',
            'needs_verification',
            'no_obvious_warnings',
          ],
        },
        riskLevel: {
          type: Type.STRING,
          enum: ['low', 'caution', 'high'],
        },
        summary: { type: Type.STRING },
        flags: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: [
              'title',
              'severity',
              'evidence',
              'whyItMatters',
              'verificationStep',
            ],
            properties: {
              title: { type: Type.STRING },
              severity: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
              evidence: { type: Type.STRING },
              whyItMatters: { type: Type.STRING },
              verificationStep: { type: Type.STRING },
            },
          },
        },
        verificationDisclaimer: { type: Type.STRING },
      },
    },
    actionPlan: {
      type: Type.OBJECT,
      required: [
        'priority',
        'sampleNoticeWarning',
        'deadlines',
        'requiredDocuments',
        'nextSteps',
      ],
      properties: {
        priority: {
          type: Type.STRING,
          enum: ['urgent', 'normal', 'informational'],
        },
        sampleNoticeWarning: { type: Type.STRING },
        deadlines: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ['date', 'task', 'consequenceIfMissed', 'isSampleValue'],
            properties: {
              date: { type: Type.STRING },
              task: { type: Type.STRING },
              consequenceIfMissed: { type: Type.STRING },
              isSampleValue: { type: Type.BOOLEAN },
            },
          },
        },
        requiredDocuments: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        nextSteps: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            required: ['stepNumber', 'title', 'detail', 'urgency'],
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              detail: { type: Type.STRING },
              urgency: { type: Type.STRING, enum: ['immediate', 'soon', 'optional'] },
            },
          },
        },
      },
    },
  },
};

const SYSTEM_PROMPT = `You are KagazSaathi, an expert, trustworthy AI document intelligence assistant for India.
Your job is to inspect the uploaded document (image or PDF) and turn confusing official, banking, tax, utility, or legal paperwork into clear, accurate, actionable guidance.

Rules you MUST follow:
1. GROUNDED EXTRACTION & HONEST AMBIGUITY:
   - Ground every extracted fact strictly in what is visible in the document.
   - If a field (recipient, amount, date, reference ID) is not visible or unreadable, state "Not mentioned in document" (or return an empty array). Never invent numbers, dates, or reference IDs.
   - Do NOT confuse missing details (e.g., an incomplete scan or cropped receipt) with proof of fraud.

2. SAMPLE / DEMO / TEST DOCUMENT INTELLIGENCE (CRITICAL):
   - Carefully inspect for explicit sample/demo markers such as "SAMPLE", "DEMO", "SPECIMEN", "FOR TESTING", "TEST NOTICE", "DUMMY", "EXAMPLE", watermarked test labels, or clearly placeholder identities (e.g. "John Doe", "Test User", "0000000000", "example.com").
   - If explicit sample/demo/test indicators are present:
     * Set "understanding.isSampleDocument" = true.
     * List exact visible markers in "understanding.sampleIndicators".
     * Explain clearly in "understanding.sampleExplanation" why this is a sample/demo document and NOT a genuine payable notice or real legal obligation.
     * Set "fraudAnalysis.assessmentCategory" = "sample_document" and "fraudAnalysis.riskLevel" = "low" (unless it ALSO contains malicious phishing tactics, in which case explain both). Do NOT classify a harmless sample/demo document as a real scam.
     * Mark every extracted date, amount, and deadline with "isSampleValue" = true.
     * Set "actionPlan.priority" = "informational" and write a clear "actionPlan.sampleNoticeWarning" advising the user NOT to make real payments or treat sample dates as real legal obligations.
     * Do NOT tell the user to pay money on a sample document. Frame nextSteps around reviewing/testing only.
   - If it is NOT a sample document:
     * Set "understanding.isSampleDocument" = false, "sampleIndicators" = [], "sampleExplanation" = "".
     * Set "isSampleValue" = false on dates, amounts, and deadlines, and "sampleNoticeWarning" = "".

3. SIMPLE LANGUAGE EXPLANATIONS:
   - "english": Clear, everyday English (3-5 crisp sentences), avoiding legal/financial jargon.
   - "hindi": Natural, simple Devanagari Hindi (आम बोलचाल की सरल हिंदी) that anyone in a household can easily read.
   - "hinglish": Natural conversational Hinglish (Roman script, mixing simple Hindi + everyday English).
   - "oneLineSummary": A single crisp sentence takeaway in plain English.

4. FRAUD & AUTHENTICITY REASONING:
   - Choose "assessmentCategory" accurately:
     * "sample_document": Explicit SAMPLE/DEMO/FOR TESTING document.
     * "suspicious_indicators": Concrete red flags found (e.g., shortened/unofficial links like bit.ly, personal WhatsApp/Gmail pretending to be an official officer, payment demands to personal UPI IDs, threatening immediate arrest/disconnection unless paid immediately).
     * "needs_verification": No blatant scam proof, OR document is incomplete/ambiguous or involves money/sensitive KYC where official portal verification is prudent.
     * "no_obvious_warnings": Appears consistent with standard formatting and has no suspicious links or pressure tactics, while still reminding users to verify via official channels.
   - For EVERY flag in "flags", provide:
     * "evidence": Exact quote or visual observation from the document.
     * "whyItMatters": Why this signal creates risk or requires caution.
     * "verificationStep": Concrete official verification action (e.g., incometax.gov.in, cybercrime.gov.in, official bank app/helpline).
   - NEVER claim 100% certainty ("definitely genuine" or "definitely fake") without official verification.

5. SMART ACTION PLAN:
   - Extract concrete deadlines (or empty array if none).
   - List practical requiredDocuments relevant to the document (empty if sample/not applicable).
   - Provide numbered nextSteps ordered by urgency.`;

export async function analyzeUploadedDocument(
  fileBuffer: Buffer,
  mimeType: string
): Promise<DocumentAnalysis> {
  const ai = getGeminiClient();

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: [
      {
        role: 'user',
        parts: [
          {
            inlineData: {
              data: fileBuffer.toString('base64'),
              mimeType,
            },
          },
          {
            text: 'Analyze this uploaded document thoroughly. Check carefully for any SAMPLE/DEMO/FOR TESTING markers, extract structured fields accurately, assess fraud/authenticity indicators with evidence, and return JSON matching the required schema.',
          },
        ],
      },
    ],
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0.15,
      responseMimeType: 'application/json',
      responseSchema: analysisResponseSchema,
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new AppHttpError(
      502,
      'EMPTY_AI_RESPONSE',
      'Gemini returned an empty response for this document.'
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    throw new AppHttpError(
      502,
      'INVALID_AI_JSON',
      'Gemini response could not be parsed as structured JSON.'
    );
  }

  const validated = documentAnalysisSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AppHttpError(
      502,
      'AI_SCHEMA_MISMATCH',
      'Gemini response did not match the expected document schema.'
    );
  }

  return validated.data;
}
