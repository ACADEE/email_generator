'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function EmailContentInput() {
  const { emailContent, setEmailContent } = useAppStore();
  const [charCount, setCharCount] = useState(emailContent.length);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setEmailContent(value);
    setCharCount(value.length);
  };

  const handleClear = () => {
    setEmailContent('');
    setCharCount(0);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <label htmlFor="emailContent" className="block text-sm font-semibold text-gray-900">
          Email reçu
        </label>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            {charCount} / 10000 caractères
          </span>
          {emailContent && (
            <button
              onClick={handleClear}
              className="text-xs text-gray-600 hover:text-gray-900 hover:underline"
            >
              Effacer
            </button>
          )}
        </div>
      </div>

      <textarea
        id="emailContent"
        value={emailContent}
        onChange={handleChange}
        maxLength={10000}
        rows={12}
        placeholder="Collez ici le contenu de l'email auquel vous souhaitez répondre..."
        className="flex-1 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm leading-relaxed"
      />
    </div>
  );
}
