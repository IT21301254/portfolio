'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-effect shadow-lg py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold">
                    <span className="text-gradient">Ann Inokka</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <a href="#about" className="text-text-secondary hover:text-primary transition-colors">
                        About
                    </a>
                    <a href="#experience" className="text-text-secondary hover:text-primary transition-colors">
                        Experience
                    </a>
                    <a href="#projects" className="text-text-secondary hover:text-primary transition-colors">
                        Projects
                    </a>
                    <a href="#skills" className="text-text-secondary hover:text-primary transition-colors">
                        Skills
                    </a>
                    <a
                        href="#contact"
                        className="px-6 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-glow transition-all"
                    >
                        Contact
                    </a>
                </div>
            </div>
        </nav>
    );
}
