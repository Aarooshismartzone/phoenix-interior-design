"use client";

import { useEffect } from "react";

function applyTheme(dark: boolean) {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
}

export default function ThemeToggle() {
    // While the visitor hasn't picked a theme manually, follow OS changes live.
    useEffect(() => {
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const sync = (e: MediaQueryListEvent) => {
            try {
                if (localStorage.getItem("theme")) return;
            } catch { }
            applyTheme(e.matches);
        };
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);

    function toggle() {
        const next = !document.documentElement.classList.contains("dark");
        applyTheme(next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch { }
    }

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            title="Toggle light / dark"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-gold hover:text-gold"
        >
            {/* Moon: shown in light mode */}
            <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] dark:hidden"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
            {/* Sun: shown in dark mode */}
            <svg
                viewBox="0 0 24 24"
                className="hidden h-[18px] w-[18px] dark:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
        </button>
    );
}