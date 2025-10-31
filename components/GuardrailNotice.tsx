export default function GuardrailNotice() {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-xs text-gray-600">
      <div className="flex items-start gap-2">
        <svg
          className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div>
          <p className="font-medium text-gray-700 mb-1">
            Informations importantes
          </p>
          <ul className="space-y-1 list-disc list-inside">
            <li>
              Les emails et intentions sont envoyés à OpenAI pour générer les réponses
            </li>
            <li>
              Évitez d&apos;inclure des données personnelles sensibles (mots de passe, numéros de carte bancaire, etc.)
            </li>
            <li>
              Les réponses générées sont des suggestions et doivent être vérifiées avant envoi
            </li>
            <li>
              Votre clé API est utilisée uniquement pour cette session et n&apos;est jamais sauvegardée
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
