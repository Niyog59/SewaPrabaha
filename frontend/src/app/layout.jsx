/**
 * SewaPrabaha — Root Layout
 *
 * This is the top-level layout that wraps every page.
 * It includes:
 * - Global CSS / Tailwind
 * - HTML metadata
 * - Navbar and Footer (added in M7)
 * - Auth context provider (added in M8)
 * - Notification context provider (added in M17)
 * - Analytics initialization (added in M22)
 */

import './globals.css';

export const metadata = {
  title: 'SewaPrabaha — Nepali Service Marketplace',
  description: 'Connect with trusted Nepali service providers worldwide. Find pundits, fitness trainers, astrologers, tutors and more.',
  keywords: ['Nepali', 'services', 'marketplace', 'pundit', 'fitness', 'astrology', 'tutor', 'diaspora'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navbar will be added here in M7 */}

        <main className="flex-1">
          {children}
        </main>

        {/* Footer will be added here in M7 */}
      </body>
    </html>
  );
}
