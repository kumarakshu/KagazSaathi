import type {
  AnalyzeResponse,
  AskResponse,
  ChatMessage,
  DocumentAnalysis,
  ReplyResponse,
} from '../types/document';

export class ApiError extends Error {
  public readonly code: string;
  public readonly status: number;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
    this.name = 'ApiError';
  }
}

async function parseErrorResponse(res: Response): Promise<never> {
  let code = 'REQUEST_FAILED';
  let message = `Request failed with status ${res.status}`;
  try {
    const body = (await res.json()) as { error?: string; message?: string };
    if (body.error) code = body.error;
    if (body.message) message = body.message;
  } catch {
    // Fallback to HTTP status message
  }
  throw new ApiError(res.status, code, message);
}

export async function analyzeDocument(file: File): Promise<AnalyzeResponse> {
  const formData = new FormData();
  formData.append('document', file);

  const res = await fetch('/api/documents/analyze', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    await parseErrorResponse(res);
  }

  return (await res.json()) as AnalyzeResponse;
}

export async function generateReply(params: {
  analysis: DocumentAnalysis;
  language: 'english' | 'hindi' | 'hinglish';
  tone: 'formal' | 'polite' | 'firm';
  userGoal: string;
}): Promise<ReplyResponse> {
  const res = await fetch('/api/documents/reply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    await parseErrorResponse(res);
  }

  const data = (await res.json()) as { success: boolean; reply: ReplyResponse };
  return data.reply;
}

export async function askDocument(params: {
  analysis: DocumentAnalysis;
  question: string;
  preferredLanguage: 'auto' | 'english' | 'hindi' | 'hinglish';
  history: Pick<ChatMessage, 'role' | 'content'>[];
}): Promise<AskResponse> {
  const res = await fetch('/api/documents/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    await parseErrorResponse(res);
  }

  const data = (await res.json()) as { success: boolean; result: AskResponse };
  return data.result;
}
