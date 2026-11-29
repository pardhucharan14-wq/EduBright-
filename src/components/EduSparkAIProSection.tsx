import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type DragEvent,
  type KeyboardEvent,
} from 'react';
import ReactMarkdown from 'react-markdown';
import {
  AlertCircle,
  Check,
  Copy,
  ImagePlus,
  Loader2,
  Maximize2,
  MessageSquare,
  Mic,
  Minimize2,
  PanelLeft,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Send,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  cleanMarkdownForSpeech,
  createSilentWavDataUrl,
  getMicErrorMessage,
  getPreferredRecorderMimeType,
  getSpeechRecognitionCtor,
  mapLanguageToBcp47,
  type AiVoiceName,
  type BrowserSpeechRecognition,
} from '../utils/voiceUtils';
import {
  VoiceTalkStage,
  type VoiceInputState,
  type VoicePlaybackState,
} from './VoiceTalkStage';
import { usePlatformProgress } from '../context/PlatformProgressContext';
import { INDIAN_STATES, getBoardDisplayName } from '../data/indiaCurriculum';

export type TutorSubject =
  | 'All'
  | 'Maths'
  | 'Physical Science'
  | 'Biological Science'
  | 'English'
  | 'Telugu'
  | 'Hindi'
  | 'Social Studies';

export type TutorLanguage = 'auto' | 'english' | 'telugu' | 'hindi';

export interface ChatImageAttachment {
  mimeType: string;
  data: string; // base64 without data: prefix
  previewUrl: string;
  name: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: ChatImageAttachment;
  createdAt: number;
}

export interface ChatThread {
  id: string;
  title: string;
  subject: TutorSubject;
  language: TutorLanguage;
  messages: ChatMessage[];
  updatedAt: number;
}

export interface ExternalTutorPrompt {
  id: number;
  subject: TutorSubject;
  prompt: string;
}

interface EduSparkAIProSectionProps {
  externalPrompt?: ExternalTutorPrompt | null;
}

const STORAGE_KEY = 'eduspark_ai_pro_threads_v1';

const SUBJECTS: TutorSubject[] = [
  'All',
  'Maths',
  'Physical Science',
  'Biological Science',
  'English',
  'Telugu',
  'Hindi',
  'Social Studies',
];

const VOICE_STORAGE_KEY = 'eduspark_voice_replies_v1';

const LANGUAGES: { id: TutorLanguage; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'english', label: 'English' },
  { id: 'telugu', label: 'తెలుగు' },
  { id: 'hindi', label: 'हिन्दी' },
];

const STARTER_PROMPTS: { subject: TutorSubject; label: string; prompt: string }[] = [
  {
    subject: 'Maths',
    label: 'Maths · Step-by-Step',
    prompt: 'Solve 2x² - 8x + 6 = 0 step by step using the quadratic formula.',
  },
  {
    subject: 'Physical Science',
    label: 'Physical Science · Optics & Ohm’s Law',
    prompt: 'Explain Ohm’s Law (V = I × R) and calculate current when V = 12 V and R = 4 Ω.',
  },
  {
    subject: 'Biological Science',
    label: 'Biological Science · Class 10',
    prompt: 'Explain the role of nephrons in urine formation simply for a Class 10 student.',
  },
  {
    subject: 'Telugu',
    label: 'తెలుగు · వ్యాకరణం & వివరణ',
    prompt: 'కిరణజన్య సంయోగక్రియ (Photosynthesis) గురించి తెలుగులో సులభంగా వివరించండి.',
  },
  {
    subject: 'Hindi',
    label: 'हिन्दी · व्याकरण',
    prompt: 'संधि (Sandhi) क्या है? इसके मुख्य प्रकार उदाहरण सहित सरल भाषा में समझाएं।',
  },
  {
    subject: 'Social Studies',
    label: 'Social Studies · Class 10',
    prompt: 'What were the main causes of the Great Depression of 1929 and its impact on India?',
  },
];

function normalizeSubject(subject: unknown): TutorSubject {
  if (typeof subject === 'string') {
    if ((SUBJECTS as string[]).includes(subject)) {
      return subject as TutorSubject;
    }
    if (subject === 'Science') {
      return 'Physical Science';
    }
  }
  return 'All';
}

function createEmptyThread(
  subject: TutorSubject = 'All',
  language: TutorLanguage = 'auto'
): ChatThread {
  return {
    id: `thread-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Conversation',
    subject,
    language,
    messages: [],
    updatedAt: Date.now(),
  };
}

function loadThreads(): ChatThread[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createEmptyThread()];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return [createEmptyThread()];
    return parsed.map((t) => ({
      ...t,
      subject: normalizeSubject(t?.subject),
    }));
  } catch {
    return [createEmptyThread()];
  }
}

async function processImageFile(file: File): Promise<ChatImageAttachment> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP, or photo).');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('Image is larger than 20 MB. Please choose a smaller image.');
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const MAX_DIM = 1600;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width >= height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Could not process the selected image.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const outputMime =
          file.type === 'image/png' && file.size < 600_000 ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(outputMime, 0.85);
        const base64Data = dataUrl.split(',')[1] ?? '';

        URL.revokeObjectURL(objectUrl);
        resolve({
          mimeType: outputMime,
          data: base64Data,
          previewUrl: dataUrl,
          name: file.name || 'Uploaded image',
        });
      } catch {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Failed to prepare image for analysis.'));
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read the selected image file.'));
    };

    img.src = objectUrl;
  });
}

const IMAGE_PRESETS: { label: string; prompt: string }[] = [
  {
    label: 'Full Smart Analysis',
    prompt:
      'Analyze this image automatically: detect what type it is, give a short image summary, extract text (OCR), explain it simply, solve any questions step by step, and provide short easy answers for any long paragraphs.',
  },
  {
    label: 'Solve Step-by-Step',
    prompt:
      'Detect and solve every Maths, Science, or educational question in this image step by step with clear explanations and final answers.',
  },
  {
    label: 'Extract Text (OCR)',
    prompt:
      'Extract all readable text from this image accurately (OCR) and organize it cleanly, then provide a brief summary.',
  },
  {
    label: 'Short Answers',
    prompt:
      'Read the questions or long paragraphs in this image and convert them into short, easy-to-remember answers and key bullet points.',
  },
];

export function EduSparkAIProSection({ externalPrompt }: EduSparkAIProSectionProps) {
  const { data: platformData } = usePlatformProgress();
  const activeStateInfo =
    INDIAN_STATES.find((s) => s.id === platformData.studentProfile.stateId) ??
    INDIAN_STATES[0];
  const activeBoardName = getBoardDisplayName(
    platformData.studentProfile.stateId,
    platformData.studentProfile.boardId
  );

  const [threads, setThreads] = useState<ChatThread[]>(() => loadThreads());
  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    const initial = loadThreads();
    return initial[0].id;
  });

  const [input, setInput] = useState('');
  const [pendingImage, setPendingImage] = useState<ChatImageAttachment | null>(null);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isWaitingFirstToken, setIsWaitingFirstToken] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // EduSpark Voice AI – Talk & Learn state
  const [voiceModeOpen, setVoiceModeOpen] = useState(false);
  const [voiceRepliesEnabled, setVoiceRepliesEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(VOICE_STORAGE_KEY) !== 'false';
    } catch {
      return true;
    }
  });
  const [selectedVoice, setSelectedVoice] = useState<AiVoiceName>('Kore');
  const [voiceInputState, setVoiceInputState] = useState<VoiceInputState>('idle');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [usingRecorderFallback, setUsingRecorderFallback] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [activeAudioMsgId, setActiveAudioMsgId] = useState<string | null>(null);
  const [playbackState, setPlaybackState] = useState<VoicePlaybackState>('idle');
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lastHandledPromptIdRef = useRef<number | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const audioUnlockedRef = useRef(false);
  const ttsAbortRef = useRef<AbortController | null>(null);
  const ttsRequestSeqRef = useRef(0);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const preferServerTranscribeRef = useRef(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recorderCancelledRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const micRafRef = useRef<number | null>(null);
  const activeLanguageRef = useRef<TutorLanguage>('auto');

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];
  activeLanguageRef.current = activeThread.language;

  // Persist conversation history cleanly with quota-safe fallback for heavy images
  useEffect(() => {
    const recent = threads.slice(0, 20);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
    } catch {
      try {
        const withoutHeavyImages = recent.map((thread) => ({
          ...thread,
          messages: thread.messages.map((m) =>
            m.image
              ? {
                  ...m,
                  image: undefined,
                  text: m.text || `[Image: ${m.image.name}]`,
                }
              : m
          ),
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(withoutHeavyImages));
      } catch {
        // Ignore if storage is disabled
      }
    }
  }, [threads]);

  // Auto-scroll chat feed when messages stream
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [activeThread?.messages, isWaitingFirstToken]);

  // Lock body scroll when full-screen mode is active on mobile/desktop
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input]);

  // Persist voice reply preference
  useEffect(() => {
    try {
      localStorage.setItem(VOICE_STORAGE_KEY, String(voiceRepliesEnabled));
    } catch {
      // Ignore storage errors
    }
  }, [voiceRepliesEnabled]);

  // Cleanup audio URLs, streams, and recognizers on unmount
  useEffect(() => {
    const cache = audioCacheRef.current;
    return () => {
      ttsAbortRef.current?.abort();
      recognitionRef.current?.abort();
      if (micRafRef.current !== null) cancelAnimationFrame(micRafRef.current);
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
      for (const blobUrl of cache.values()) {
        URL.revokeObjectURL(blobUrl);
      }
      cache.clear();
    };
  }, []);

  const unlockAudioElement = () => {
    const el = audioRef.current;
    if (!el || audioUnlockedRef.current) return;
    try {
      el.src = createSilentWavDataUrl();
      el.muted = true;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        void playPromise
          .then(() => {
            el.pause();
            el.currentTime = 0;
            el.muted = false;
            audioUnlockedRef.current = true;
          })
          .catch(() => {
            el.muted = false;
          });
      }
    } catch {
      el.muted = false;
    }
  };

  const stopAudioPlayback = () => {
    ttsRequestSeqRef.current += 1;
    ttsAbortRef.current?.abort();
    ttsAbortRef.current = null;
    const el = audioRef.current;
    if (el) {
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        // Ignore seek errors when empty
      }
    }
    setAudioCurrentTime(0);
    setPlaybackState('idle');
  };

  const cleanupMicResources = () => {
    if (micRafRef.current !== null) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setMicLevel(0);
  };

  const playMessageVoice = async (
    msgId: string,
    rawMarkdown: string,
    overrideLanguage?: TutorLanguage
  ) => {
    const spokenText = cleanMarkdownForSpeech(rawMarkdown);
    if (!spokenText) return;

    unlockAudioElement();
    stopAudioPlayback();

    const seq = ++ttsRequestSeqRef.current;
    const cacheKey = `${msgId}:${selectedVoice}`;
    const cachedUrl = audioCacheRef.current.get(cacheKey);
    const el = audioRef.current;
    if (!el) return;

    setActiveAudioMsgId(msgId);

    if (cachedUrl) {
      el.src = cachedUrl;
      el.currentTime = 0;
      try {
        await el.play();
        setPlaybackState('playing');
      } catch {
        setPlaybackState('paused');
        setErrorMsg('Tap Play to start audio playback on this device.');
      }
      return;
    }

    setPlaybackState('loading');
    setAudioDuration(0);
    setAudioCurrentTime(0);

    const controller = new AbortController();
    ttsAbortRef.current = controller;

    try {
      const response = await fetch('/api/voice/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: spokenText,
          voiceName: selectedVoice,
          language: overrideLanguage ?? activeLanguageRef.current,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let msg = 'Could not generate AI voice audio right now.';
        try {
          const data = await response.json();
          if (data?.error) msg = data.error;
        } catch {
          // Ignore parse failure
        }
        throw new Error(msg);
      }

      const wavBlob = await response.blob();
      if (seq !== ttsRequestSeqRef.current) return;

      const blobUrl = URL.createObjectURL(wavBlob);
      audioCacheRef.current.set(cacheKey, blobUrl);

      el.src = blobUrl;
      el.currentTime = 0;
      try {
        await el.play();
        if (seq === ttsRequestSeqRef.current) {
          setPlaybackState('playing');
        }
      } catch {
        if (seq === ttsRequestSeqRef.current) {
          setPlaybackState('paused');
          setErrorMsg('Voice audio is ready — tap Play to listen.');
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (seq === ttsRequestSeqRef.current) {
        setPlaybackState('idle');
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to play AI voice right now.'
        );
      }
    }
  };

  const handlePauseOrResumeAudio = (msg?: ChatMessage) => {
    unlockAudioElement();
    const el = audioRef.current;
    if (!el) return;

    if (msg && msg.id !== activeAudioMsgId) {
      void playMessageVoice(msg.id, msg.text);
      return;
    }

    if (playbackState === 'playing') {
      el.pause();
      setPlaybackState('paused');
      return;
    }

    if (playbackState === 'paused' && el.src) {
      void el.play().then(() => setPlaybackState('playing')).catch(() => {
        setErrorMsg('Tap Play again to resume audio playback.');
      });
      return;
    }

    // Idle state: play target message or latest model message
    const target =
      msg ??
      [...activeThread.messages]
        .reverse()
        .find((m) => m.role === 'model' && m.text.trim().length > 0);
    if (target) {
      void playMessageVoice(target.id, target.text);
    }
  };

  const handleReplayAudio = (msg?: ChatMessage) => {
    unlockAudioElement();
    const el = audioRef.current;
    const targetId = msg?.id ?? activeAudioMsgId;
    if (
      el &&
      targetId &&
      targetId === activeAudioMsgId &&
      audioCacheRef.current.has(`${targetId}:${selectedVoice}`)
    ) {
      el.currentTime = 0;
      void el.play().then(() => setPlaybackState('playing')).catch(() => {
        setPlaybackState('paused');
      });
      return;
    }

    const fallbackMsg =
      msg ??
      activeThread.messages.find((m) => m.id === activeAudioMsgId) ??
      [...activeThread.messages]
        .reverse()
        .find((m) => m.role === 'model' && m.text.trim().length > 0);
    if (fallbackMsg) {
      void playMessageVoice(fallbackMsg.id, fallbackMsg.text);
    }
  };

  const updateThread = (
    threadId: string,
    updater: (thread: ChatThread) => ChatThread
  ) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? updater(t) : t)));
  };

  const handleAttachFile = async (file: File) => {
    setErrorMsg(null);
    setIsProcessingImage(true);
    try {
      const processed = await processImageFile(file);
      setPendingImage(processed);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to attach image.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) {
      void handleAttachFile(file);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          void handleAttachFile(file);
          return;
        }
      }
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!isDraggingFile) setIsDraggingFile(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDraggingFile(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      void handleAttachFile(file);
    }
  };

  const sendMessage = async (
    rawText: string,
    overrideSubject?: TutorSubject,
    overrideLanguage?: TutorLanguage,
    forceNewThread?: boolean,
    overrideImage?: ChatImageAttachment | null,
    autoSpeakReply?: boolean
  ) => {
    const trimmed = rawText.trim();
    const imageToSend =
      overrideImage !== undefined ? overrideImage : pendingImage;

    if ((!trimmed && !imageToSend) || isStreaming || isProcessingImage) return;

    unlockAudioElement();
    stopAudioPlayback();

    let targetThread = activeThread;
    if (forceNewThread) {
      const fresh = createEmptyThread(
        overrideSubject ?? activeThread.subject,
        overrideLanguage ?? activeThread.language
      );
      setThreads((prev) => [fresh, ...prev]);
      setActiveThreadId(fresh.id);
      targetThread = fresh;
    }

    const threadId = targetThread.id;
    const subjectToUse = overrideSubject ?? targetThread.subject;
    const languageToUse = overrideLanguage ?? targetThread.language;

    const displayText =
      trimmed ||
      'Analyze this image: explain what it shows, extract text (OCR), solve any questions step by step, and give a short summary.';

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: displayText,
      image: imageToSend ?? undefined,
      createdAt: Date.now(),
    };

    const assistantMessageId = `model-${Date.now() + 1}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantMessageId,
      role: 'model',
      text: '',
      createdAt: Date.now() + 1,
    };

    const priorMessages = targetThread.messages;
    const titleSource = trimmed || `Image: ${imageToSend?.name ?? 'Study Scan'}`;
    const nextTitle =
      priorMessages.length === 0
        ? titleSource.length > 44
          ? `${titleSource.slice(0, 44)}…`
          : titleSource
        : targetThread.title;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              title: nextTitle,
              subject: subjectToUse,
              language: languageToUse,
              updatedAt: Date.now(),
              messages: [...t.messages, userMessage, placeholderAssistant],
            }
          : t
      )
    );

    setInput('');
    setPendingImage(null);
    setErrorMsg(null);
    setIsStreaming(true);
    setIsWaitingFirstToken(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const payloadMessages = [...priorMessages, userMessage].map((m) => ({
      role: m.role,
      text: m.text,
      image: m.image
        ? {
            mimeType: m.image.mimeType,
            data: m.image.data,
          }
        : undefined,
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          subject: subjectToUse,
          language: languageToUse,
          voiceMode: Boolean(autoSpeakReply || voiceModeOpen),
          studentContext: {
            stateName: activeStateInfo.name,
            boardName: activeBoardName,
            classLevel: platformData.studentProfile.classLevel,
          },
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverError = 'Unable to connect to EduSpark AI right now.';
        try {
          const data = await response.json();
          if (data?.error) serverError = data.error;
        } catch {
          // Ignore non-JSON error body
        }
        throw new Error(serverError);
      }

      if (!response.body) {
        throw new Error('No response stream received from the server.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = '';
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split('\n\n');
        sseBuffer = events.pop() ?? '';

        for (const eventBlock of events) {
          const lines = eventBlock.split('\n');
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const jsonStr = line.slice(6).trim();
            if (!jsonStr) continue;

            try {
              const parsed = JSON.parse(jsonStr) as {
                type: 'chunk' | 'done' | 'error';
                text?: string;
                error?: string;
              };

              if (parsed.type === 'chunk' && parsed.text) {
                accumulatedText += parsed.text;
                setIsWaitingFirstToken(false);

                updateThread(threadId, (t) => ({
                  ...t,
                  updatedAt: Date.now(),
                  messages: t.messages.map((m) =>
                    m.id === assistantMessageId ? { ...m, text: accumulatedText } : m
                  ),
                }));
              } else if (parsed.type === 'error') {
                throw new Error(parsed.error || 'AI generation failed.');
              }
            } catch (parseErr) {
              if (
                parseErr instanceof Error &&
                parseErr.message !== 'Unexpected end of JSON input' &&
                !parseErr.message.includes('JSON')
              ) {
                throw parseErr;
              }
            }
          }
        }
      }

      if (!accumulatedText.trim()) {
        updateThread(threadId, (t) => ({
          ...t,
          messages: t.messages.filter((m) => m.id !== assistantMessageId),
        }));
        setErrorMsg('No response received. Please try asking your question again.');
      } else if ((autoSpeakReply || voiceModeOpen) && voiceRepliesEnabled) {
        void playMessageVoice(assistantMessageId, accumulatedText, languageToUse);
      }
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      if (!isAbort) {
        const message =
          err instanceof Error
            ? err.message
            : 'Something went wrong while reaching EduSpark AI.';
        setErrorMsg(message);
      }

      updateThread(threadId, (t) => ({
        ...t,
        messages: t.messages.filter(
          (m) => m.id !== assistantMessageId || m.text.trim().length > 0
        ),
      }));
    } finally {
      setIsStreaming(false);
      setIsWaitingFirstToken(false);
      abortControllerRef.current = null;
    }
  };

  // Triggered when user clicks "Ask AI Pro" on a subject quiz explanation
  useEffect(() => {
    if (
      externalPrompt &&
      externalPrompt.id !== lastHandledPromptIdRef.current
    ) {
      lastHandledPromptIdRef.current = externalPrompt.id;
      void sendMessage(
        externalPrompt.prompt,
        externalPrompt.subject,
        activeThread.language,
        true
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  const startMediaRecorderFlow = async () => {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setVoiceInputState('idle');
      setErrorMsg(
        'Microphone recording is not supported in this browser. Please type your question or try Chrome/Safari.'
      );
      return;
    }

    setErrorMsg(null);
    setLiveTranscript('');
    setUsingRecorderFallback(true);
    recorderCancelledRef.current = false;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Setup live mic volume meter via Web Audio API
      try {
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioContextCtor) {
          const ctx = new AudioContextCtor();
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);
          const dataArr = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            analyser.getByteFrequencyData(dataArr);
            let sum = 0;
            for (let i = 0; i < dataArr.length; i++) sum += dataArr[i];
            const avg = sum / dataArr.length / 128;
            setMicLevel(Math.min(1, avg));
            micRafRef.current = requestAnimationFrame(tick);
          };
          micRafRef.current = requestAnimationFrame(tick);
        }
      } catch {
        // Ignore visualizer failure if AudioContext is blocked
      }

      const preferredMime = getPreferredRecorderMimeType();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        cleanupMicResources();
        mediaRecorderRef.current = null;

        if (recorderCancelledRef.current) {
          setVoiceInputState('idle');
          return;
        }

        const finalMime = recorder.mimeType || preferredMime || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, { type: finalMime });
        audioChunksRef.current = [];

        if (audioBlob.size < 400) {
          setVoiceInputState('idle');
          setErrorMsg('No speech detected. Tap the microphone and speak clearly.');
          return;
        }

        setVoiceInputState('transcribing');
        try {
          const base64Audio = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const resStr = typeof reader.result === 'string' ? reader.result : '';
              const base64 = resStr.split(',')[1] ?? '';
              resolve(base64);
            };
            reader.onerror = () => reject(new Error('Could not read recorded audio.'));
            reader.readAsDataURL(audioBlob);
          });

          const resp = await fetch('/api/voice/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audio: { mimeType: finalMime, data: base64Audio },
              language: activeLanguageRef.current,
            }),
          });

          const data = await resp.json();
          if (!resp.ok) {
            throw new Error(data?.error || 'Could not transcribe your voice question.');
          }

          const transcript = typeof data?.transcript === 'string' ? data.transcript.trim() : '';
          setVoiceInputState('idle');
          if (!transcript) {
            setErrorMsg('Could not hear any words clearly. Please try speaking again.');
            return;
          }

          setLiveTranscript(transcript);
          void sendMessage(transcript, undefined, undefined, false, undefined, true);
        } catch (err) {
          setVoiceInputState('idle');
          setErrorMsg(
            err instanceof Error ? err.message : 'Voice transcription failed. Please try again.'
          );
        }
      };

      recorder.start();
      setVoiceInputState('listening');
    } catch (err) {
      cleanupMicResources();
      setVoiceInputState('idle');
      setErrorMsg(getMicErrorMessage(err));
    }
  };

  const startVoiceListening = () => {
    if (isStreaming || isProcessingImage || voiceInputState === 'transcribing') return;

    unlockAudioElement();
    stopAudioPlayback();
    setErrorMsg(null);
    setLiveTranscript('');
    setVoiceModeOpen(true);

    const SpeechRecognitionCtor = getSpeechRecognitionCtor();
    if (!SpeechRecognitionCtor || preferServerTranscribeRef.current) {
      void startMediaRecorderFlow();
      return;
    }

    setUsingRecorderFallback(false);
    let finalTranscript = '';
    let latestTranscript = '';
    let switchedToFallback = false;

    try {
      const recognition = new SpeechRecognitionCtor();
      recognitionRef.current = recognition;
      recognition.lang = mapLanguageToBcp47(activeThread.language);
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setVoiceInputState('listening');
      };

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0]?.transcript ?? '';
          if (event.results[i].isFinal) {
            finalTranscript += piece + ' ';
          } else {
            interim += piece;
          }
        }
        latestTranscript = (finalTranscript + interim).trim();
        setLiveTranscript(latestTranscript);
      };

      recognition.onerror = (event) => {
        if (
          event.error === 'network' ||
          event.error === 'service-not-allowed' ||
          event.error === 'language-not-supported'
        ) {
          preferServerTranscribeRef.current = true;
          switchedToFallback = true;
          recognitionRef.current = null;
          void startMediaRecorderFlow();
          return;
        }

        recognitionRef.current = null;
        setVoiceInputState('idle');

        if (event.error === 'not-allowed') {
          setErrorMsg(
            'Microphone permission was denied. Please allow microphone access in your browser settings and try again.'
          );
        } else if (event.error === 'audio-capture') {
          setErrorMsg(
            'No microphone was detected on this device. Please connect a mic or type your question.'
          );
        } else if (event.error === 'no-speech') {
          setErrorMsg('No speech detected. Tap the microphone and speak your question.');
        } else if (event.error !== 'aborted') {
          setErrorMsg(`Voice recognition stopped (${event.error}). Please try again.`);
        }
      };

      recognition.onend = () => {
        if (switchedToFallback) return;
        recognitionRef.current = null;
        setVoiceInputState('idle');
        const readyText = (finalTranscript || latestTranscript).trim();
        if (readyText) {
          setLiveTranscript(readyText);
          void sendMessage(readyText, undefined, undefined, false, undefined, true);
        }
      };

      recognition.start();
    } catch {
      preferServerTranscribeRef.current = true;
      void startMediaRecorderFlow();
    }
  };

  const stopAndSubmitListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      recorderCancelledRef.current = false;
      mediaRecorderRef.current.stop();
    }
  };

  const cancelVoiceListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      recorderCancelledRef.current = true;
      mediaRecorderRef.current.stop();
    } else {
      cleanupMicResources();
    }
    setLiveTranscript('');
    setVoiceInputState('idle');
  };

  const handleMicToggle = () => {
    if (voiceInputState === 'listening') {
      stopAndSubmitListening();
    } else {
      startVoiceListening();
    }
  };

  const handleStopStreaming = () => {
    abortControllerRef.current?.abort();
  };

  const handleNewChat = () => {
    if (isStreaming) handleStopStreaming();
    cancelVoiceListening();
    stopAudioPlayback();
    setActiveAudioMsgId(null);
    const fresh = createEmptyThread(activeThread.subject, activeThread.language);
    setThreads((prev) => [fresh, ...prev]);
    setActiveThreadId(fresh.id);
    setErrorMsg(null);
    setSidebarOpen(false);
  };

  const handleClearCurrentChat = () => {
    if (isStreaming) handleStopStreaming();
    cancelVoiceListening();
    stopAudioPlayback();
    setActiveAudioMsgId(null);
    setErrorMsg(null);
    updateThread(activeThread.id, (t) => ({
      ...t,
      title: 'New Conversation',
      messages: [],
      updatedAt: Date.now(),
    }));
  };

  const handleDeleteThread = (threadId: string) => {
    if (threadId === activeThread.id) {
      if (isStreaming) handleStopStreaming();
      cancelVoiceListening();
      stopAudioPlayback();
      setActiveAudioMsgId(null);
    }
    setThreads((prev) => {
      const remaining = prev.filter((t) => t.id !== threadId);
      if (remaining.length === 0) {
        const fresh = createEmptyThread();
        setActiveThreadId(fresh.id);
        return [fresh];
      }
      if (threadId === activeThread.id) {
        setActiveThreadId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleClearAllHistory = () => {
    if (isStreaming) handleStopStreaming();
    cancelVoiceListening();
    stopAudioPlayback();
    setActiveAudioMsgId(null);
    const fresh = createEmptyThread(activeThread.subject, activeThread.language);
    setThreads([fresh]);
    setActiveThreadId(fresh.id);
    setErrorMsg(null);
    setSidebarOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleCopy = async (msgId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(msgId);
      setTimeout(() => setCopiedMsgId(null), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const lastMessage = activeThread.messages[activeThread.messages.length - 1];
  const showFollowUpChips =
    !isStreaming &&
    activeThread.messages.length > 0 &&
    lastMessage?.role === 'model' &&
    lastMessage.text.trim().length > 0;

  return (
    <section
      id="ai-pro"
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-white dark:bg-[#070d1d] flex flex-col h-[100dvh]'
          : 'py-12 sm:py-16 bg-slate-50 dark:bg-[#0a1226] border-b border-slate-200 dark:border-white/10 scroll-mt-16 transition-colors'
      }
    >
      {/* Persistent Audio Element for Voice AI playback across desktop & Android */}
      <audio
        ref={audioRef}
        playsInline
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) setAudioDuration(dur);
        }}
        onTimeUpdate={(e) => {
          setAudioCurrentTime(e.currentTarget.currentTime);
        }}
        onPlay={() => setPlaybackState('playing')}
        onPause={() => {
          setPlaybackState((prev) => (prev === 'playing' ? 'paused' : prev));
        }}
        onEnded={() => {
          setAudioCurrentTime(0);
          setPlaybackState('idle');
        }}
        onError={() => {
          if (audioRef.current?.src?.startsWith('blob:')) {
            setPlaybackState('idle');
            setErrorMsg('Audio playback failed on this device. Tap Replay to try again.');
          }
        }}
        className="hidden"
      />

      <div
        className={
          isFullscreen
            ? 'flex-1 flex flex-col h-full w-full'
            : 'max-w-[1200px] mx-auto px-4 sm:px-6'
        }
      >
        {/* Section Header (Hidden in Fullscreen mode to maximize chat viewport) */}
        {!isFullscreen && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-1.5">
                Unified Text, Voice &amp; Vision Companion · Class {platformData.studentProfile.classLevel} ({activeBoardName})
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                EduSpark AI – Your Smart Learning Companion
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 max-w-lg text-sm sm:text-base leading-relaxed">
              Speak naturally, type questions, or upload textbook photos for step-by-step
              answers tailored to {activeStateInfo.name} · Class {platformData.studentProfile.classLevel} in English, తెలుగు, or हिन्दी.
            </p>
          </div>
        )}

        {/* Unified Application Frame */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative flex bg-white dark:bg-[#0e1730] overflow-hidden shadow-sm dark:shadow-none ${
            isFullscreen
              ? 'flex-1 h-full rounded-none border-0'
              : 'rounded-2xl border border-slate-200 dark:border-white/15 h-[76dvh] min-h-[540px] max-h-[780px]'
          }`}
        >
          {/* Drag-and-Drop Overlay */}
          {isDraggingFile && (
            <div className="absolute inset-0 z-50 bg-slate-950/85 text-white flex flex-col items-center justify-center p-6 text-center pointer-events-none">
              <ImagePlus className="w-10 h-10 text-[#65e6c4] mb-3" />
              <div className="font-display text-xl font-bold mb-1">
                Drop image to analyze
              </div>
              <p className="text-sm text-slate-300">
                Supports Maths/Science problems, notes, diagrams, and textbook pages
              </p>
            </div>
          )}

          {/* Mobile Backdrop when History Drawer is open */}
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-30 bg-slate-950/70 md:hidden"
              aria-hidden="true"
            />
          )}

          {/* Left Sidebar: Conversation History */}
          <aside
            aria-label="Conversation history"
            className={`${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
            } fixed md:static inset-y-0 left-0 z-40 w-72 shrink-0 bg-slate-100 dark:bg-[#070d1d] text-slate-900 dark:text-slate-100 flex flex-col border-r border-slate-200 dark:border-white/10 transition-transform duration-200`}
          >
            <div className="p-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleNewChat}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                New Chat
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close history sidebar"
                className="md:hidden w-11 h-11 rounded-xl inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 pt-4 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Conversation History
            </div>

            <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1">
              {threads.map((thread) => {
                const isActive = thread.id === activeThread.id;
                return (
                  <div
                    key={thread.id}
                    className={`group flex items-center gap-1 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-white dark:bg-[#132043] text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 shadow-xs'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/5 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveThreadId(thread.id);
                        setErrorMsg(null);
                        setSidebarOpen(false);
                      }}
                      className="flex-1 min-w-0 text-left px-3 py-2.5 flex items-start gap-2.5 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-teal-700 dark:text-[#65e6c4] shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">
                          {thread.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {thread.subject} · {thread.messages.length} msgs
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteThread(thread.id)}
                      aria-label={`Delete conversation ${thread.title}`}
                      className="w-9 h-9 mr-1 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-red-500 dark:hover:text-red-300 hover:bg-slate-200/60 dark:hover:bg-white/10 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="p-3 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={handleClearAllHistory}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-white/15 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear All History
              </button>
            </div>
          </aside>

          {/* Main Chat Column */}
          <div className="flex-1 min-w-0 flex flex-col bg-white dark:bg-[#0e1730]">
            {/* Chat Header Controls */}
            <div className="border-b border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#132043] px-3 sm:px-5 py-2.5 flex flex-col gap-2.5">
              {/* Top Row: History button, Title, Language, Talk & Learn, Clear Chat, Fullscreen */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    aria-label="Open conversation history"
                    className="md:hidden w-11 h-11 -ml-1 rounded-xl inline-flex items-center justify-center text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                  >
                    <PanelLeft className="w-5 h-5" />
                  </button>
                  <div className="min-w-0">
                    <div className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                      EduSpark AI
                    </div>
                    <div className="text-[11px] font-medium text-teal-700 dark:text-[#65e6c4] truncate">
                      Class {platformData.studentProfile.classLevel} · {activeBoardName}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 overflow-x-auto">
                  {/* Language Toggle (Auto / EN / తెలుగు / हिन्दी) */}
                  <div
                    role="group"
                    aria-label="Conversation language"
                    className="inline-flex items-center p-0.5 rounded-lg bg-white dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 shrink-0"
                  >
                    {LANGUAGES.map((lang) => {
                      const active = activeThread.language === lang.id;
                      return (
                        <button
                          key={lang.id}
                          type="button"
                          onClick={() =>
                            updateThread(activeThread.id, (t) => ({
                              ...t,
                              language: lang.id,
                            }))
                          }
                          className={`px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                          }`}
                        >
                          {lang.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Voice Mode Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      unlockAudioElement();
                      setVoiceModeOpen((prev) => !prev);
                    }}
                    aria-pressed={voiceModeOpen}
                    title="Open Voice Conversation Panel"
                    className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      voiceModeOpen
                        ? 'bg-teal-600 text-white border-teal-600 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:border-[#65e6c4]'
                        : 'border-slate-300 dark:border-white/15 bg-white dark:bg-[#070d1d] text-teal-700 dark:text-[#65e6c4] hover:bg-slate-200/70 dark:hover:bg-white/10'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span className="hidden lg:inline">Voice Mode</span>
                  </button>

                  {/* Enable / Disable Auto Voice Replies */}
                  <button
                    type="button"
                    onClick={() => {
                      unlockAudioElement();
                      setVoiceRepliesEnabled((prev) => {
                        const next = !prev;
                        if (!next) stopAudioPlayback();
                        return next;
                      });
                    }}
                    aria-pressed={voiceRepliesEnabled}
                    aria-label={
                      voiceRepliesEnabled
                        ? 'Disable automatic voice replies'
                        : 'Enable automatic voice replies'
                    }
                    title={voiceRepliesEnabled ? 'Voice replies enabled' : 'Voice replies muted'}
                    className={`w-9 h-9 rounded-lg border inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                      voiceRepliesEnabled
                        ? 'border-teal-600/40 dark:border-[#65e6c4]/40 bg-white dark:bg-[#070d1d] text-teal-700 dark:text-[#65e6c4] hover:bg-slate-200/70 dark:hover:bg-white/10'
                        : 'border-slate-300 dark:border-white/15 bg-white dark:bg-[#070d1d] text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {voiceRepliesEnabled ? (
                      <Volume2 className="w-4 h-4" />
                    ) : (
                      <VolumeX className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleClearCurrentChat}
                    title="Clear current chat"
                    className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#070d1d] text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden xl:inline">Clear Chat</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsFullscreen((prev) => !prev)}
                    aria-label={isFullscreen ? 'Exit full screen' : 'Expand full screen'}
                    title={isFullscreen ? 'Exit full screen' : 'Expand full screen'}
                    className="w-9 h-9 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#070d1d] text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Second Row: Subject Focus Tabs */}
              <div
                role="tablist"
                aria-label="Tutor subject focus"
                className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
              >
                {SUBJECTS.map((subj) => {
                  const isSelected = activeThread.subject === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() =>
                        updateThread(activeThread.id, (t) => ({
                          ...t,
                          subject: subj,
                        }))
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                          : 'bg-white dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {subj}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Voice Interactive Stage */}
            {voiceModeOpen && (
              <VoiceTalkStage
                voiceInputState={voiceInputState}
                isAiThinking={isStreaming}
                playbackState={playbackState}
                voiceRepliesEnabled={voiceRepliesEnabled}
                onToggleVoiceReplies={() => {
                  unlockAudioElement();
                  setVoiceRepliesEnabled((prev) => {
                    const next = !prev;
                    if (!next) stopAudioPlayback();
                    return next;
                  });
                }}
                selectedVoice={selectedVoice}
                onSelectVoice={(v) => {
                  stopAudioPlayback();
                  setSelectedVoice(v);
                }}
                language={activeThread.language}
                liveTranscript={liveTranscript}
                usingRecorderFallback={usingRecorderFallback}
                micLevel={micLevel}
                audioCurrentTime={audioCurrentTime}
                audioDuration={audioDuration}
                hasActiveAudioMessage={
                  Boolean(activeAudioMsgId) ||
                  activeThread.messages.some(
                    (m) => m.role === 'model' && m.text.trim().length > 0
                  )
                }
                onMicAction={handleMicToggle}
                onCancelListening={cancelVoiceListening}
                onPauseOrResume={() => handlePauseOrResumeAudio()}
                onReplay={() => handleReplayAudio()}
                onStopAudio={stopAudioPlayback}
                onCloseStage={() => {
                  cancelVoiceListening();
                  setVoiceModeOpen(false);
                }}
              />
            )}

            {/* Messages Scroll Area */}
            <div
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6 bg-slate-50 dark:bg-[#0a1226]"
            >
              {activeThread.messages.length === 0 ? (
                /* Empty / Welcome State */
                <div className="max-w-2xl mx-auto py-4 sm:py-6">
                  <div className="text-center mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-teal-600/10 dark:bg-[#132043] border border-teal-600/25 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] font-display font-bold text-lg inline-flex items-center justify-center mb-4">
                      ES
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2 text-balance">
                      EduSpark AI – Your Smart Learning Companion
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                      Ask using your voice, type any Class 1–10 question, or upload a
                      textbook or homework photo in English, తెలుగు, or हिन्दी.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={startVoiceListening}
                        className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] text-sm font-bold transition-colors cursor-pointer"
                      >
                        <Mic className="w-4 h-4" />
                        Speak a Question
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white hover:border-teal-600 dark:hover:border-[#65e6c4] text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <ImagePlus className="w-4 h-4 text-teal-700 dark:text-[#65e6c4]" />
                        Upload or Capture Image
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {STARTER_PROMPTS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => void sendMessage(item.prompt, item.subject)}
                        className="text-left p-4 rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 hover:border-teal-600/60 dark:hover:border-[#65e6c4]/60 shadow-xs dark:shadow-none transition-colors cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-teal-700 dark:text-[#65e6c4] mb-1">
                          {item.label}
                        </div>
                        <div className="text-sm text-slate-700 dark:text-slate-200 leading-snug">
                          {item.prompt}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Conversation Messages */
                <div className="max-w-3xl mx-auto space-y-5">
                  {activeThread.messages.map((msg) => {
                    if (msg.role === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[88%] sm:max-w-[78%] rounded-2xl rounded-br-sm bg-teal-700 dark:bg-[#1b2f63] border border-teal-700 dark:border-white/10 text-white px-4 py-3 text-[15px] leading-relaxed space-y-2.5">
                            {msg.image && (
                              <div className="rounded-xl overflow-hidden bg-slate-900 dark:bg-[#070d1d] border border-white/15">
                                <img
                                  src={msg.image.previewUrl}
                                  alt={msg.image.name || 'Uploaded study image'}
                                  referrerPolicy="no-referrer"
                                  className="max-h-64 w-full object-contain"
                                />
                              </div>
                            )}
                            {msg.text && (
                              <div className="whitespace-pre-wrap">{msg.text}</div>
                            )}
                          </div>
                        </div>
                      );
                    }

                    const isCurrentlyEmptyTyping =
                      isWaitingFirstToken && msg.text.length === 0;

                    return (
                      <div key={msg.id} className="flex items-start gap-3">
                        <div
                          aria-hidden="true"
                          className="w-8 h-8 rounded-lg bg-teal-600/10 dark:bg-[#132043] border border-teal-600/30 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                        >
                          ES
                        </div>

                        <div className="flex-1 min-w-0 bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 rounded-2xl rounded-tl-sm px-4 py-3.5 sm:px-5 sm:py-4 shadow-xs dark:shadow-none">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-bold text-teal-700 dark:text-[#65e6c4]">
                              EduSpark AI
                            </span>
                            {msg.text.trim().length > 0 && (
                              <div className="flex flex-wrap items-center gap-2">
                                {/* Voice Playback Controls per Message */}
                                {activeAudioMsgId === msg.id &&
                                playbackState !== 'idle' ? (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={playbackState === 'loading'}
                                      onClick={() => handlePauseOrResumeAudio(msg)}
                                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-teal-600/10 border border-teal-600/35 text-teal-700 hover:bg-teal-600/20 dark:bg-[#65e6c4]/15 dark:border-[#65e6c4]/40 dark:text-[#65e6c4] dark:hover:bg-[#65e6c4]/25 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      {playbackState === 'loading' ? (
                                        <>
                                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                          <span>Voice...</span>
                                        </>
                                      ) : playbackState === 'playing' ? (
                                        <>
                                          <Pause className="w-3.5 h-3.5" />
                                          <span>Pause</span>
                                        </>
                                      ) : (
                                        <>
                                          <Play className="w-3.5 h-3.5 fill-current" />
                                          <span>Resume</span>
                                        </>
                                      )}
                                    </button>

                                    <button
                                      type="button"
                                      disabled={playbackState === 'loading'}
                                      onClick={() => handleReplayAudio(msg)}
                                      aria-label="Replay audio"
                                      title="Replay"
                                      className="min-h-[32px] px-2 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <RotateCcw className="w-3.5 h-3.5" />
                                      <span className="hidden sm:inline">Replay</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={stopAudioPlayback}
                                      aria-label="Stop audio"
                                      title="Stop"
                                      className="min-h-[32px] px-2 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:text-red-500 dark:hover:text-red-300 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <Square className="w-3 h-3 fill-current" />
                                      <span className="hidden sm:inline">Stop</span>
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={isStreaming && msg.id === lastMessage?.id}
                                    onClick={() => void playMessageVoice(msg.id, msg.text)}
                                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1d] border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] disabled:opacity-50 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-[#65e6c4] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                                  >
                                    <Volume2 className="w-3.5 h-3.5 text-teal-700 dark:text-[#65e6c4]" />
                                    <span>Listen</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => void handleCopy(msg.id, msg.text)}
                                  className="min-h-[32px] px-2 py-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                                >
                                  {copiedMsgId === msg.id ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-teal-700 dark:text-[#65e6c4]" />
                                      <span className="text-teal-700 dark:text-[#65e6c4]">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </div>

                          {isCurrentlyEmptyTyping ? (
                            <div
                              role="status"
                              aria-label="EduSpark AI is typing"
                              className="flex items-center gap-2 py-1 text-sm text-slate-600 dark:text-slate-300"
                            >
                              <span className="inline-flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-[#65e6c4] animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-[#65e6c4] animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-[#65e6c4] animate-bounce" />
                              </span>
                              <span>Thinking step by step...</span>
                            </div>
                          ) : (
                            <div className="text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed space-y-2.5 break-words">
                              <ReactMarkdown
                                components={{
                                  h1: ({ children }) => (
                                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white pt-1">
                                      {children}
                                    </h4>
                                  ),
                                  h2: ({ children }) => (
                                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white pt-1">
                                      {children}
                                    </h4>
                                  ),
                                  h3: ({ children }) => (
                                    <h5 className="font-display text-sm font-bold text-teal-700 dark:text-[#65e6c4] pt-1">
                                      {children}
                                    </h5>
                                  ),
                                  p: ({ children }) => (
                                    <p className="leading-relaxed">{children}</p>
                                  ),
                                  ul: ({ children }) => (
                                    <ul className="list-disc pl-5 space-y-1">
                                      {children}
                                    </ul>
                                  ),
                                  ol: ({ children }) => (
                                    <ol className="list-decimal pl-5 space-y-1.5">
                                      {children}
                                    </ol>
                                  ),
                                  li: ({ children }) => (
                                    <li className="leading-relaxed">{children}</li>
                                  ),
                                  strong: ({ children }) => (
                                    <strong className="font-semibold text-slate-950 dark:text-white">
                                      {children}
                                    </strong>
                                  ),
                                  code: ({ children }) => (
                                    <code className="font-mono text-[13px] bg-slate-100 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-teal-700 dark:text-[#65e6c4] px-1.5 py-0.5 rounded">
                                      {children}
                                    </code>
                                  ),
                                  pre: ({ children }) => (
                                    <pre className="font-mono text-xs sm:text-sm bg-slate-900 dark:bg-[#070d1d] border border-slate-700 dark:border-white/10 text-slate-100 p-3.5 rounded-xl overflow-x-auto">
                                      {children}
                                    </pre>
                                  ),
                                }}
                              >
                                {msg.text}
                              </ReactMarkdown>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Quick Follow-Up Buttons */}
                  {showFollowUpChips && (
                    <div className="pl-11 flex flex-wrap items-center gap-2">
                      {[
                        'Explain this more simply',
                        'Give me a practice question on this',
                        'తెలుగులో వివరించండి (Explain in Telugu)',
                      ].map((followUp) => (
                        <button
                          key={followUp}
                          type="button"
                          onClick={() => void sendMessage(followUp)}
                          className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0e1730] border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                        >
                          {followUp}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Error Banner */}
              {errorMsg && (
                <div
                  role="alert"
                  className="max-w-3xl mx-auto p-3.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-400/30 text-red-700 dark:text-red-200 text-sm flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-300 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setErrorMsg(null)}
                    aria-label="Dismiss error"
                    className="text-red-500 dark:text-red-300 hover:text-red-800 dark:hover:text-white shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Composer */}
            <div className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1730] p-3 sm:p-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
                aria-label="Upload image file"
              />

              {/* Staged Image Preview & Quick Action Presets */}
              {(pendingImage || isProcessingImage) && (
                <div className="max-w-3xl mx-auto mb-3 p-2.5 rounded-xl bg-slate-100 dark:bg-[#070d1d] border border-slate-200 dark:border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {isProcessingImage ? (
                      <div className="w-14 h-14 rounded-lg bg-slate-300 dark:bg-white/10 animate-pulse shrink-0" />
                    ) : (
                      pendingImage && (
                        <img
                          src={pendingImage.previewUrl}
                          alt={pendingImage.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-lg object-cover border border-slate-300 dark:border-white/20 shrink-0"
                        />
                      )
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {isProcessingImage
                          ? 'Preparing image...'
                          : pendingImage?.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {isProcessingImage
                          ? 'Optimizing for OCR and vision analysis'
                          : 'Tap Send or pick an instant analysis action'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {pendingImage &&
                      IMAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          disabled={isStreaming}
                          onClick={() => void sendMessage(preset.prompt)}
                          className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#132043] border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                        >
                          {preset.label}
                        </button>
                      ))}
                    <button
                      type="button"
                      onClick={() => setPendingImage(null)}
                      aria-label="Remove attached image"
                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-300 hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage(input);
                }}
                className="max-w-3xl mx-auto flex items-end gap-2"
              >
                <button
                  type="button"
                  disabled={isStreaming || isProcessingImage}
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload or take photo"
                  title="Upload image (problems, notes, diagrams, textbook pages)"
                  className="min-w-[44px] min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#070d1d] text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 hover:border-teal-600 dark:hover:border-[#65e6c4] disabled:opacity-50 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ImagePlus className="w-5 h-5 text-teal-700 dark:text-[#65e6c4]" />
                </button>

                <button
                  type="button"
                  disabled={isStreaming || isProcessingImage || voiceInputState === 'transcribing'}
                  onClick={handleMicToggle}
                  aria-label={
                    voiceInputState === 'listening'
                      ? 'Stop voice recording and send'
                      : 'Ask question with EduSpark Voice AI'
                  }
                  title="Ask with voice (EN / తెలుగు / हिन्दी)"
                  className={`min-w-[44px] min-h-[44px] px-3 rounded-xl border inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-50 ${
                    voiceInputState === 'listening'
                      ? 'bg-red-500 border-red-400 text-white hover:bg-red-400'
                      : 'border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#070d1d] text-teal-700 dark:text-[#65e6c4] hover:bg-slate-100 dark:hover:bg-white/10 hover:border-teal-600 dark:hover:border-[#65e6c4]'
                  }`}
                >
                  {voiceInputState === 'transcribing' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : voiceInputState === 'listening' ? (
                    <Square className="w-4 h-4 fill-current" />
                  ) : (
                    <Mic className="w-5 h-5" />
                  )}
                </button>

                <div className="flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#070d1d] focus-within:border-teal-600 dark:focus-within:border-[#65e6c4] transition-colors px-3.5 py-2">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                    placeholder={
                      pendingImage
                        ? 'Optional: ask a specific question about this image...'
                        : 'Type or tap Mic to ask in English, తెలుగు, or हिन्दी...'
                    }
                    aria-label="Ask EduSpark AI"
                    className="w-full bg-transparent text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none focus:outline-none leading-6 max-h-[140px]"
                  />
                </div>

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={handleStopStreaming}
                    aria-label="Stop response"
                    className="min-w-[44px] min-h-[44px] px-4 rounded-xl bg-slate-200 dark:bg-white/15 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-white/25 inline-flex items-center justify-center gap-1.5 text-sm font-semibold transition-colors shrink-0 cursor-pointer"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    <span className="hidden sm:inline">Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={(!input.trim() && !pendingImage) || isProcessingImage}
                    aria-label="Send message"
                    className="min-w-[44px] min-h-[44px] px-4 rounded-xl bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] disabled:bg-slate-200 dark:disabled:bg-white/10 disabled:text-slate-400 dark:disabled:text-slate-500 inline-flex items-center justify-center gap-1.5 text-sm font-bold transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                )}
              </form>
              <p className="max-w-3xl mx-auto mt-2 text-xs text-slate-500 dark:text-slate-400 text-center">
                Voice AI (EN · తెలుగు · हिन्दी) · Image OCR &amp; Vision · Class {platformData.studentProfile.classLevel} ({activeBoardName})
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
