import { Email } from '@/types';

interface EmailViewerProps {
  email: Email;
}

export default function EmailViewer({ email }: EmailViewerProps) {
  return (
    <div className="h-full flex flex-col bg-white rounded-lg border border-gray-200">
      {/* Email Header */}
      <div className="border-b border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          {email.subject}
        </h2>
        <div className="space-y-2 text-sm">
          <div className="flex">
            <span className="font-medium text-gray-500 w-20">De:</span>
            <span className="text-gray-900">
              {email.from.name} &lt;{email.from.email}&gt;
            </span>
          </div>
          <div className="flex">
            <span className="font-medium text-gray-500 w-20">Reçu le:</span>
            <span className="text-gray-900">
              {new Date(email.receivedAt).toLocaleString('fr-FR', {
                dateStyle: 'long',
                timeStyle: 'short',
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Email Body */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="prose max-w-none">
          {email.bodyHtml ? (
            <div dangerouslySetInnerHTML={{ __html: email.bodyHtml }} />
          ) : (
            <pre className="whitespace-pre-wrap font-sans text-gray-900">
              {email.bodyText}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
