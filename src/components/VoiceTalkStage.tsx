import {
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AI_VOICE_OPTIONS,
  formatAudioTime,
  getLanguageDisplayLabel,
  type AiVoiceName,
  type VoiceLanguage,
} from '../utils/voiceUtils';

export type VoiceInputState = 'idle' | 'listening' | 'transcribing';
export type VoicePlaybackState = 'idle' | 'loading' | 'playing' | 'paused';

interface VoiceTalkStageProps {
  voiceInputState: VoiceInputState;
  isAiThinking: boolean;
  playbackState: VoicePlaybackState;
  voiceRepliesEnabled: boolean;
  onToggleVoiceReplies: () => void;
  selectedVoice: AiVoiceName;
  onSelectVoice: (voice: AiVoiceName) => void;
  language: VoiceLanguage;
  liveTranscript: string;
  usingRecorderFallback: boolean;
  micLevel: number; // 0..1
  audioCurrentTime: number;
  audioDuration: number;
  hasActiveAudioMessage: boolean;
  onMicAction: () => void;
  onCancelListening: () => void;
  onPauseOrResume: () => void;
  onReplay: () => void;
  onStopAudio: () => void;
  onCloseStage: () => void;
}

export function VoiceTalkStage({
  voiceInputState,
  isAiThinking,
  playbackState,
  voiceRepliesEnabled,
  onToggleVoiceReplies,
  selectedVoice,
  onSelectVoice,
  language,
  liveTranscript,
  usingRecorderFallback,
  micLevel,
  audioCurrentTime,
  audioDuration,
  hasActiveAudioMessage,
  onMicAction,
  onCancelListening,
  onPauseOrResume,
  onReplay,
  onStopAudio,
  onCloseStage,
}: VoiceTalkStageProps) {
  const isListening = voiceInputState === 'listening';
  const isTranscribing = voiceInputState === 'transcribing';
  const isSpeaking = playbackState === 'playing';
  const isPaused = playbackState === 'paused';
  const isSynthesizing = playbackState === 'loading';

  let statusTitle = 'EduSpark AI · Voice Conversation';
  let statusSubtitle = `Tap the microphone to speak naturally in ${getLanguageDisplayLabel(language)}`;

  if (isListening) {
    statusTitle = usingRecorderFallback ? 'Recording your question...' : 'Listening...';
    statusSubtitle = usingRecorderFallback
      ? 'Speak clearly, then tap the microphone again to send'
      : 'Speak naturally in English, తెలుగు, or हिन्दी';
  } else if (isTranscribing) {
    statusTitle = 'Converting speech to text...';
    statusSubtitle = 'Transcribing your voice accurately';
  } else if (isAiThinking) {
    statusTitle = 'Thinking...';
    statusSubtitle = 'Preparing a clear step-by-step explanation';
  } else if (isSynthesizing) {
    statusTitle = 'Generating natural AI voice...';
    statusSubtitle = 'Answer text appears below while voice loads';
  } else if (isSpeaking) {
    statusTitle = 'Speaking answer aloud';
    statusSubtitle = 'Read along below or tap Pause anytime';
  } else if (isPaused) {
    statusTitle = 'Voice paused';
    statusSubtitle = 'Tap Resume, Replay, or ask a follow-up question';
  }

  const orbScale = isListening
    ? 1 + Math.min(0.24, micLevel * 0.28)
    : isSpeaking
      ? 1.06
      : 1;

  const progressPct =
    audioDuration > 0 ? Math.min(100, (audioCurrentTime / audioDuration) * 100) : 0;

  return (
    <div className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#070d1d] px-4 sm:px-6 py-4 space-y-4 transition-colors">
      {/* Top Bar: Mode Title, Voice Selector, Auto-Speak Toggle, Collapse */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-teal-700 dark:text-[#65e6c4]">
            Voice Mode
          </span>
          <span aria-hidden="true">·</span>
          <span>{getLanguageDisplayLabel(language)}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Natural AI Voice Selector */}
          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
            <span className="hidden sm:inline">Voice:</span>
            <select
              aria-label="Select AI voice"
              value={selectedVoice}
              onChange={(e) => onSelectVoice(e.target.value as AiVoiceName)}
              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#0e1730] border border-slate-300 dark:border-white/15 text-xs font-semibold text-slate-900 dark:text-white focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none cursor-pointer"
            >
              {AI_VOICE_OPTIONS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>

          {/* Auto-Speak Toggle */}
          <button
            type="button"
            onClick={onToggleVoiceReplies}
            aria-pressed={voiceRepliesEnabled}
            className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              voiceRepliesEnabled
                ? 'bg-teal-600/10 border-teal-600/40 text-teal-700 dark:bg-[#65e6c4]/15 dark:border-[#65e6c4]/50 dark:text-[#65e6c4]'
                : 'bg-white dark:bg-[#0e1730] border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {voiceRepliesEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Voice On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Voice Off</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onCloseStage}
            aria-label="Minimize voice panel"
            title="Minimize voice panel"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0e1730] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Voice Orb + Status + Playback Deck */}
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        {/* Animated Microphone / Voice Orb */}
        <div className="relative flex items-center justify-center shrink-0">
          {(isListening || isSpeaking) && (
            <span
              aria-hidden="true"
              className="absolute w-20 h-20 rounded-full bg-teal-500/20 dark:bg-[#65e6c4]/20 animate-ping motion-reduce:animate-none"
            />
          )}
          <button
            type="button"
            onClick={onMicAction}
            disabled={isTranscribing || isAiThinking}
            aria-label={isListening ? 'Stop listening and send' : 'Start voice question'}
            style={{ transform: `scale(${orbScale.toFixed(3)})` }}
            className={`relative z-10 w-16 h-16 rounded-full inline-flex items-center justify-center transition-transform duration-150 shadow-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
              isListening
                ? 'bg-red-500 text-white hover:bg-red-400'
                : isSpeaking
                  ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d]'
                  : 'bg-white dark:bg-[#132043] border-2 border-teal-600 dark:border-[#65e6c4] text-teal-700 dark:text-[#65e6c4] hover:bg-teal-600 hover:text-white dark:hover:bg-[#65e6c4] dark:hover:text-[#070d1d]'
            }`}
          >
            {isListening ? (
              <Square className="w-6 h-6 fill-current" />
            ) : (
              <Mic className="w-7 h-7" />
            )}
          </button>
        </div>

        {/* Status, Live Transcript & Playback Controls */}
        <div className="flex-1 min-w-0 w-full text-center sm:text-left space-y-2.5">
          <div>
            <div className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {statusTitle}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {statusSubtitle}
            </p>
          </div>

          {/* Live Acoustic Wave Bars during Listening or Speaking */}
          {(isListening || isSpeaking) && (
            <div
              aria-hidden="true"
              className="flex items-center justify-center sm:justify-start gap-1.5 h-5"
            >
              {[0.5, 0.9, 0.7, 1, 0.65, 0.85, 0.45].map((weight, idx) => {
                const factor = isListening
                  ? Math.max(0.3, Math.min(1, micLevel * weight * 1.4 + 0.25))
                  : weight;
                return (
                  <span
                    key={idx}
                    style={{ transform: `scaleY(${factor.toFixed(2)})` }}
                    className={`w-1 h-4 rounded-full bg-teal-600 dark:bg-[#65e6c4] transition-transform duration-150 ${
                      isSpeaking ? 'animate-pulse motion-reduce:animate-none' : ''
                    }`}
                  />
                );
              })}
            </div>
          )}

          {/* Live Speech-to-Text Preview */}
          {liveTranscript && (
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#0e1730] border border-teal-600/30 dark:border-[#65e6c4]/30 text-xs sm:text-sm text-slate-900 dark:text-white text-left">
              <span className="text-teal-700 dark:text-[#65e6c4] font-semibold mr-1.5">
                You said:
              </span>
              <span>{liveTranscript}</span>
            </div>
          )}

          {/* Cancel Listening Button when active */}
          {isListening && (
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <button
                type="button"
                onClick={onMicAction}
                className="min-h-[40px] px-4 py-1.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>{usingRecorderFallback ? 'Done & Send' : 'Finish Speaking'}</span>
              </button>
              <button
                type="button"
                onClick={onCancelListening}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0e1730] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <MicOff className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            </div>
          )}

          {/* Full Voice Playback Controls (Play / Pause / Resume / Replay / Stop) */}
          {hasActiveAudioMessage && !isListening && (
            <div className="space-y-2 pt-1">
              {audioDuration > 0 && (
                <div className="flex items-center gap-2.5">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-[#65e6c4] transition-all duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                    {formatAudioTime(audioCurrentTime)} / {formatAudioTime(audioDuration)}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  disabled={isSynthesizing}
                  onClick={onPauseOrResume}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 dark:bg-[#65e6c4] dark:text-[#070d1d] dark:hover:bg-[#8ff0d6] disabled:opacity-60 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : isPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isSynthesizing ? 'Loading Voice...' : 'Play'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSynthesizing}
                  onClick={onReplay}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#0e1730] border border-slate-300 dark:border-white/15 hover:border-teal-600 dark:hover:border-[#65e6c4] disabled:opacity-60 text-xs font-semibold text-slate-800 dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-teal-700 dark:text-[#65e6c4]" />
                  <span>Replay</span>
                </button>

                <button
                  type="button"
                  disabled={playbackState === 'idle'}
                  onClick={onStopAudio}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#0e1730] border border-slate-300 dark:border-white/15 hover:border-red-400/60 disabled:opacity-50 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
