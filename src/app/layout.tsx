import { sfProDisplay } from './font';
import type { Metadata } from 'next';
import '@/shared/styles/globals.css';
import QueryProvider from '@/shared/providers/QueryProvider';
import { headers } from 'next/headers';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { fetchStorefrontConfig } from '@/features/tenant/fetchStorefrontConfig';
import { MerchantConfigProvider } from '@/features/tenant/MerchantConfigProvider';
import RegisterServiceWorker from '@/shared/pwa/RegisterServiceWorker';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Storefront - Showroom',
  manifest: '/manifest.webmanifest',
  themeColor: '#0f172a',
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Storefront',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const tenantId = headersList.get('x-tenant');

  if (!tenantId) {
    return <div>Error: Tenant ID not found</div>;
  }

  const config = await fetchStorefrontConfig(tenantId);

  return (
    <html lang="en">
      <body className={`${sfProDisplay.variable} font-(--font-sf-pro) `}>
        <RegisterServiceWorker />
        <QueryProvider>
          <ThemeProvider
            themeId={config.themeId}
            overrides={config.colorOverrides ? { colors: config.colorOverrides } : undefined}
          >
            <MerchantConfigProvider config={config} tenantId={tenantId}>
              {children}
            </MerchantConfigProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
