# Générateur de réponses email IA

Application web React/Next.js permettant de générer automatiquement des réponses professionnelles à des emails grâce à OpenAI GPT-4o et Whisper.

## Fonctionnalités

- **Affichage d'email** : Visualisation claire de l'email reçu (objet, expéditeur, date, corps)
- **Intention de réponse** : Zone de texte pour décrire votre intention de réponse
- **Speech-to-Text** : Dictée vocale via Whisper pour saisir rapidement votre intention
- **Génération IA** : Création automatique d'une réponse professionnelle et structurée
- **Streaming en temps réel** : Affichage progressif de la réponse générée
- **Actions rapides** : Copier, exporter en .txt
- **Statistiques** : Affichage des tokens utilisés et de la latence
- **Sécurisé** : La clé API OpenAI reste côté client et n'est jamais sauvegardée

## Technologies

- **Next.js 15** avec App Router
- **TypeScript** pour la sécurité des types
- **Tailwind CSS** pour le styling
- **Zustand** pour la gestion d'état
- **OpenAI API** (GPT-4o + Whisper)

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

## Configuration

L'application nécessite une **clé API OpenAI**. Vous devez la saisir directement dans l'interface utilisateur dans le champ prévu à cet effet.

La clé API est utilisée uniquement pour :
- Générer des réponses via GPT-4o
- Transcrire l'audio via Whisper

Elle n'est jamais sauvegardée ou stockée.

## Architecture

```
email_generator/
├── app/
│   ├── api/
│   │   ├── generate/route.ts    # Endpoint pour génération GPT-4o
│   │   └── transcribe/route.ts  # Endpoint pour Whisper
│   ├── page.tsx                 # Page principale
│   ├── layout.tsx               # Layout racine
│   └── globals.css              # Styles globaux
├── components/
│   ├── EmailViewer.tsx          # Affichage de l'email
│   ├── IntentInput.tsx          # Zone d'intention
│   ├── SpeechToTextButton.tsx   # Bouton de dictée vocale
│   ├── GenerateButton.tsx       # Bouton de génération
│   ├── AiResponsePanel.tsx      # Panneau de réponse IA
│   ├── ApiKeyInput.tsx          # Champ pour la clé API
│   ├── ErrorToast.tsx           # Notifications d'erreur
│   └── GuardrailNotice.tsx      # Notice RGPD
├── lib/
│   ├── openai.ts                # Client OpenAI
│   └── prompts.ts               # Templates de prompts
├── store/
│   └── useAppStore.ts           # Store Zustand
└── types/
    └── index.ts                 # Types TypeScript
```

## Utilisation

1. **Saisir votre clé API OpenAI** dans le champ en haut de page
2. L'email exemple s'affiche automatiquement à gauche
3. **Saisir votre intention** dans la zone de texte ou utiliser le bouton "Speech to text" pour dicter
4. Cliquer sur **"Générer réponse IA"** (ou Ctrl+Enter)
5. La réponse apparaît progressivement dans le panneau de droite
6. Utiliser les boutons **Copier** ou **Exporter .txt** pour récupérer la réponse

## Raccourcis clavier

- `Ctrl + Enter` : Générer la réponse

## Sécurité et conformité

- La clé API n'est jamais stockée sur le serveur
- Les données sont envoyées à OpenAI via des endpoints sécurisés
- Avertissement RGPD affiché à l'utilisateur
- Recommandation de ne pas inclure de données sensibles

## Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm start

# Linting
npm run lint

# Type checking
npm run type-check
```

## Limitations

- Longueur maximale de l'intention : 2000 caractères
- Limite de tokens par réponse : 600
- Modèle utilisé : GPT-4o (température 0.3)
- Langue de transcription : Français

## Améliorations futures

- Choix du ton de la réponse (formel, neutre, chaleureux)
- Bibliothèque d'intentions prédéfinies
- Support multi-langues
- Intégration avec des clients email
- Export au format .eml
- Historique des réponses générées
