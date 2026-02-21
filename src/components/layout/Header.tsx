"use client";

import Link from "next/link";
import React, { useState } from "react";
import "./Header.css";

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className={`header ${isMobileMenuOpen ? "menu-open" : ""}`}>
            <div className="container header-inner">
                <Link href="/" className="logo">
                    ELYSIUM
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    <Link href="/portfolio" className="nav-link">Portfolio</Link>
                    <Link href="/services" className="nav-link">Services</Link>
                    <Link href="/process" className="nav-link">Process</Link>
                    <Link href="/about" className="nav-link">About</Link>
                    <Link href="/contact" className="nav-link">Contact</Link>
                </nav>

                {/* Mobile Nav Toggle */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`hamburger ${isMobileMenuOpen ? "open" : ""}`} />
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            <div className={`mobile-overlay ${isMobileMenuOpen ? "open" : ""}`}>
                <nav className="mobile-nav">
                    <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <Link href="/portfolio" onClick={() => setIsMobileMenuOpen(false)}>Portfolio</Link>
                    <Link href="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
                    <Link href="/process" onClick={() => setIsMobileMenuOpen(false)}>Process</Link>
                    <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                    <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                </nav>
            </div>
        </header>
    );
}
