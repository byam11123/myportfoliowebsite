"use client";

import { ThemeProvider } from '@/context/ThemeContext';
import { DataProvider } from '@/context/DataContext';

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <DataProvider>
                {children}
            </DataProvider>
        </ThemeProvider>
    );
}
