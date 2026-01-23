"use client";

import Link from "next/link";
import "./Navbar.css"
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="logo">Aymane.dev</div>

            <ul className={`nav-links ${open ? "open" : ""}`}>
                <li><Link href="/">Home</Link></li>
                <li><Link href="#about">About</Link></li>
                <li><Link href="#projects">Projects</Link></li>
                <li><Link href="#skills">Skills</Link></li>
                <li><Link href="#contact">Contact</Link></li>
            </ul>

            <button className="menu-btn" onClick={() => setOpen(!open)}>
                ☰
            </button>
        </nav>
    );
}
