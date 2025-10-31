'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import EmailViewer from '@/components/EmailViewer';
import IntentInput from '@/components/IntentInput';
import GenerateButton from '@/components/GenerateButton';
import AiResponsePanel from '@/components/AiResponsePanel';
import ErrorToast from '@/components/ErrorToast';
import GuardrailNotice from '@/components/GuardrailNotice';
import ApiKeyInput from '@/components/ApiKeyInput';

// Exemple d'email pour la démo
const SAMPLE_EMAIL = {
  id: '1',
  subject: 'Demande de renseignements sur votre offre de services',
  from: {
    name: 'Marie Dubois',
    email: 'marie.dubois@example.com',
  },
  receivedAt: new Date().toISOString(),
  bodyText: `Bonjour,

Je me permets de vous contacter suite à ma visite de votre site web. Je suis très intéressée par vos services de consulting en transformation digitale.

Pourriez-vous m'envoyer plus d'informations sur :
- Les différentes formules proposées
- Les tarifs applicables
- Les délais de mise en œuvre

Je souhaiterais également savoir s'il serait possible d'organiser une réunion de présentation au cours des deux prochaines semaines.

Je reste à votre disposition pour tout complément d'information.

Cordialement,
Marie Dubois
Directrice des Opérations
TechCorp Industries`,
};

export default function Home() {
  const { email, setEmail } = useAppStore();

  useEffect(() => {
    // Charger l'email d'exemple au démarrage
    if (!email) {
      setEmail(SAMPLE_EMAIL);
    }
  }, [email, setEmail]);

  if (!email) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Générateur de réponses email IA
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Powered by OpenAI GPT-4o & Whisper
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300">
                Ctrl
              </kbd>
              <span>+</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300">
                Enter
              </kbd>
              <span>pour générer</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* API Key Input - Full Width */}
        <div className="mb-6">
          <ApiKeyInput />
        </div>

        {/* 50/50 Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-220px)]">
          {/* Left Column - 50% - Email entrée + réponse */}
          <div className="flex flex-col gap-6">
            {/* Email Viewer */}
            <div className="flex-1 overflow-hidden">
              <EmailViewer email={email} />
            </div>

            {/* Intent Input */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <IntentInput />
            </div>

            {/* Generate Button */}
            <div>
              <GenerateButton />
            </div>

            {/* Guardrail Notice */}
            <GuardrailNotice />
          </div>

          {/* Right Column - 50% - Réponse IA */}
          <div className="flex flex-col">
            <AiResponsePanel />
          </div>
        </div>
      </main>

      {/* Error Toast */}
      <ErrorToast />
    </div>
  );
}
