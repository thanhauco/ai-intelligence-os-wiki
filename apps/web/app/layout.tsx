import '../styles/globals.css';
import React from 'react';

export const metadata = {
  title: 'AI News Wiki & Living Knowledge OS',
  description: 'Karpathy-style LLM wiki and interactive exploration system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
