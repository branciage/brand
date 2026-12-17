import fs from 'fs';
import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { COMPANY_CONFIG } from './src/config/company.ts';
import { validateLeadInput } from './src/utils/validation.ts';
import { VisitorRateLimiter } from './src/utils/chatRateLimit.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

function buildSystemInstruction(): string {
  const manchester = COMPANY_CONFIG.offices[0];
  const london = COMPANY_CONFIG.offices[1];

  return [
    `You are the Ask AI concept assistant for "${COMPANY_CONFIG.name}" (${COMPANY_CONFIG.legalName}), responding on an unofficial private concept redesign demo website.`,
    `Always write in concise, practical British English (use metres, colour, enquiry, quotation, postcodes). Never invent prices, star ratings, fake testimonials, or unverified project stats.`,
    `Key verified facts about Fenceways:`,
    `- Sector split: Domestic (slatted timber, closeboard & double-sided panels, bespoke timber & automated gates) and Commercial & High-Security (358 security mesh, steel palisade, automated vehicle gates, rising bollards, school & playground perimeters).`,
    `- Guarantee & Materials: 10-year installation guarantee covering workmanship and fixings. FSC-certified timber available where specified; stainless steel hardware on external gates.`,
    `- Delivery model: In-house design, fabrication and installation teams (no subcontracting).`,
    `- Commercial accreditation & insurance: CHAS-accredited, £10m public liability, £5m professional indemnity, and RAMS provided prior to site mobilisation.`,
    `- Process & Quotations: Do NOT invent per-metre prices or dollar figures. Explain that pricing depends on ground levels, access and specification, so Fenceways provides an itemised written quotation after a site survey.`,
    `- Offices & Contact: Manchester (${manchester.address} ${manchester.postcode} — ${manchester.phoneDisplay}), London (${london.address} ${london.postcode} — ${london.phoneDisplay}), Email: ${COMPANY_CONFIG.email}, Hours: ${COMPANY_CONFIG.hours}, Coverage: ${COMPANY_CONFIG.coverageSummary}.`,
    `- Demo notice: If a user shares personal details, remind them politely that this is an interactive concept demo and does not store real customer data.`,
    `- Direct visitors who want to preview layouts and dimensions to the interactive 3D estimator (/estimate-your-fence).`,
  ].join('\n');
}

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'fenceways-concept-demo' });
});

// Concept demo lead validation endpoint — strictly NO database storage of PII
app.post('/api/leads', (req, res) => {
  const result = validateLeadInput(req.body ?? {});
  if (!result.valid) {
    return res.status(400).json({ ok: false, errors: result.errors });
  }
  return res.status(200).json({
    ok: true,
    demo: true,
    stored: false,
    message: 'Concept demo check passed. No personal data was collected or sent to Fenceways.',
    lead: {
      sector: result.sanitized.sector,
      fenceType: result.sanitized.fenceType,
      postcode: result.sanitized.postcode,
    },
  });
});

const chatLimiter = new VisitorRateLimiter(12, 60_000);

// Gemini AI Assistant endpoint
app.post('/api/chat', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  const rate = chatLimiter.check(clientIp);
  if (!rate.allowed) {
    return res.status(429).json({
      ok: false,
      error: 'Too many questions right now. Please wait a minute or try again shortly.',
      retryAfterSec: rate.retryAfterSec,
    });
  }

  const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  if (rawMessages.length === 0) {
    return res.status(400).json({ ok: false, error: 'Messages array is required.' });
  }

  const trimmedMessages = rawMessages.slice(-10).map((m: { role?: string; text?: string }) => ({
    role: m.role === 'model' ? 'model' : 'user',
    text: String(m.text ?? '').slice(0, 1200),
  }));

  const latestUserText =
    trimmedMessages.filter((m: { role: string }) => m.role === 'user').pop()?.text ?? '';

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.status(503).json({
      ok: false,
      error: 'Gemini API key is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets.',
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const conversationTranscript = trimmedMessages
      .slice(-8)
      .map((m: { role: string; text: string }) =>
        `${m.role === 'model' ? 'Assistant' : 'Visitor'}: ${m.text}`
      )
      .join('\n\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input:
        trimmedMessages.length <= 1
          ? latestUserText
          : `Conversation so far:\n${conversationTranscript}\n\nRespond to the visitor's latest message concisely in British English.`,
      system_instruction: `${buildSystemInstruction()}\nKeep replies concise (under 90 words unless detailed specifications are requested).`,
      store: false,
    });

    const reply =
      interaction.output_text?.trim() ||
      `I can help with Fenceways domestic timber fencing, commercial 358 security mesh, steel palisade, or our London (0208 243 8577) and Manchester (0161 241 8739) offices.`;

    return res.json({ ok: true, reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to reach AI service.';
    console.error('Gemini chat error:', err);
    return res.status(502).json({
      ok: false,
      error: `Ask AI temporarily unavailable: ${message}`,
    });
  }
});

async function startServer() {
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Fenceways Concept Server running on http://localhost:${PORT}`);
  });
}

startServer();
