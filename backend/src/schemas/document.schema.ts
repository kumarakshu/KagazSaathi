import { z } from 'zod';

export const extractedDateSchema = z.object({
  label: z.string(),
  value: z.string(),
  isDeadline: z.boolean().default(false),
  isSampleValue: z.boolean().default(false),
});

export const extractedAmountSchema = z.object({
  label: z.string(),
  amount: z.string(),
  context: z.string(),
  isSampleValue: z.boolean().default(false),
});

export const fraudFlagSchema = z.object({
  title: z.string(),
  severity: z.enum(['low', 'medium', 'high']),
  evidence: z.string(),
  whyItMatters: z.string(),
  verificationStep: z.string(),
});

export const actionStepSchema = z.object({
  stepNumber: z.number().int().positive(),
  title: z.string(),
  detail: z.string(),
  urgency: z.enum(['immediate', 'soon', 'optional']),
});

export const documentAnalysisSchema = z.object({
  understanding: z.object({
    documentType: z.string(),
    category: z.enum([
      'government_notice',
      'banking_finance',
      'tax_compliance',
      'utility_bill',
      'legal_court',
      'employment_education',
      'insurance_medical',
      'other',
    ]),
    sender: z.string(),
    recipient: z.string(),
    purpose: z.string(),
    referenceNumbers: z.array(z.string()),
    keyDates: z.array(extractedDateSchema),
    amounts: z.array(extractedAmountSchema),
    isSampleDocument: z.boolean().default(false),
    sampleIndicators: z.array(z.string()).default([]),
    sampleExplanation: z.string().default(''),
  }),
  explanations: z.object({
    english: z.string(),
    hindi: z.string(),
    hinglish: z.string(),
    oneLineSummary: z.string(),
  }),
  fraudAnalysis: z.object({
    assessmentCategory: z
      .enum([
        'sample_document',
        'suspicious_indicators',
        'needs_verification',
        'no_obvious_warnings',
      ])
      .default('needs_verification'),
    riskLevel: z.enum(['low', 'caution', 'high']),
    summary: z.string(),
    flags: z.array(fraudFlagSchema),
    verificationDisclaimer: z.string(),
  }),
  actionPlan: z.object({
    priority: z.enum(['urgent', 'normal', 'informational']).default('normal'),
    sampleNoticeWarning: z.string().default(''),
    deadlines: z.array(
      z.object({
        date: z.string(),
        task: z.string(),
        consequenceIfMissed: z.string(),
        isSampleValue: z.boolean().default(false),
      })
    ),
    requiredDocuments: z.array(z.string()),
    nextSteps: z.array(actionStepSchema),
  }),
});

export type DocumentAnalysis = z.infer<typeof documentAnalysisSchema>;

export const replyRequestSchema = z.object({
  analysis: documentAnalysisSchema,
  language: z.enum(['english', 'hindi', 'hinglish']).default('english'),
  tone: z.enum(['formal', 'polite', 'firm']).default('formal'),
  userGoal: z.string().trim().min(3).max(500),
});

export const replyResponseSchema = z.object({
  subject: z.string(),
  body: z.string(),
  tips: z.array(z.string()),
  preSendWarning: z.string().default(''),
});

export type ReplyRequest = z.infer<typeof replyRequestSchema>;
export type ReplyResponse = z.infer<typeof replyResponseSchema>;

export const askRequestSchema = z.object({
  analysis: documentAnalysisSchema,
  question: z.string().trim().min(2).max(1000),
  preferredLanguage: z.enum(['auto', 'english', 'hindi', 'hinglish']).default('auto'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(2000),
      })
    )
    .max(12)
    .default([]),
});

export const askResponseSchema = z.object({
  answer: z.string(),
  groundedIn: z.array(z.string()),
  needsVerification: z.boolean(),
});

export type AskRequest = z.infer<typeof askRequestSchema>;
export type AskResponse = z.infer<typeof askResponseSchema>;
