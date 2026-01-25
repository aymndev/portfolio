"use client";

import Link from "next/link";
import "./Navbar.css"
import { useState } from "react";
import Image from "next/image";

export default function Navbar() {


    const [theme, setTheme] = useState<string | null>(() => {
        try {
            return (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || (typeof window !== 'undefined' && localStorage.getItem('theme')) || null;
        } catch {
            return null;
        }
    });

    function toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try {
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        } catch {
            // ignore
        }
    }

    return (
    <nav id="navbar" className="navbar">
        

        <ul id="my-menu">
            <li className=""><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/skills">Skills</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/other">Other</Link></li>
        </ul>

        <div id="theme-controls">
            <button id="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                {theme === 'dark' ? (
                    <Image 
                        src="/moon.png"
                        alt="Dark mode"
                        width={18}
                        height={18}
                    />
                ) : (
                    <Image 
                        src="/day-mode.png"
                        alt="Light mode"
                        width={22}
                        height={22}
                    />

                )}
            </button>
        </div>

    </nav>
    );
}
