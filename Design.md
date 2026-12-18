# KagazSaathi — Product, UX & Security Design Document

## 1. Product Vision & Identity
- **Name**: KagazSaathi
- **Tagline**: *"Understand Every Document. Know Exactly What To Do Next."*
- **Visual Identity**: Clean SaaS aesthetic anchored in deep navy (`#0F172A`), cobalt blue (`#1D4ED8` / `#2563EB`), crisp white cards, and soft neutral backgrounds (`#F8FAFC`). Typography pairs `Inter` with `Noto Sans Devanagari` for high-legibility bilingual reading, respecting `prefers-reduced-motion`.

---

## 2. System Architecture

```text
+-----------------------+        HTTPS (/api/*)        +-------------------------------+
|  React + Vite Client  | ---------------------------> |  Node.js + Express Backend    |
|  - Landing + Workspace|                              |  - Helmet CSP & CORS allowlist|
|  - Tailwind + Lucide  |                              |  - Sliding-window Rate Limiter|
+-----------------------+                              |  - Multer memoryStorage +     |
                                                       |    magic-byte signature check |
                                                       |  - Zod request & AI schemas   |
                                                       +---------------+---------------+
                                                                       |
                                                          Vertex AI + ADC (global)
                                                                       v
                                                       +-------------------------------+
                                                       |  Gemini Multimodal Model      |
                                                       |  (@google/genai SDK)          |
                                                       +-------------------------------+
```

---

## 3. AI Intelligence & Epistemic Safety

### Sample / Demo Document Separation
Testing environments and demos often use mock notices stamped `SAMPLE`, `DEMO`, `SPECIMEN`, or `FOR TESTING`. `documentAnalyzer.ts` explicitly instructs Gemini to detect these markers, set `understanding.isSampleDocument = true`, classify `fraudAnalysis.assessmentCategory = "sample_document"`, tag sample dates/amounts with `isSampleValue = true`, and mark `actionPlan.priority = "informational"` so sample figures are never presented as genuine payment obligations.

### Four-Tier Fraud & Authenticity Model
Instead of binary genuine/scam judgments, KagazSaathi distinguishes:
1. `sample_document`: Explicit sample/demo/test document.
2. `suspicious_indicators`: Concrete red flags (shortened URLs, personal WhatsApp/Gmail contacts, personal UPI payment demands, artificial 24-hour panic threats).
3. `needs_verification`: Incomplete, ambiguous, or sensitive requests where official verification is prudent — without treating missing fields as proof of fraud.
4. `no_obvious_warnings`: Standard structure with no obvious red flags, accompanied by a standard portal-verification reminder.

Every flag must supply **evidence**, **whyItMatters**, and a **verificationStep**.

---

## 4. Privacy & Zero-Permanent-Storage Design

1. **In-Memory Processing**: `multer.memoryStorage()` holds uploaded bytes strictly in RAM during `/api/documents/analyze`. No disk folder, object bucket, or database stores user uploads, and `req.file.buffer` is cleared immediately after Gemini processing completes.
2. **Magic-Byte Signature Verification**: `validateUploadedFileSignature()` verifies `%PDF-`, JPEG (`FF D8 FF`), PNG (`89 50 4E 47`), and WEBP (`RIFF...WEBP`) signatures before calling Vertex AI.
3. **Privacy-Safe Logging**: Access logs record only HTTP method, path, status code, and duration (`ms`); `errorHandler.ts` never logs uploaded buffers, base64 strings, or personal document content.
4. **Zero Frontend Secrets**: All AI calls use server-side Google Application Default Credentials (`GOOGLE_GENAI_USE_VERTEXAI=TRUE`, `GOOGLE_CLOUD_LOCATION=global`).

---

## 5. Cloud Run Public Endpoint & Security Review

If deployed publicly with `--allow-unauthenticated` for hackathon demos:
- **Mitigations implemented**:
  - Sliding-window per-IP rate limiter (`rateLimit.ts`, `RATE_LIMIT_MAX_AI=20` per `60s` window) with `app.set('trust proxy', 1)` for accurate client IPs behind Cloud Run's load balancer.
  - Strict `10 MB` file size cap, magic-byte validation, `2 MB` JSON body cap, strict CORS origin allowlist, and Helmet CSP allowing `blob:` image previews and Google Fonts.
- **Recommended production hardening before broad public launch**:
  - Configure Cloud Run `--max-instances`, `--concurrency`, and GCP Billing budget alerts to cap Vertex AI spend under traffic spikes.
  - Add Cloud Armor / App Check or user authentication (e.g., Firebase Auth / Identity Platform) if moving beyond demo usage, and back rate limiting with Redis/Memorystore across multi-instance Cloud Run scaling.
