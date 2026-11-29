import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import ReactMarkdown from 'react-markdown';
import {
  AlertCircle,
  HeartHandshake,
  PhoneCall,
  RotateCcw,
  Send,
  ShieldAlert,
  Square,
} from 'lucide-react';

interface LifeMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AILifeAssistantSectionProps {
  externalSituation?: { id: number; text: string } | null;
}

const STARTER_CHALLENGES = [
  'I feel nervous before board exams and keep comparing myself to friends.',
  'I got lower marks than expected even though I studied hard. How do I recover?',
  'I struggle to stick to my daily study timetable and get distracted by my phone.',
  'I had a disagreement with a close friend and feel stressed about it.',
];

export function AILifeAssistantSection({
  externalSituation,
}: AILifeAssistantSectionProps) {
  const [messages, setMessages] = useState<LifeMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isWaitingToken, setIsWaitingToken] = useState(false);
  const [showSupportBanner, setShowSupportBanner] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastExternalIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isWaitingToken]);

  const sendSituation = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: LifeMessage = {
      id: `life-u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const modelMsgId = `life-m-${Date.now() + 1}`;
    const placeholder: LifeMessage = {
      id: modelMsgId,
      role: 'model',
      text: '',
    };

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, placeholder]);
    setInput('');
    setErrorMsg(null);
    setIsStreaming(true);
    setIsWaitingToken(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/life-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverErr = 'Unable to reach AI Life Assistant right now.';
        try {
          const data = await response.json();
          if (data?.error) serverErr = data.error;
        } catch {
          // Ignore non-JSON
        }
        throw new Error(serverErr);
      }

      if (!response.body) {
        throw new Error('No response stream received.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const block of events) {
          for (const line of block.split('\n')) {
            if (!line.startsWith('data: ')) continue;
            const rawJson = line.slice(6).trim();
            if (!rawJson) continue;
            try {
              const parsed = JSON.parse(rawJson) as {
                type: 'meta' | 'chunk' | 'done' | 'error';
                showSupportBanner?: boolean;
                text?: string;
                error?: string;
              };

              if (parsed.type === 'meta' && parsed.showSupportBanner) {
                setShowSupportBanner(true);
              } else if (parsed.type === 'chunk' && parsed.text) {
                accumulated += parsed.text;
                setIsWaitingToken(false);
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === modelMsgId ? { ...m, text: accumulated } : m
                  )
                );
              } else if (parsed.type === 'error') {
                throw new Error(parsed.error || 'AI Life Assistant encountered an error.');
              }
            } catch (parseErr) {
              if (
                parseErr instanceof Error &&
                !parseErr.message.includes('JSON')
              ) {
                throw parseErr;
              }
            }
          }
        }
      }

      if (!accumulated.trim()) {
        setMessages((prev) => prev.filter((m) => m.id !== modelMsgId));
        setErrorMsg('No response received. Please try again.');
      }
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      if (!isAbort) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Unable to reach AI Life Assistant.'
        );
      }
      setMessages((prev) =>
        prev.filter((m) => m.id !== modelMsgId || m.text.trim().length > 0)
      );
    } finally {
      setIsStreaming(false);
      setIsWaitingToken(false);
      abortRef.current = null;
    }
  };

  useEffect(() => {
    if (
      externalSituation &&
      externalSituation.id !== lastExternalIdRef.current
    ) {
      lastExternalIdRef.current = externalSituation.id;
      void sendSituation(externalSituation.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSituation]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendSituation(input);
    }
  };

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-5">
      {/* Safety & Responsibility Notice */}
      <div className="p-4 rounded-xl bg-sky-50 dark:bg-[#0e1730] border border-sky-200 dark:border-sky-400/30 flex items-start gap-3 text-xs sm:text-sm text-sky-950 dark:text-slate-200">
        <ShieldAlert className="w-5 h-5 text-sky-600 dark:text-sky-300 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-sky-950 dark:text-white">
            Supportive Guidance Only:{' '}
          </span>
          EduSpark AI Life Assistant offers practical everyday steps and healthy
          habit ideas. It never diagnoses medical or mental health conditions and
          does not replace a parent, trusted adult, school counselor, or qualified
          professional.
        </div>
      </div>

      {/* Escalated Trusted Adult & Professional Support Notice */}
      {showSupportBanner && (
        <div
          role="region"
          aria-label="Trusted adult and professional support guidance"
          className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-400/50 text-amber-950 dark:text-amber-100 space-y-2"
        >
          <div className="flex items-center gap-2 font-display text-base font-bold text-amber-950 dark:text-white">
            <PhoneCall className="w-4 h-4 text-amber-600 dark:text-amber-300" />
            <span>You Do Not Have to Carry Heavy Feelings Alone</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-900 dark:text-amber-100/90">
            What you shared sounds really heavy. Please consider talking right away
            with a parent, guardian, trusted teacher, school counselor, or a qualified
            doctor/mental health professional. In India, free confidential support is
            available 24/7 via <span className="font-mono font-bold">Tele-MANAS: 14416</span> or{' '}
            <span className="font-mono font-bold">1800-891-4416</span> (or your local
            emergency number).
          </p>
        </div>
      )}

      {/* Chat Frame */}
      <div className="rounded-2xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none overflow-hidden flex flex-col h-[560px]">
        <div className="px-4 sm:px-6 py-3.5 bg-slate-100 dark:bg-[#132043] border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <HeartHandshake className="w-5 h-5 text-teal-700 dark:text-[#65e6c4]" />
            <div>
              <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                AI Life Assistant
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Practical steps · Healthy habits · Non-judgmental space
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              abortRef.current?.abort();
              setMessages([]);
              setShowSupportBanner(false);
              setErrorMsg(null);
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#070d1d] text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Conversation
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4 bg-slate-50 dark:bg-[#0a1226]"
        >
          {messages.length === 0 ? (
            <div className="max-w-xl mx-auto py-4 space-y-6">
              <div className="text-center">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                  What everyday challenge is on your mind?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Share exam stress, time pressure, low marks, friendship troubles, or
                  confidence worries to get calm, practical step-by-step ideas.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STARTER_CHALLENGES.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendSituation(prompt)}
                    className="text-left p-4 rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 hover:border-teal-600 dark:hover:border-[#65e6c4] text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-snug transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-teal-600 dark:bg-[#1b2f63] border border-teal-700/20 dark:border-white/10 px-4 py-3 text-sm sm:text-[15px] text-white whitespace-pre-wrap leading-relaxed">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex items-start gap-3">
                  <div
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-[#132043] border border-teal-600/30 dark:border-[#65e6c4]/30 text-teal-700 dark:text-[#65e6c4] inline-flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0 bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 rounded-2xl rounded-tl-sm px-4 py-3.5 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed space-y-2">
                    {isWaitingToken && m.text.length === 0 ? (
                      <div className="text-slate-500 dark:text-slate-300 text-sm">
                        Thinking through practical steps for you...
                      </div>
                    ) : (
                      <ReactMarkdown
                        components={{
                          h1: ({ children }) => (
                            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                              {children}
                            </h4>
                          ),
                          h2: ({ children }) => (
                            <h4 className="font-display text-base font-bold text-teal-700 dark:text-[#65e6c4]">
                              {children}
                            </h4>
                          ),
                          h3: ({ children }) => (
                            <h5 className="font-display text-sm font-bold text-teal-700 dark:text-[#65e6c4]">
                              {children}
                            </h5>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-disc pl-5 space-y-1">{children}</ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-decimal pl-5 space-y-1.5">{children}</ol>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-semibold text-slate-900 dark:text-white">
                              {children}
                            </strong>
                          ),
                        }}
                      >
                        {m.text}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              )
            )
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-400/30 text-red-700 dark:text-red-200 text-sm flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendSituation(input);
          }}
          className="p-3 sm:p-4 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0e1730] flex items-end gap-2"
        >
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe what you’re facing today..."
            aria-label="Describe your challenge to AI Life Assistant"
            className="flex-1 min-h-[44px] max-h-[120px] px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#070d1d] text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none resize-none"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              className="min-h-[44px] px-4 rounded-xl bg-slate-200 dark:bg-white/15 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-white/25 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="min-h-[44px] px-4 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] disabled:bg-slate-200 dark:disabled:bg-white/10 disabled:text-slate-400 dark:disabled:text-slate-500 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              Ask
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
