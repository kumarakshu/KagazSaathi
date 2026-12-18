# KagazSaathi 🇮🇳

### Important Documents. Finally, Made Simple.

**An AI-powered document intelligence companion that helps people across India understand complex official documents in simple Hindi, Hinglish and English.**

<p align="center">
  <a href="https://kagazsaathi-429969808510.asia-south1.run.app/">
    <strong>🚀 Live Demo</strong>
  </a>
  ·
  <a href="https://github.com/kumarakshu">
    <strong>GitHub</strong>
  </a>
</p>

---

## 🌟 Overview

Important documents often contain complicated language, unfamiliar terminology, financial information, deadlines and instructions that are difficult for ordinary people to understand.

Electricity bills, bank communications, government notices, insurance documents and suspicious SMS messages can leave people confused about what a document actually means and what they should do next.

**KagazSaathi solves this problem using Google's Gemini multimodal AI capabilities.**

Users can upload a document as an image or PDF and receive an intelligent, structured explanation that includes:

- What the document is about.
- Who issued it and whom it concerns.
- Important dates, amounts and reference numbers.
- Simple explanations in Hindi, Hinglish or English.
- Potential fraud indicators and authenticity warnings.
- Required documents and recommended next steps.
- Context-aware reply drafts.
- Follow-up conversations grounded in the analyzed document.

The goal is simple:

**Make important paperwork understandable, accessible and actionable for everyone.**

## 🎯 The Problem

Millions of people interact with official paperwork every day, but understanding these documents is not always easy.

Common challenges include:

- Official documents written in complicated English.
- Difficulty understanding banking and legal terminology.
- Missing important deadlines and payment instructions.
- Difficulty identifying suspicious payment demands and misleading messages.
- Dependence on other people to interpret important documents.
- Uncertainty about which documents to prepare and what steps to take.

Language should never become a barrier to understanding important information.

## 💡 Our Solution

KagazSaathi transforms document understanding into a simple three-step experience.

| Step            | What happens                                                                 |
| --------------- | ---------------------------------------------------------------------------- |
| 01. Upload      | Upload an image or PDF of your document.                                     |
| 02. Understand  | Gemini analyzes the document and extracts meaningful information.            |
| 03. Take Action | Receive explanations, warnings, deadlines, checklists and suggested replies. |

Instead of simply extracting text, KagazSaathi attempts to understand the context and turn it into practical guidance.

## ✨ Key Features

### 1. Multimodal AI Document Understanding

Upload documents in supported formats:

- PDF
- JPEG
- PNG
- WebP

Gemini analyzes the document's visible content and extracts structured information, including:

- Document category and purpose.
- Issuing authority and recipient.
- Dates and deadlines.
- Financial amounts.
- Reference and identification numbers.
- Important instructions.

### 2. Three-Language Explanation

Understand important information in your preferred language.

**Simple Hindi:** Clear explanations without complicated terminology.

**Hinglish:** Natural, conversational explanations using familiar Hindi and English.

**Plain English:** Easy-to-understand English explanations.

Users can switch between languages and copy the explanation.

### 3. AI-Powered Fraud & Authenticity Analysis

KagazSaathi examines document content for potential warning signs.

Its four assessment categories are:

- **Sample Document:** Explicit sample, demo or testing indicators.
- **Suspicious Indicators:** Evidence suggesting potentially suspicious content.
- **Needs Verification:** More information is needed to assess authenticity.
- **No Obvious Warnings:** No significant warning signs were identified in the analyzed content.

Each identified warning can include:

- Risk level.
- Evidence extracted from the document.
- Why the finding matters.
- Recommended verification steps.

Important: AI-based analysis cannot guarantee that a document is genuine or fraudulent. Users should independently verify important communications through official channels.

### 4. Smart Action Plan

KagazSaathi converts document information into actionable steps.

It can identify:

- Important deadlines.
- Required supporting documents.
- Recommended actions.
- Priority levels.
- Payment-related instructions.
- Interactive checklists and completion progress.

Sample document deadlines are explicitly identified as sample values and are not presented as genuine payment obligations.

### 5. AI Reply Generator

Generate context-aware professional replies based on analyzed documents.

Features include:

- Multiple language options.
- Different communication tones.
- Ready-to-use reply presets.
- Editable subject and message body.
- Copy-to-clipboard functionality.
- Pre-send verification warnings.

Useful for requesting clarification, acknowledging official communications, disputing incorrect information and requesting extensions.

### 6. Ask Your Document

Users can ask follow-up questions about an analyzed document.

Example questions:

- Is this document urgent?
- What happens if I miss the deadline?
- Is there any suspicious payment link?
- What documents should I prepare?
- Can you explain this amount in simple Hindi?

The conversational experience uses structured document analysis as context to generate relevant answers.

It also supports verification warnings when information is incomplete or uncertain.

### 7. Privacy-Focused Document Processing

KagazSaathi follows a zero-permanent-document-storage approach.

- Uploaded files are processed using in-memory buffers.
- Uploaded documents are not intentionally saved to permanent application storage.
- File buffers are cleared after processing.
- Sensitive document contents are excluded from application access logs.

This describes the application's processing architecture; it does not mean that all external infrastructure or AI processing is automatically free of data retention considerations.

---

## 🛠️ Technology Stack

| Layer                | Technologies                                 |
| -------------------- | -------------------------------------------- |
| Frontend             | React, TypeScript, Vite                      |
| Backend              | Node.js, Express.js, TypeScript              |
| AI Model Integration | Google Gen AI SDK (`@google/genai`)          |
| AI Platform          | Google Vertex AI                             |
| AI Model             | Gemini 4 Neon (`gemini-4-neon`)              |
| Validation           | Zod                                          |
| File Processing      | Multer, in-memory storage                    |
| Security             | Helmet, CORS, rate limiting                  |
| Styling              | CSS, responsive design                       |
| Cloud Deployment     | Google Cloud Run                             |
| Build & Deployment   | Docker, Cloud Build                          |
| Authentication       | Google Cloud Application Default Credentials |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A["User"] --> B["React Frontend"]
    B --> C["Express API"]
    C --> D["File Validation"]
    D --> E["In-Memory Document Processing"]
    E --> F["Google Vertex AI"]
    F --> G["Gemini Multimodal Model"]
    G --> H["Structured AI Analysis"]
    H --> I["Zod Validation"]
    I --> J["Analysis Response"]
    J --> B

    B --> K["Reply Generator"]
    B --> L["Ask Your Document"]
    K --> C
    L --> C
```

### Document Analysis Workflow

1. User uploads an image or PDF.
2. Backend validates file type, size and file signature.
3. Document is processed in memory.
4. Gemini receives the document and analysis instructions through Vertex AI.
5. AI extracts document information and produces structured analysis.
6. Zod validates the response against the expected schema.
7. Frontend presents the results through interactive components.
8. Users can generate replies or ask follow-up questions using the structured analysis.

## 📂 Project Structure

```text
KagazSaathi/
│
├── backend/
│   └── src/
│       ├── config/
│       │   └── env.ts
│       ├── middleware/
│       │   ├── upload.ts
│       │   ├── rateLimit.ts
│       │   └── errorHandler.ts
│       ├── routes/
│       │   ├── health.ts
│       │   └── document.ts
│       ├── services/
│       │   ├── geminiClient.ts
│       │   ├── documentAnalyzer.ts
│       │   ├── replyGenerator.ts
│       │   └── documentChat.ts
│       ├── schemas/
│       │   └── document.schema.ts
│       └── index.ts
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Navbar.tsx
│       │   ├── LandingPage.tsx
│       │   ├── Footer.tsx
│       │   ├── UploadDropzone.tsx
│       │   ├── AnalysisDashboard.tsx
│       │   ├── DocumentSummaryCard.tsx
│       │   ├── LanguageExplanationCard.tsx
│       │   ├── FraudWarningCard.tsx
│       │   ├── ActionPlanCard.tsx
│       │   ├── ReplyGeneratorCard.tsx
│       │   ├── AskDocumentChat.tsx
│       │   ├── AnalysisSkeleton.tsx
│       │   └── Toast.tsx
│       ├── App.tsx
│       └── index.css
│
├── Dockerfile
├── cloudbuild.yaml
├── .dockerignore
├── .gitignore
├── .env.example
├── package.json
├── README.md
└── Design.md
```

_Note: This structure represents the major application modules. Exact paths may differ slightly depending on the final workspace organization._

## ⚙️ Getting Started

### Prerequisites

Before running KagazSaathi locally, ensure you have:

- Node.js (24 recommended for the tested environment).
- npm.
- Git.
- A Google Cloud project.
- Vertex AI API enabled.
- Appropriate Google Cloud permissions.
- Google Cloud CLI installed.

### 1. Clone the Repository

```bash
git clone https://github.com/kumarakshu/KagazSaathi.git

cd KagazSaathi
```

Replace the repository URL if the project is published under a different repository name.

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a root `.env` file using `.env.example` as a template.

Example:

```env
NODE_ENV=development

GOOGLE_CLOUD_PROJECT=YOUR_GOOGLE_CLOUD_PROJECT
GOOGLE_CLOUD_LOCATION=global

GOOGLE_GENAI_USE_VERTEXAI=TRUE

GEMINI_MODEL=gemini-4-neon
```

Never commit your `.env` file or credentials to GitHub.

### 4. Configure Google Cloud Authentication

Authenticate using Google Cloud CLI:

```bash
gcloud auth login
```

Configure your project:

```bash
gcloud config set project YOUR_GOOGLE_CLOUD_PROJECT
```

Set up Application Default Credentials:

```bash
gcloud auth application-default login
```

Ensure the authenticated identity has the required Vertex AI permissions.

### 5. Start the Application

Open two terminals.

**Terminal 1 — Backend**

```bash
npm run dev:backend
```

**Terminal 2 — Frontend**

```bash
npm run dev:frontend
```

The Vite development server proxies API requests to the backend.

Check the scripts in `package.json` for the exact configured ports.

## 🔌 API Endpoints

| Method | Endpoint                 | Description                              |
| ------ | ------------------------ | ---------------------------------------- |
| GET    | `/api/health`            | Application health check                 |
| POST   | `/api/documents/analyze` | Analyze an uploaded document             |
| POST   | `/api/documents/reply`   | Generate a contextual reply              |
| POST   | `/api/documents/ask`     | Ask questions about an analyzed document |

### Document Analysis

```http
POST /api/documents/analyze
Content-Type: multipart/form-data
```

Accepts a document upload and returns structured analysis.

### Reply Generation

```http
POST /api/documents/reply
Content-Type: application/json
```

Generates an editable response using the structured document analysis and selected language and tone.

### Ask Your Document

```http
POST /api/documents/ask
Content-Type: application/json
```

Answers follow-up questions using the previously generated structured analysis.

Refer to the backend request and response schemas for exact payload formats.

## 🔐 Security & Reliability

Security and responsible processing are important parts of KagazSaathi.

Implemented safeguards include:

- Strict file MIME validation.
- Magic-byte file signature verification.
- 10 MB upload size limit.
- In-memory file processing.
- Per-IP in-memory rate limiting.
- CORS origin allowlisting.
- Helmet security headers and Content Security Policy.
- Zod-based request and response validation.
- Privacy-conscious error handling and logging.
- Environment-based configuration.
- Google Cloud Application Default Credentials.

### Current Limitations

- The rate limiter uses instance-local memory and is not shared across multiple Cloud Run instances.
- Follow-up questions use structured analysis rather than permanently retaining and re-reading the original uploaded document.
- AI-generated authenticity assessments are indicators, not definitive verification.
- Production deployments require appropriate IAM permissions, resource limits, budget monitoring and abuse protection.

## ☁️ Cloud Run Deployment

KagazSaathi uses a single-container deployment architecture with Docker and Google Cloud Run.

Build and deploy:

```bash
gcloud run deploy kagazsaathi \
  --source . \
  --project YOUR_GOOGLE_CLOUD_PROJECT \
  --region asia-south1 \
  --allow-unauthenticated \
  --max-instances 2 \
  --concurrency 10 \
  --memory 1Gi \
  --cpu 1 \
  --timeout 300 \
  --set-env-vars "NODE_ENV=production,GOOGLE_CLOUD_PROJECT=YOUR_GOOGLE_CLOUD_PROJECT,GOOGLE_CLOUD_LOCATION=global,GOOGLE_GENAI_USE_VERTEXAI=TRUE,GEMINI_MODEL=gemini-4-neon"
```

Ensure that the Cloud Run runtime service account has the required Vertex AI permissions.

For production use, configure budget alerts, appropriate authentication where needed, rate limiting and monitoring.

**Live Application:**  
https://kagazsaathi-429969808510.asia-south1.run.app/

Note: The current live demo uses a temporary hackathon Google Cloud project and may become unavailable when that project is removed.

## 🧪 Testing & Quality Assurance

The application has undergone the following reported verification:

| Test                             | Result             |
| -------------------------------- | ------------------ |
| Frontend TypeScript checks       | Passed             |
| Backend TypeScript checks        | Passed             |
| Production frontend build        | Passed             |
| Production backend build         | Passed             |
| Health endpoint                  | HTTP 200           |
| Frontend production serving      | HTTP 200           |
| Live Vertex AI document analysis | HTTP 200           |
| Reply generation                 | HTTP 200           |
| Ask Your Document                | HTTP 200           |
| Invalid file rejection           | HTTP 400           |
| Disguised file rejection         | HTTP 400           |
| Oversized file rejection         | HTTP 413           |
| Sample document classification   | Passed             |
| Responsive UI checks             | Passed             |
| Browser runtime error checks     | No errors observed |

Tests were performed against the configured hackathon Vertex AI project and should be rerun when deploying to another environment.

## 🌍 Vision & Future Scope

KagazSaathi aims to make document understanding accessible to people regardless of their language or technical background.

Potential future enhancements include:

- Voice-based document explanations.
- Support for more Indian languages.
- OCR improvements for low-quality scans.
- More advanced document comparison.
- Document-specific educational guidance.
- Better accessibility for elderly and first-time digital users.
- Optional secure document history with explicit user consent.
- Additional integrations with verified official information sources.

The long-term vision is to become a trusted AI companion for understanding everyday paperwork in India.

## 🏆 Built For

**Google DeepMind & Google Cloud — Gemini 4 Sprints**

A hackathon project exploring how multimodal generative AI can solve practical, everyday problems through accessible and responsible technology.

## 👨‍💻 Author

**Akash Kumar**

Computer Science & Data Analytics | IIT Patna

- GitHub: https://github.com/kumarakshu
- Project: KagazSaathi
- Live Demo: https://kagazsaathi-429969808510.asia-south1.run.app/

## 📜 Disclaimer

KagazSaathi is an AI-powered informational assistant.

Its explanations, extracted information, authenticity indicators and recommendations may contain errors or omissions.

It does not replace professional legal, financial or official advice. Always independently verify important documents, payment demands, deadlines and official communications through authorized channels.

Never share OTPs, UPI PINs, passwords or other sensitive credentials with unverified parties.

---

<p align="center">
  <strong>Made with ❤️ in India 🇮🇳</strong>
  <br/>
  <em>Making complex paperwork simple, one document at a time.</em>
</p>
