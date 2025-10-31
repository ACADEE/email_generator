'use client';

import { useAppStore } from '@/store/useAppStore';

export default function EmailInput() {
  const { emailText, setEmailText } = useAppStore();

  return (
    <div className="h-full flex flex-col bg-white rounded-lg border border-gray-200">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Email reçu
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Collez le contenu de l&apos;email que vous avez reçu
        </p>
      </div>

      {/* Textarea */}
      <div className="flex-1 p-4">
        <textarea
          value={emailText}
          onChange={(e) => setEmailText(e.target.value)}
          placeholder="Collez ici le contenu de l'email reçu..."
          className="w-full h-full resize-none border-none focus:outline-none focus:ring-0 text-gray-900 placeholder-gray-400 font-sans"
        />
      </div>

      {/* Character count */}
      <div className="border-t border-gray-200 px-4 py-2">
        <p className="text-xs text-gray-500 text-right">
          {emailText.length} caractères
        </p>
      </div>
    </div>
  );
}
