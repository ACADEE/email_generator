'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import SpeechToTextButton from './SpeechToTextButton';

export default function IntentInput() {
  const { intent, setIntent } = useAppStore();
  const [charCount, setCharCount] = useState(intent.length);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setIntent(value);
    setCharCount(value.length);
  };

  const handleClear = () => {
    setIntent('');
    setCharCount(0);
  };

  const handleTranscript = (transcript: string) => {
    const newValue = intent ? `${intent} ${transcript}` : transcript;
    setIntent(newValue);
    setCharCount(newValue.length);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="intent" className="block text-sm font-medium text-gray-700">
          Intention de réponse
        </label>
        <span className="text-xs text-gray-500">
          {charCount} / 2000 caractères
        </span>
      </div>

      <textarea
        id="intent"
        value={intent}
        onChange={handleChange}
        maxLength={2000}
        rows={5}
        placeholder="Décrivez votre intention de réponse ou utilisez le bouton microphone pour dicter..."
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
      />

      <div className="flex gap-2">
        <SpeechToTextButton onTranscript={handleTranscript} />
        {intent && (
          <button
            onClick={handleClear}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Effacer
          </button>
        )}
      </div>
    </div>
  );
}
