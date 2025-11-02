'use client';

import { useState } from 'react';
import EmailContentInput from '@/components/EmailContentInput';
import IntentInput from '@/components/IntentInput';
import GenerateButton from '@/components/GenerateButton';
import AiResponsePanel from '@/components/AiResponsePanel';
import ErrorToast from '@/components/ErrorToast';
import GuardrailNotice from '@/components/GuardrailNotice';
import ApiKeyInput from '@/components/ApiKeyInput';

export default function Home() {
  const [showApiKey, setShowApiKey] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Générateur de Réponses Email IA
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Powered by OpenAI GPT-4o
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setShowApiKey(!showApiKey)}
                className="text-xs sm:text-sm px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-1"
              >
                API Key
              </button>
              <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300">
                  Ctrl
                </kbd>
                <span>+</span>
                <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300">
                  Enter
                </kbd>
              </div>
            </div>
          </div>

          {/* Collapsible API Key Input */}
          {showApiKey && (
            <div className="mt-4 animate-fadeIn">
              <ApiKeyInput />
            </div>
          )}
        </div>
      </header>

      {/* Main Content - 50/50 Layout */}
      <main className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

          {/* LEFT COLUMN - INPUT (50%) */}
          <div className="flex flex-col gap-6">
            {/* Section Header */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                1
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                Saisissez votre email et intention
              </h2>
            </div>

            {/* Email Content Input Card */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 flex-1">
              <EmailContentInput />
            </div>

            {/* Intent Input Card */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <IntentInput />
            </div>

            {/* Generate Button */}
            <div className="sticky bottom-4 z-10">
              <GenerateButton />
            </div>

            {/* Guardrail Notice */}
            <GuardrailNotice />
          </div>

          {/* RIGHT COLUMN - OUTPUT (50%) */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
            {/* Section Header */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                2
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                Réponse générée par l&apos;IA
              </h2>
            </div>

            {/* AI Response Panel */}
            <div className="flex-1 min-h-[400px] lg:min-h-0">
              <AiResponsePanel />
            </div>
          </div>
        </div>
      </main>

      {/* Error Toast */}
      <ErrorToast />
    </div>
  );
}
