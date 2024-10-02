import '@/styles/globals.css';

import { Inter } from 'next/font/google';

import type { Locale } from '@/libs/next-intl';
import { ClientProvider, ServerProvider } from '@/providers/';
import { getServerSession } from 'next-auth';

export const metadata = {
  title: 'Data Report App',
  description: 'Implemented by Korawit Ch. as a application assessment',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], // Specify the weights you need
  style: ['normal', 'italic'], // Specify styles (optional)
  display: 'swap', // Optional: use swap display mode for faster font rendering
  variable: '--font-inter',
});

type InnerRootLayoutProps = {
  children: React.ReactNode;
  params: { locale: Locale };
};

const InnerRootLayout = async ({
  children,
  params: { locale },
}: InnerRootLayoutProps) => {
  const session = await getServerSession();

  return (
    <html className={`${inter.className} ${inter.variable}`} lang={locale}>
      <body>
        <ServerProvider locale={locale}>
          <ClientProvider session={session}>
            {children}
          </ClientProvider>
        </ServerProvider>
      </body>
    </html>
  );
};

export default InnerRootLayout;
