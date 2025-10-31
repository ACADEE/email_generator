import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Générateur de réponses email IA',
  description: 'Générez des réponses professionnelles à vos emails avec l\'IA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
