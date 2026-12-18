export type DocumentCategory =
  | 'government_notice'
  | 'banking_finance'
  | 'tax_compliance'
  | 'utility_bill'
  | 'legal_court'
  | 'employment_education'
  | 'insurance_medical'
  | 'other';

export interface ExtractedDate {
  label: string;
  value: string;
  isDeadline: boolean;
  isSampleValue: boolean;
}

export interface ExtractedAmount {
  label: string;
  amount: string;
  context: string;
  isSampleValue: boolean;
}

export interface FraudFlag {
  title: string;
  severity: 'low' | 'medium' | 'high';
  evidence: string;
  whyItMatters: string;
  verificationStep: string;
}

export type AssessmentCategory =
  | 'sample_document'
  | 'suspicious_indicators'
  | 'needs_verification'
  | 'no_obvious_warnings';

export interface ActionStep {
  stepNumber: number;
  title: string;
  detail: string;
  urgency: 'immediate' | 'soon' | 'optional';
}

export interface DocumentAnalysis {
  understanding: {
    documentType: string;
    category: DocumentCategory;
    sender: string;
    recipient: string;
    purpose: string;
    referenceNumbers: string[];
    keyDates: ExtractedDate[];
    amounts: ExtractedAmount[];
    isSampleDocument: boolean;
    sampleIndicators: string[];
    sampleExplanation: string;
  };
  explanations: {
    english: string;
    hindi: string;
    hinglish: string;
    oneLineSummary: string;
  };
  fraudAnalysis: {
    assessmentCategory: AssessmentCategory;
    riskLevel: 'low' | 'caution' | 'high';
    summary: string;
    flags: FraudFlag[];
    verificationDisclaimer: string;
  };
  actionPlan: {
    priority: 'urgent' | 'normal' | 'informational';
    sampleNoticeWarning: string;
    deadlines: Array<{
      date: string;
      task: string;
      consequenceIfMissed: string;
      isSampleValue: boolean;
    }>;
    requiredDocuments: string[];
    nextSteps: ActionStep[];
  };
}

export interface AnalyzeResponse {
  success: boolean;
  meta: {
    mimeType: string;
    sizeBytes: number;
    analyzedAt: string;
  };
  analysis: DocumentAnalysis;
}

export interface ReplyResponse {
  subject: string;
  body: string;
  tips: string[];
  preSendWarning: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  groundedIn?: string[];
  needsVerification?: boolean;
}

export interface AskResponse {
  answer: string;
  groundedIn: string[];
  needsVerification: boolean;
}
