"use client";

import React, { createContext, useContext } from "react";
import type { MerchantThemeConfig } from "@/shared/config/merchantConfig";

type MerchantConfigContextValue = {
    tenantId: string;
    config: MerchantThemeConfig;
};

export const MerchantConfigContext = createContext<MerchantConfigContextValue | null>(null);

export function MerchantConfigProvider({
    tenantId,
    config,
    children,
}: {
    tenantId: string;
    config: MerchantThemeConfig;
    children: React.ReactNode;
}) {
    return (
        <MerchantConfigContext.Provider value={{ tenantId, config }}>
            {children}
        </MerchantConfigContext.Provider>
    );
}

export function useMerchantConfig() {
    const ctx = useContext(MerchantConfigContext);
    if (!ctx) {
        throw new Error("useMerchantConfig must be used inside MerchantConfigProvider");
    }
    return ctx;
}

