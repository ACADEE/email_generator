'use client';

import { useAppStore } from '@/store/useAppStore';
import { generateReply } from '@/lib/openai';

export default function GenerateButton() {
  const {
    email,
    emailContent,
    intent,
    openaiApiKey,
    status,
    setAiResponse,
    appendAiResponse,
    setStatus,
    setError,
    setStats,
    reset,
  } = useAppStore();

  // Use emailContent if available, otherwise fall back to email object
  const hasEmail = emailContent.trim() || email;
  const isDisabled = !hasEmail || !intent.trim() || !openaiApiKey || status === 'generating';

  const handleGenerate = async () => {
    if (isDisabled) return;

    try {
      reset();
      setStatus('generating');

      // Prefer emailContent over email object
      const emailData = emailContent.trim() ? emailContent : email!;

      await generateReply(
        emailData,
        intent,
        openaiApiKey,
        (chunk) => {
          appendAiResponse(chunk);
        },
        (stats) => {
          setStats(stats);
        }
      );

      setStatus('idle');
      setError(null);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Erreur lors de la génération'
      );
      setStatus('idle');
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleGenerate();
    }
  };

  // Add keyboard shortcut
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyPress);
  }

  return (
    <button
      onClick={handleGenerate}
      disabled={isDisabled}
      className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all ${
        isDisabled
          ? 'bg-gray-300 cursor-not-allowed'
          : 'bg-primary hover:bg-primary-hover shadow-lg hover:shadow-xl'
      }`}
      title="Ctrl+Enter"
    >
      {status === 'generating' ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Génération en cours...
        </span>
      ) : (
        'Générer réponse IA'
      )}
    </button>
  );
}
