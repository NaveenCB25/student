import { Sora, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/AuthContext';
import { Toaster } from 'react-hot-toast';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata = {
  title: 'Student AI Hub',
  description: 'A connected AI study workspace for uploads, summaries, flashcards, chat, and placement prep.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${jetbrainsMono.variable}`}>
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#141a27',
                color: '#f4f5f7',
                border: '1px solid rgba(45, 53, 73, 0.85)',
                boxShadow: '0 18px 36px rgba(0,0,0,0.25)',
              },
              success: { iconTheme: { primary: '#00f5a0', secondary: '#0d0f14' } },
              error: { iconTheme: { primary: '#ff6b9d', secondary: '#0d0f14' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
