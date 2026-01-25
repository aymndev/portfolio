"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function InstagramLogo({ theme }: { theme?: "light" | "dark" | string } = {}) {
    const getDocTheme = () => (typeof document !== 'undefined' ? (document.documentElement.getAttribute('data-theme') || 'light') : 'light');

    const [t, setT] = useState<string>(() => {
        try {
            return theme === 'dark' ? 'dark' : (theme === 'light' ? 'light' : getDocTheme());
        } catch {
            return 'light';
        }
    });

    useEffect(() => {
        if (theme === 'dark' || theme === 'light') {
            setT(theme as string);
            return;
        }

        const obs = new MutationObserver((mutations) => {
            for (const m of mutations) {
                if (m.type === 'attributes' && m.attributeName === 'data-theme') {
                    setT(getDocTheme());
                }
            }
        });

        try {
            obs.observe(document.documentElement, { attributes: true });
        } catch {
            // ignore
        }

        const onStorage = (e: StorageEvent) => {
            if (e.key === 'theme') setT(e.newValue || getDocTheme());
        };
        window.addEventListener('storage', onStorage);

        return () => {
            obs.disconnect();
            window.removeEventListener('storage', onStorage);
        };
    }, [theme]);

    const themeNow = t === 'dark' ? 'dark' : 'light';

    return (
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            {themeNow === 'dark' ? (
                <Image src="/dark.png" alt="insta" width={30} height={30} />
            ) : (
                <Image src="/white.png" alt="insta" width={30} height={30} />
            )}
        </a>
    );
}