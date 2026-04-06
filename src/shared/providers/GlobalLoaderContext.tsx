'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Loader from '@/shared/ui/Loader';

type GlobalLoaderContextType = {
    isLoading: boolean;
    startLoading: () => void;
    stopLoading: () => void;
};

const GlobalLoaderContext = createContext<GlobalLoaderContextType | undefined>(undefined);

export function GlobalLoaderProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Auto-stop loading when route changes
    useEffect(() => {
        setIsLoading(false);
    }, [pathname, searchParams]);

    const startLoading = () => setIsLoading(true);
    const stopLoading = () => setIsLoading(false);

    return (
        <GlobalLoaderContext.Provider value={{ isLoading, startLoading, stopLoading }}>
            {children}
            {isLoading && <Loader />}
        </GlobalLoaderContext.Provider>
    );
}

export function useGlobalLoader() {
    const context = useContext(GlobalLoaderContext);
    
    // if used outside provider (in server components)
    if (context === undefined) {
        return {
            isLoading: false,
            startLoading: () => {},
            stopLoading: () => {},
        };
    }
    
    return context;
}
