'use client';

import { Email } from '@/types';
import { useAppStore } from '@/store/useAppStore';

interface EmailViewerProps {
  email: Email | null;
}

export default function EmailViewer({ email }: EmailViewerProps) {
  const { setEmail } = useAppStore();

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!email) return;
    setEmail({
      ...email,
      subject: e.target.value,
    });
  };

  const handleFromNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!email) return;
    setEmail({
      ...email,
      from: {
        ...email.from,
        name: e.target.value,
      },
    });
  };

  const handleFromEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!email) return;
    setEmail({
      ...email,
      from: {
        ...email.from,
        email: e.target.value,
      },
    });
  };

  const handleBodyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!email) return;
    setEmail({
      ...email,
      bodyText: e.target.value,
    });
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg border border-gray-200">
      {/* Email Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sujet
          </label>
          <input
            type="text"
            value={email?.subject || ''}
            onChange={handleSubjectChange}
            placeholder="Entrez le sujet de l&apos;email..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              De (Nom)
            </label>
            <input
              type="text"
              value={email?.from.name || ''}
              onChange={handleFromNameChange}
              placeholder="Nom de l&apos;expéditeur..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              De (Email)
            </label>
            <input
              type="email"
              value={email?.from.email || ''}
              onChange={handleFromEmailChange}
              placeholder="email@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Email Body */}
      <div className="flex-1 flex flex-col p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Contenu de l&apos;email
        </label>
        <textarea
          value={email?.bodyText || ''}
          onChange={handleBodyChange}
          placeholder="Collez ou tapez le contenu de l&apos;email ici..."
          className="flex-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-sans"
        />
      </div>
    </div>
  );
}
