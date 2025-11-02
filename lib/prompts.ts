import { Email } from '@/types';

export const SYSTEM_PROMPT = `Tu es un assistant de rédaction d'emails professionnels en français. Style: clair, concis, poli, factuel. Pas d'emojis. Adapte le niveau de formalité au ton de l'email reçu. Respecte les contraintes de l'"Intention de réponse". Propose un objet si demandé. Termine par une formule d'usage et une signature générique si aucune n'est fournie.

Structure de ta réponse :
Objet: [objet de la réponse]

[Corps de l'email avec salutation, réponse et formule de politesse]

Longueur cible : 120–180 mots, phrases courtes, verbes d'action. Jamais de promesses non tenables.`;

export const buildUserContent = (email: Email, intent: string): string => {
  const emailBody = email.bodyText || htmlToText(email.bodyHtml || '');

  return `[EMAIL_RECU]
Objet: ${email.subject}
De: ${email.from.name} <${email.from.email}>
Reçu le: ${new Date(email.receivedAt).toLocaleString('fr-FR')}
Corps:
${emailBody}

[INTENTION_DE_REPONSE]
${intent}`;
};

// New simplified version using just email content
export const buildUserContentSimple = (emailContent: string, intent: string): string => {
  return `[EMAIL_RECU]
${emailContent}

[INTENTION_DE_REPONSE]
${intent}`;
};

// Simple HTML to text conversion
function htmlToText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .trim();
}
