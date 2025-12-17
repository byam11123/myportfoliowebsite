"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { storage } from "@/lib/storage";
import { ThemeType } from "@/lib/types";

interface ThemeContextType {
    mode: "light" | "dark";
    toggleMode: () => void;
    theme: ThemeType;
    setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = useState<"light" | "dark">("dark");
    const [theme, setTheme] = useState<ThemeType>("minimal");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedMode = storage.getThemeMode();
        const savedSettings = storage.getSettings();
        setMode(savedMode);
        setTheme(savedSettings.preferences.theme);
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(mode);
        storage.saveThemeMode(mode);
    }, [mode, mounted]);

    const toggleMode = () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
    };

    if (!mounted) {
        return null; // Avoid hydration mismatch
    }

    return (
        <ThemeContext.Provider value={{ mode, toggleMode, theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
