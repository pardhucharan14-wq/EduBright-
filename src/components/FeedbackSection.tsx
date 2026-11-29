import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Star } from 'lucide-react';

interface FeedbackRecord {
  id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
}

export function FeedbackSection() {
  const [name, setName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<FeedbackRecord | null>(null);
  const [recentFeedback, setRecentFeedback] = useState<FeedbackRecord[]>([]);

  useEffect(() => {
    let active = true;
    fetch('/api/feedback')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.feedback)) {
          setRecentFeedback(data.feedback.slice(0, 4));
        }
      })
      .catch(() => {
        // Silent fallback if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 3) {
      setError('Please enter your feedback message before submitting.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          rating,
          message: trimmedMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Could not save your feedback.');
      }

      const saved: FeedbackRecord = data.entry;
      setSubmittedEntry(saved);
      setRecentFeedback((prev) => [saved, ...prev].slice(0, 4));
      setName('');
      setRating(5);
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to save feedback right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayStar = hoveredStar ?? rating;

  return (
    <section
      id="feedback"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-[#070d1d] border-t border-slate-200 dark:border-white/10 scroll-mt-16 transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Context & Recent Student Feedback */}
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-teal-700 dark:text-[#65e6c4] mb-2">
            Student Feedback
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance mb-4">
            Share Your Feedback
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
            Tell us how EduSpark AI and our Classes 1–10 lessons, Money Matters, Life
            Skills, and Future Tech modules help your learning journey. Your feedback is
            saved to help improve the platform.
          </p>

          {recentFeedback.length > 0 && (
            <div className="space-y-3 border-t border-slate-200 dark:border-white/10 pt-6">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Recent Student Notes
              </div>
              {recentFeedback.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-white dark:bg-[#0e1730] border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </span>
                    <span
                      aria-label={`Rated ${item.rating} out of 5 stars`}
                      className="inline-flex items-center gap-0.5 text-amber-500 dark:text-amber-400 text-xs font-mono tabular-nums"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < item.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Feedback Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0e1730] rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none p-6 sm:p-8">
          {submittedEntry ? (
            <div role="status" className="py-4">
              <div className="inline-flex items-center gap-2.5 text-teal-700 dark:text-[#65e6c4] font-semibold text-base sm:text-lg mb-3">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                Thank you! Your feedback has been saved.
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                We recorded your {submittedEntry.rating}-star feedback from{' '}
                <span className="text-slate-900 dark:text-white font-semibold">
                  {submittedEntry.name}
                </span>
                .
              </p>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#070d1d] border border-slate-200 dark:border-white/10 text-sm text-slate-800 dark:text-slate-200 mb-6">
                {submittedEntry.message}
              </div>
              <button
                type="button"
                onClick={() => setSubmittedEntry(null)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] text-sm font-bold transition-colors cursor-pointer"
              >
                Submit Another Review
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-400/30 text-red-700 dark:text-red-200 text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-300 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="feedbackStudentName"
                  className="block text-sm font-semibold text-slate-900 dark:text-white mb-1.5"
                >
                  Student Name{' '}
                  <span className="text-slate-500 dark:text-slate-400 font-normal">
                    (Optional)
                  </span>
                </label>
                <input
                  id="feedbackStudentName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name or leave blank"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#070d1d] text-slate-900 dark:text-white text-base sm:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Rating
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    role="radiogroup"
                    aria-label="Rate EduSpark from 1 to 5 stars"
                    className="inline-flex items-center gap-1"
                  >
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const active = starValue <= displayStar;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          role="radio"
                          aria-checked={rating === starValue}
                          aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoveredStar(starValue)}
                          onMouseLeave={() => setHoveredStar(null)}
                          className="w-11 h-11 rounded-xl inline-flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              active
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-sm font-mono tabular-nums text-teal-700 dark:text-[#65e6c4] font-semibold">
                    {rating} / 5 Stars
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="feedbackMessageInput"
                  className="block text-sm font-semibold text-slate-900 dark:text-white mb-1.5"
                >
                  Feedback Message
                </label>
                <textarea
                  id="feedbackMessageInput"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you liked or what subjects/topics we should expand next..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#070d1d] text-slate-900 dark:text-white text-base sm:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-teal-600 dark:focus:border-[#65e6c4] focus:outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#070d1d] hover:bg-teal-700 dark:hover:bg-[#8ff0d6] disabled:opacity-60 text-sm font-bold transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Saving Feedback...' : 'Submit Feedback'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
