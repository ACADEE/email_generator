'use client';

import { useEffect } from 'react';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Fix hydration issues caused by browser extensions
    // Remove attributes added by extensions like password managers
    const body = document.body;
    const attributes = ['cz-shortcut-listen', 'data-new-gr-c-s-check-loaded', 'data-gr-ext-installed'];

    attributes.forEach(attr => {
      if (body.hasAttribute(attr)) {
        body.removeAttribute(attr);
      }
    });
  }, []);

  return (
    <html lang="fr">
      <body className="font-sans antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
