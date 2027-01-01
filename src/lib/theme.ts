import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
}

const isDark = () => document.documentElement.classList.contains("dark");

export const useDarkTheme = () => useSyncExternalStore(subscribe, isDark, () => false);

export function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
        localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
        // Keep the current page usable when storage is disabled.
    }
}
