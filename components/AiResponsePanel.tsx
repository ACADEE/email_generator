'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import RichTextEditor from './RichTextEditor';

export default function AiResponsePanel() {
  const { aiResponse, setAiResponse, status, stats } = useAppStore();
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);

  const isGenerating = status === 'generating';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(aiResponse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportTxt = () => {
    const blob = new Blob([aiResponse], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reponse-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleEditorChange = (content: string) => {
    setAiResponse(content);
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg border border-gray-200">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Réponse et actions
          </h2>
          {stats && (
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span title="Tokens du prompt">
                ↑ {stats.promptTokens}
              </span>
              <span title="Tokens de la réponse">
                ↓ {stats.completionTokens}
              </span>
              <span title="Latence">
                ⏱ {(stats.latencyMs / 1000).toFixed(2)}s
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Response Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {!aiResponse && !isGenerating && (
          <div className="h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <svg
                className="mx-auto h-12 w-12 mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p>Cliquez sur &quot;Générer réponse IA&quot; pour commencer</p>
            </div>
          </div>
        )}

        {isGenerating && (
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-gray-900 text-sm leading-relaxed">
              {aiResponse}
              <span className="inline-block w-2 h-4 ml-1 bg-primary animate-pulse" />
            </pre>
          </div>
        )}

        {aiResponse && !isGenerating && (
          <div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Éditeur WYSIWYG - Vous pouvez modifier et formater le texte
              </label>
              <RichTextEditor
                content={aiResponse}
                onChange={handleEditorChange}
                placeholder="Le texte généré par l'IA apparaîtra ici et vous pourrez le modifier..."
              />
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      {aiResponse && !isGenerating && (
        <div className="border-t border-gray-200 p-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
            >
              {copied ? '✓ Copié' : 'Copier'}
            </button>
            <button
              onClick={handleExportTxt}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
            >
              Exporter .txt
            </button>
            <button
              onClick={() => setShowSource(!showSource)}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
            >
              {showSource ? 'Masquer' : 'Voir'} source
            </button>
          </div>

          {showSource && stats && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-xs">
              <div className="font-semibold mb-2 text-gray-700">Statistiques de génération</div>
              <div className="space-y-1 text-gray-600">
                <div>Tokens prompt: {stats.promptTokens}</div>
                <div>Tokens réponse: {stats.completionTokens}</div>
                <div>Total: {stats.promptTokens + stats.completionTokens}</div>
                <div>Latence: {(stats.latencyMs / 1000).toFixed(2)}s</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
