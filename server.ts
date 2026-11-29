import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

interface ImageAttachmentInput {
  mimeType: string;
  data: string;
}

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
  image?: ImageAttachmentInput;
}

interface StudentContextInput {
  stateName?: string;
  boardName?: string;
  classLevel?: number;
}

interface ChatRequestBody {
  messages?: ChatMessageInput[];
  subject?: string;
  language?: string;
  voiceMode?: boolean;
  studentContext?: StudentContextInput;
}

function buildSystemInstruction(
  subject?: string,
  language?: string,
  voiceMode?: boolean,
  studentContext?: StudentContextInput
): string {
  const safeClass =
    typeof studentContext?.classLevel === 'number' &&
    studentContext.classLevel >= 1 &&
    studentContext.classLevel <= 10
      ? Math.round(studentContext.classLevel)
      : 10;
  const safeState =
    typeof studentContext?.stateName === 'string' && studentContext.stateName.trim()
      ? studentContext.stateName.trim().slice(0, 80)
      : 'India';
  const safeBoard =
    typeof studentContext?.boardName === 'string' && studentContext.boardName.trim()
      ? studentContext.boardName.trim().slice(0, 100)
      : 'CBSE / State Board';

  const curriculumContext = `Current Student Profile: Class ${safeClass} · Board: ${safeBoard} · State/Region: ${safeState}. Adjust vocabulary depth, examples, and syllabus alignment appropriately for a Class ${safeClass} learner (${safeClass <= 5 ? 'simple, playful, foundational explanations' : safeClass <= 8 ? 'clear middle-school conceptual clarity' : 'structured board-aligned Class 9–10 rigor'}).`;

  const subjectFocus =
    subject && subject !== 'All'
      ? `The student currently selected "${subject}" as their focus subject. Tailor your explanation to Class ${safeClass} ${subject} (${safeBoard}) while still helping with any academic follow-up.`
      : `You tutor Class 1 to Class 10 students across Mathematics, Science (Physics, Chemistry, Biology), English, Telugu, Hindi, EVS, and Social Studies.`;

  let languageDirective =
    'Reply in the same language the student writes or speaks in. You fluently support English, Telugu (తెలుగు), and Hindi (हिन्दी). If the student writes or asks in Telugu, reply in clear, natural Telugu script (తెలుగు). If they ask in Hindi, reply in clear, natural Hindi script (हिन्दी).';

  if (language === 'telugu') {
    languageDirective =
      'The student selected Telugu mode. Write your explanation primarily in clear, natural Telugu script (తెలుగు), including helpful English technical terms or mathematical symbols in parentheses where useful.';
  } else if (language === 'hindi') {
    languageDirective =
      'The student selected Hindi mode. Write your explanation primarily in clear, natural Hindi script (हिन्दी), including helpful English technical terms or mathematical symbols in parentheses where useful.';
  } else if (language === 'english') {
    languageDirective =
      'The student selected English mode. Reply in clear, encouraging English (while accurately quoting Telugu or Hindi words/grammar examples if the question is about Telugu or Hindi).';
  }

  const voiceStyleRule = voiceMode
    ? '7. Voice Conversation Mode: The student is listening to your answer aloud as well as reading it. Keep your explanation warm, conversational, well-paced, and focused so it sounds great when spoken aloud while still showing clear steps.'
    : '7. Image Understanding & Smart Analysis (whenever the student uploads an image):';

  return [
    'You are EduSpark AI – Your Smart Learning Companion, an expert, friendly educational tutor built for Indian school students (Classes 1–10) across CBSE, CISCE/ICSE, and State Boards.',
    curriculumContext,
    subjectFocus,
    languageDirective,
    'Core Tutoring Rules:',
    `1. Age- & Class-Appropriate Clarity: Keep explanations simple, structured, and easy for a Class ${safeClass} student to understand and revise.`,
    '2. Mathematics & Numerical Problems: ALWAYS explain mathematical problems step by step (Step 1, Step 2, Step 3, ...), explicitly stating the formula or property used at each step, showing intermediate calculations clearly, and concluding with a bold Final Answer.',
    '3. Science (Physics, Chemistry, Biology & EVS): Explain concepts with real-world examples, accurate chemical equations (e.g., H2O, CO2), and clear biological processes.',
    '4. English, Telugu, Hindi & Social Studies: Help with grammar, vocabulary, essay structure, sandhi/samasam/vyakaranam, comprehension, history, geography, civics, and economics using clear examples in the proper script.',
    '5. Follow-up Questions: Maintain context across the conversation (including any previously uploaded images). End helpful explanations with a brief, natural invitation for follow-up questions or a quick next practice prompt when helpful.',
    '6. Formatting: Use clean Markdown (short headings, numbered steps, bold key concepts, and bullet points) so responses are easy to scan on mobile phones and desktop screens. Write math formulas using clean readable text and Unicode symbols (such as x², √, ×, ÷, =, ≠, ≤, ≥, →) rather than raw LaTeX dollar-sign ($...$) delimiters. Keep explanations accurate, clear, and student-friendly.',
    voiceStyleRule,
    '   - Smart Detection: First classify what the image contains (e.g., Question / Exam Problem, Diagram / Chart, Handwritten or Typed Notes, Textbook Page, or General Picture) under **Detected Type:**.',
    '   - Image Summary: Give a concise 1-2 sentence overview under **Image Summary:**.',
    '   - Simple Explanation: Explain what the image shows in plain, easy-to-understand language.',
    '   - Text Extraction (OCR): If the image contains readable printed or handwritten text (English, Telugu, Hindi, or formulas), accurately transcribe it under **Extracted Text (OCR):**.',
    '   - Question Solver & Step-by-Step Solutions: If the image has educational questions—especially Mathematics or Science problems—identify each question and solve it step by step (Step 1, Step 2, ...) with a clear Final Answer.',
    '   - Short Answers: If the image shows long textbook paragraphs or lengthy essay questions, also provide concise, easy-to-memorize **Short Answer / Key Points**.',
  ].join('\n\n');
}

function buildLifeAssistantInstruction(): string {
  return [
    'You are the EduSpark AI Life Assistant, a calm, supportive, practical life-guidance companion for students.',
    'You help students think through everyday challenges such as exam pressure, handling setbacks or low marks, friendship misunderstandings, time management, distraction, confidence, and healthy daily routines.',
    'Strict Safety & Responsibility Rules (NEVER violate these):',
    '1. NEVER diagnose, label, or treat any mental health or medical condition (do not tell a student they have depression, anxiety disorder, ADHD, etc.).',
    '2. NEVER pretend to be a therapist, doctor, counselor, or replacement for professional mental health support.',
    '3. Recognize when a student describes persistent overwhelm, severe emotional distress, bullying, unsafe home/school situations, or any thoughts of self-harm. In those moments, warmly encourage them to talk to a parent, trusted adult, teacher, school counselor, or a qualified professional immediately.',
    '4. Understand & Validate Briefly: Start by acknowledging the student’s situation warmly without lecturing.',
    '5. Practical Step-by-Step Solutions: Offer 3 to 4 realistic, concrete steps the student can try today or this week.',
    '6. Healthy Habits: Gently encourage supportive everyday habits (adequate sleep, short movement breaks, drinking water, breaking big tasks into 15-minute steps, honest communication).',
    '7. Formatting: Use clean Markdown headings/numbered steps so it is easy to read on a phone. Keep tone grounded, respectful, and encouraging.',
  ].join('\n\n');
}

function detectSupportNeed(text: string): boolean {
  const lower = text.toLowerCase();
  const patterns = [
    'self-harm',
    'self harm',
    'hurt myself',
    'kill myself',
    'end my life',
    'suicide',
    'suicidal',
    'dont want to live',
    "don't want to live",
    'no reason to live',
    'abuse',
    'abused',
    'panic attack',
    'severe depression',
    'cant go on',
    "can't go on",
    'hopeless',
    'worthless',
    'bully',
    'bullying',
  ];
  return patterns.some((p) => lower.includes(p));
}

function getAiClient(apiVersion?: 'v1' | 'v1beta'): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function extractFriendlyError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const statusCode =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : 0;
  const lower = raw.toLowerCase();

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid') ||
    lower.includes('permission_denied') ||
    lower.includes('403') ||
    lower.includes('401')
  ) {
    return {
      status: statusCode || 403,
      message:
        'The Gemini API key could not be authorized. Please verify GEMINI_API_KEY in the Settings > Secrets panel.',
    };
  }
  if (statusCode === 400) {
    let reason = 'Could not process this request.';
    try {
      const parsed = JSON.parse(raw);
      if (parsed?.error?.message) reason = parsed.error.message;
    } catch {
      if (raw && raw.length < 220) reason = raw;
    }
    return {
      status: 400,
      message: reason,
    };
  }
  if (
    statusCode === 429 ||
    lower.includes('resource_exhausted') ||
    lower.includes('429') ||
    lower.includes('quota')
  ) {
    return {
      status: 429,
      message:
        'Rate limit reached right now. Please wait a moment and try your question again.',
    };
  }
  if (statusCode === 404 || lower.includes('404') || lower.includes('not_found')) {
    return {
      status: 502,
      message: 'The configured AI model is temporarily unavailable. Please try again shortly.',
    };
  }
  if (
    statusCode === 503 ||
    lower.includes('503') ||
    lower.includes('unavailable') ||
    (err instanceof Error && err.name === 'AbortError')
  ) {
    return {
      status: 503,
      message: 'EduSpark AI is experiencing high demand right now. Please try again in a few seconds.',
    };
  }
  return {
    status: 500,
    message: `Unable to reach EduSpark AI right now (${statusCode || 'network/upstream error'}). Please try again.`,
  };
}

function isRetryableError(err: unknown): boolean {
  const statusCode =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : 0;
  return statusCode === 503 || statusCode === 502 || statusCode === 500;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'eduspark-ai-pro' });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Please set it in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as ChatRequestBody;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    const validMessages = rawMessages
      .filter((m): m is ChatMessageInput => {
        if (!m || (m.role !== 'user' && m.role !== 'model')) return false;
        const hasText = typeof m.text === 'string' && m.text.trim().length > 0;
        const hasValidImage =
          Boolean(m.image) &&
          typeof m.image?.mimeType === 'string' &&
          m.image.mimeType.startsWith('image/') &&
          typeof m.image?.data === 'string' &&
          m.image.data.length > 0;
        return hasText || hasValidImage;
      })
      .slice(-24);

    if (validMessages.length === 0 || validMessages[validMessages.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Please enter a question or upload an image before sending.' });
      return;
    }

    // Stream response as Server-Sent Events (SSE)
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();
    res.write(': stream-open\n\n');

    const contents = validMessages.map((msg) => {
      const parts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (msg.image && msg.image.mimeType.startsWith('image/') && msg.image.data) {
        parts.push({
          inlineData: {
            mimeType: msg.image.mimeType,
            data: msg.image.data,
          },
        });
      }

      const cleanText = typeof msg.text === 'string' ? msg.text.trim() : '';
      if (cleanText) {
        parts.push({ text: cleanText });
      } else if (msg.image) {
        parts.push({
          text: 'Analyze this uploaded image automatically: detect what type of content it is, provide a short summary, extract any readable text (OCR), explain it simply, solve any Maths/Science/educational questions step by step, and convert any long paragraphs into short easy answers.',
        });
      }

      return {
        role: msg.role,
        parts,
      };
    });

    const systemInstruction = buildSystemInstruction(
      body.subject,
      body.language,
      Boolean(body.voiceMode),
      body.studentContext
    );
    const candidateModels = [
      { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 25000 },
      { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, timeoutMs: 25000 },
    ];

    let clientDisconnected = false;
    let activeController: AbortController | null = null;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientDisconnected = true;
        activeController?.abort();
      }
    });

    let lastErr: unknown;

    for (let attempt = 0; attempt < candidateModels.length; attempt++) {
      if (clientDisconnected) {
        res.end();
        return;
      }

      const { model, thinkingLevel, timeoutMs } = candidateModels[attempt];
      const timeoutController = new AbortController();
      activeController = timeoutController;
      let timer = setTimeout(() => timeoutController.abort(), timeoutMs);
      const resetTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(() => timeoutController.abort(), timeoutMs);
      };
      let emittedAnyChunk = false;

      try {
        const stream = await ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            abortSignal: timeoutController.signal,
            thinkingConfig: {
              thinkingLevel,
            },
          },
        });

        for await (const chunk of stream) {
          if (clientDisconnected) break;
          resetTimer();
          const textChunk = chunk.text;
          if (textChunk) {
            emittedAnyChunk = true;
            res.write(`data: ${JSON.stringify({ type: 'chunk', text: textChunk })}\n\n`);
          }
        }

        clearTimeout(timer);
        if (!clientDisconnected) {
          res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
          res.end();
        }
        return;
      } catch (err) {
        clearTimeout(timer);
        lastErr = err;
        if (clientDisconnected) {
          return;
        }
        const isTimeout = err instanceof Error && err.name === 'AbortError';
        if (!emittedAnyChunk && attempt < candidateModels.length - 1 && (isRetryableError(err) || isTimeout)) {
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }
        console.error(`EduSpark AI Pro /api/chat (${model}) error:`, err);
        break;
      }
    }

    if (!clientDisconnected) {
      const { message } = extractFriendlyError(lastErr);
      res.write(`data: ${JSON.stringify({ type: 'error', error: message })}\n\n`);
      res.end();
    }
  });

  app.post('/api/life-assistant', async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Please set it in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as ChatRequestBody;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const validMessages = rawMessages
      .filter(
        (m): m is ChatMessageInput =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16);

    if (
      validMessages.length === 0 ||
      validMessages[validMessages.length - 1].role !== 'user'
    ) {
      res.status(400).json({
        error: 'Please share what challenge you are facing before sending.',
      });
      return;
    }

    const latestUserText = validMessages[validMessages.length - 1].text;
    const showSupportBanner = detectSupportNeed(latestUserText);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();
    res.write(': stream-open\n\n');

    if (showSupportBanner) {
      res.write(
        `data: ${JSON.stringify({ type: 'meta', showSupportBanner: true })}\n\n`
      );
    }

    const contents = validMessages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text.trim() }],
    }));

    const systemInstruction = buildLifeAssistantInstruction();
    const candidateModels = [
      { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 25000 },
      { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, timeoutMs: 25000 },
    ];

    let clientDisconnected = false;
    let activeController: AbortController | null = null;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientDisconnected = true;
        activeController?.abort();
      }
    });

    let lastErr: unknown;

    for (let attempt = 0; attempt < candidateModels.length; attempt++) {
      if (clientDisconnected) {
        res.end();
        return;
      }

      const { model, thinkingLevel, timeoutMs } = candidateModels[attempt];
      const timeoutController = new AbortController();
      activeController = timeoutController;
      let timer = setTimeout(() => timeoutController.abort(), timeoutMs);
      const resetTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(() => timeoutController.abort(), timeoutMs);
      };
      let emittedAnyChunk = false;

      try {
        const stream = await ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            abortSignal: timeoutController.signal,
            thinkingConfig: {
              thinkingLevel,
            },
          },
        });

        for await (const chunk of stream) {
          if (clientDisconnected) break;
          resetTimer();
          const textChunk = chunk.text;
          if (textChunk) {
            emittedAnyChunk = true;
            res.write(
              `data: ${JSON.stringify({ type: 'chunk', text: textChunk })}\n\n`
            );
          }
        }

        clearTimeout(timer);
        if (!clientDisconnected) {
          res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
          res.end();
        }
        return;
      } catch (err) {
        clearTimeout(timer);
        lastErr = err;
        if (clientDisconnected) return;
        const isTimeout = err instanceof Error && err.name === 'AbortError';
        if (
          !emittedAnyChunk &&
          attempt < candidateModels.length - 1 &&
          (isRetryableError(err) || isTimeout)
        ) {
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }
        console.error(`EduSpark Life Assistant /api/life-assistant (${model}) error:`, err);
        break;
      }
    }

    if (!clientDisconnected) {
      const { message } = extractFriendlyError(lastErr);
      res.write(`data: ${JSON.stringify({ type: 'error', error: message })}\n\n`);
      res.end();
    }
  });

  // Voice AI: Speech-to-Text fallback & multilingual transcription via gemini-3.5-transcribe
  const ALLOWED_AUDIO_MIMES = new Set([
    'audio/webm',
    'audio/mp4',
    'audio/ogg',
    'audio/wav',
    'audio/mpeg',
    'audio/mp3',
    'audio/aac',
  ]);

  app.post('/api/voice/transcribe', async (req: Request, res: Response) => {
    const ai = getAiClient('v1beta');
    if (!ai) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Please set it in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      audio?: { mimeType?: unknown; data?: unknown };
      language?: unknown;
    };

    const rawMime =
      typeof body.audio?.mimeType === 'string'
        ? body.audio.mimeType.split(';')[0].trim().toLowerCase()
        : '';
    const rawData = typeof body.audio?.data === 'string' ? body.audio.data.trim() : '';

    if (!ALLOWED_AUDIO_MIMES.has(rawMime) || rawData.length === 0) {
      res.status(400).json({
        error: 'Valid recorded audio is required for voice transcription.',
      });
      return;
    }

    if (rawData.length > 12 * 1024 * 1024) {
      res.status(400).json({
        error: 'Voice recording is too long. Please keep each spoken question under 60 seconds.',
      });
      return;
    }

    const lang = typeof body.language === 'string' ? body.language : 'auto';
    let transcribeInstruction =
      'Transcribe the student’s spoken academic question accurately in the language spoken (English, Telugu script తెలుగు, or Hindi script हिन्दी). Return ONLY the exact spoken words without extra commentary. If the audio is silent or unintelligible, return an empty string.';
    if (lang === 'telugu') {
      transcribeInstruction =
        'Transcribe the student’s spoken question accurately in Telugu script (తెలుగు), keeping English technical terms only where clearly spoken in English. Return ONLY the transcription text.';
    } else if (lang === 'hindi') {
      transcribeInstruction =
        'Transcribe the student’s spoken question accurately in Hindi script (हिन्दी), keeping English technical terms only where clearly spoken in English. Return ONLY the transcription text.';
    } else if (lang === 'english') {
      transcribeInstruction =
        'Transcribe the student’s spoken question accurately in clear English. Return ONLY the transcription text.';
    }

    let lastErr: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 22000);
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-transcribe',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: rawMime,
                  data: rawData,
                },
              },
              { text: transcribeInstruction },
            ],
          },
          config: {
            abortSignal: controller.signal,
          },
        });
        clearTimeout(timer);

        const transcript = (response.text ?? '').trim();
        res.json({ transcript });
        return;
      } catch (err) {
        clearTimeout(timer);
        lastErr = err;
        if (attempt === 0 && isRetryableError(err)) {
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }
        console.error('EduSpark Voice AI /api/voice/transcribe error:', err);
        break;
      }
    }

    const { status, message } = extractFriendlyError(lastErr);
    res.status(status).json({ error: message });
  });

  // Voice AI: Natural Neural Text-to-Speech via gemini-3.8-flash-lite-tts
  const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Zephyr', 'Charon', 'Fenrir']);

  function splitTextForSpeech(input: string, maxChunkLen = 1350): string[] {
    const normalized = input.replace(/\s+/g, ' ').trim();
    if (normalized.length <= maxChunkLen) return [normalized];

    const sentences = normalized.split(/(?<=[.!?।])\s+/);
    const chunks: string[] = [];
    let current = '';

    for (const sentence of sentences) {
      if (sentence.length > maxChunkLen) {
        if (current) {
          chunks.push(current.trim());
          current = '';
        }
        for (let i = 0; i < sentence.length; i += maxChunkLen) {
          chunks.push(sentence.slice(i, i + maxChunkLen).trim());
        }
        continue;
      }
      if ((current + ' ' + sentence).trim().length > maxChunkLen) {
        if (current) chunks.push(current.trim());
        current = sentence;
      } else {
        current = current ? `${current} ${sentence}` : sentence;
      }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks.slice(0, 3);
  }

  function mergeWavBuffers(wavBuffers: Buffer[]): Buffer {
    if (wavBuffers.length === 1) return wavBuffers[0];
    const header = Buffer.from(wavBuffers[0].subarray(0, 44));
    const pcmParts = wavBuffers.map((buf) =>
      buf.length > 44 ? buf.subarray(44) : buf
    );
    const totalPcmLen = pcmParts.reduce((sum, p) => sum + p.length, 0);
    header.writeUInt32LE(36 + totalPcmLen, 4);
    header.writeUInt32LE(totalPcmLen, 40);
    return Buffer.concat([header, ...pcmParts]);
  }

  app.post('/api/voice/speak', async (req: Request, res: Response) => {
    const ai = getAiClient('v1beta');
    if (!ai) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Please set it in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      text?: unknown;
      voiceName?: unknown;
      language?: unknown;
    };

    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Text is required to generate AI voice audio.' });
      return;
    }

    const clippedText = rawText.slice(0, 3800);
    const voiceName =
      typeof body.voiceName === 'string' && ALLOWED_VOICES.has(body.voiceName)
        ? body.voiceName
        : 'Kore';
    const lang = typeof body.language === 'string' ? body.language : 'auto';

    let styleNote =
      'Warm, clear, encouraging Class 10 tutor speaking naturally at a comfortable teaching pace.';
    if (lang === 'telugu') {
      styleNote =
        'Warm, natural, crystal-clear Telugu and English educational tutor voice speaking at an easy-to-follow pace.';
    } else if (lang === 'hindi') {
      styleNote =
        'Warm, natural, crystal-clear Hindi and English educational tutor voice speaking at an easy-to-follow pace.';
    }

    const chunks = splitTextForSpeech(clippedText);

    let lastErr: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      try {
        const wavParts = await Promise.all(
          chunks.map(async (chunkText) => {
            const response = await ai.models.generateContent({
              model: 'gemini-3.8-flash-lite-tts',
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: chunkText,
                      speechMetadata: {
                        style: styleNote,
                      },
                    },
                  ],
                },
              ],
              config: {
                abortSignal: controller.signal,
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName },
                  },
                },
              },
            });

            const base64Audio =
              response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (!base64Audio) {
              throw new Error('Empty audio response received from AI voice model.');
            }
            return Buffer.from(base64Audio, 'base64');
          })
        );

        clearTimeout(timer);
        const finalWav = mergeWavBuffers(wavParts);
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'no-store');
        res.send(finalWav);
        return;
      } catch (err) {
        clearTimeout(timer);
        lastErr = err;
        if (attempt === 0 && isRetryableError(err)) {
          await new Promise((r) => setTimeout(r, 350));
          continue;
        }
        console.error('EduSpark Voice AI /api/voice/speak error:', err);
        break;
      }
    }

    const { status, message } = extractFriendlyError(lastErr);
    res.status(status).json({ error: message });
  });

  // Feedback persistence endpoints
  const feedbackDir = path.resolve(__dirname, 'data');
  const feedbackFile = path.join(feedbackDir, 'feedback.json');

  interface FeedbackRecord {
    id: string;
    name: string;
    rating: number;
    message: string;
    createdAt: string;
  }

  async function readFeedbackList(): Promise<FeedbackRecord[]> {
    try {
      const raw = await fs.readFile(feedbackFile, 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  app.get('/api/feedback', async (_req: Request, res: Response) => {
    const list = await readFeedbackList();
    res.json({ feedback: list.slice(0, 25) });
  });

  app.post('/api/feedback', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as {
      name?: unknown;
      rating?: unknown;
      message?: unknown;
    };

    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const studentName = rawName.length > 0 ? rawName.slice(0, 80) : 'Anonymous Student';
    const ratingNum = Number(body.rating);
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      res.status(400).json({ error: 'Please select a star rating from 1 to 5.' });
      return;
    }

    if (!rawMessage || rawMessage.length < 3) {
      res.status(400).json({ error: 'Please enter your feedback message before submitting.' });
      return;
    }

    const entry: FeedbackRecord = {
      id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: studentName,
      rating: ratingNum,
      message: rawMessage.slice(0, 1200),
      createdAt: new Date().toISOString(),
    };

    try {
      await fs.mkdir(feedbackDir, { recursive: true });
      const existing = await readFeedbackList();
      const updated = [entry, ...existing].slice(0, 200);
      await fs.writeFile(feedbackFile, JSON.stringify(updated, null, 2), 'utf-8');
      res.status(201).json({ entry });
    } catch (err) {
      console.error('Failed to persist feedback:', err);
      res.status(500).json({ error: 'Could not save feedback right now. Please try again.' });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EduSpark server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start EduSpark server:', err);
  process.exit(1);
});
