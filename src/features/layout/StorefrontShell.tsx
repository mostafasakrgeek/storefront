// src/app/(storefront)/layoutParts/StorefrontShell.tsx


import React from "react";
import { GlobalLoaderProvider } from "@/shared/providers/GlobalLoaderContext";
import { Header } from "@/app/(storefront)/layoutParts/Header";
import { Navbar } from "@/app/(storefront)/layoutParts/Navbar";
import { Footer } from "@/app/(storefront)/layoutParts/Footer";

type StorefrontShellProps = {
  children: React.ReactNode;
};

/**
 * StorefrontShell
 * ----------------
 * This is the main “layout wrapper” for the tenant storefront.
 * It:
 *  - Provides the merchant config via context
 *  - Renders a shared Header and Footer
 *  - Places all page content between them
 *  - Does not deal with theming (ThemeProvider is above this)
 */

export function StorefrontShell({
  children,
}: StorefrontShellProps) {
  return (
    <GlobalLoaderProvider>
      <div className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-text-primary)]">
        {/* Header */}
        <Header />
        <Navbar />
        {/* Page content */}
        <main className="flex-1 w-full">
          {children}
        </main>
        {/* Footer */}
        <Footer />
      </div>
    </GlobalLoaderProvider>
  );
}

