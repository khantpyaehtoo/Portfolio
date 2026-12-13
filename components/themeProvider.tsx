"use client";

import * as React from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
    theme: Theme;
    resolvedTheme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "theme";
const listeners = new Set<() => void>();

function applyTheme(theme: Theme) {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;
}

function getThemeSnapshot(): Theme {
    // The layout's inline script applies the stored theme before hydration,
    // so the document class is the source of truth on the client.
    return document.documentElement.classList.contains("light")
        ? "light"
        : "dark";
}

function getServerSnapshot(): Theme {
    return "dark";
}

function subscribe(onStoreChange: () => void) {
    listeners.add(onStoreChange);
    return () => listeners.delete(onStoreChange);
}

function setTheme(nextTheme: Theme) {
    applyTheme(nextTheme);
    try {
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
        // Theme still applies for this session even if it cannot persist.
    }
    listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const theme = React.useSyncExternalStore(
        subscribe,
        getThemeSnapshot,
        getServerSnapshot,
    );

    const value = React.useMemo(
        () => ({
            theme,
            resolvedTheme: theme,
            setTheme,
        }),
        [theme],
    );

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = React.useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
