'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState('AR');

    const handleLangChange = (lang: string) => {
        setCurrentLang(lang);
        setIsLangOpen(false);

        // Redirect based on language
        if (lang === 'EN') {
            window.location.href = 'https://monarkit.net/en';
        } else if (lang === 'FR') {
            window.location.href = 'https://monarkit.net/';
        }
        // AR stays on current page (no redirect needed)
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
            <nav className="container max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="text-2xl font-bold z-50">
                        <span className="gradient-text">
                            <img src="/ar/medias/logo-monarkit.svg" alt="Logo" className="h-14" />
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8" dir="rtl">
                        <Link href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                            خدماتنا
                        </Link>
                        <Link href="#expertise" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                            خبرتنا
                        </Link>
                        <Link href="#why-us" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                            لماذا نحن
                        </Link>
                        <Link href="#contact" className="border border-[#ff6883] text-[#ff6883] hover:bg-[#ff6883] hover:text-white rounded px-6 py-2 transition-colors">
                            تواصل معنا
                        </Link>

                        <div className="relative">
                            <button
                                onClick={() => setIsLangOpen(!isLangOpen)}
                                className="inline-flex items-center justify-center gap-2 text-[#051a61] hover:text-[#ff6883] bg-transparent focus:none font-medium rounded-lg text-md px-4 py-2.5 transition-colors"
                                type="button"
                            >
                                {currentLang}
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-globe" viewBox="0 0 16 16">
                                    <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z" />
                                </svg>
                                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" />
                                </svg>
                            </button>

                            {isLangOpen && (
                                <div className="absolute left-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg">
                                    <ul className="py-2 text-sm">
                                        {currentLang !== 'AR' && (
                                            <li>
                                                <button
                                                    onClick={() => handleLangChange('AR')}
                                                    className="w-full text-[var(--primary)] text-left text-md px-4 py-2 hover:bg-[#ff6883]/10 transition-colors"
                                                >
                                                    AR
                                                </button>
                                            </li>
                                        )}
                                        {currentLang !== 'FR' && (
                                            <li>
                                                <button
                                                    onClick={() => handleLangChange('FR')}
                                                    className="w-full text-[var(--primary-dark)] text-left text-md px-4 py-2 hover:bg-[#ff6883]/10 transition-colors"
                                                >
                                                    FR
                                                </button>
                                            </li>
                                        )}
                                        {currentLang !== 'EN' && (
                                            <li>
                                                <button
                                                    onClick={() => handleLangChange('EN')}
                                                    className="w-full text-[var(--primary-dark)] text-left text-md px-4 py-2 hover:bg-[#ff6883]/10 transition-colors"
                                                >
                                                    EN
                                                </button>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Mobile Language Selector & Menu Button */}
                    <div className="lg:hidden flex items-center gap-3 z-50">
                        {/* Mobile Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangOpen(!isLangOpen)}
                                className="inline-flex items-center justify-center gap-1 text-[#051a61] hover:text-[#ff6883] bg-transparent font-medium rounded-lg text-sm px-3 py-2 transition-colors"
                                type="button"
                            >
                                {currentLang}
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z" />
                                </svg>
                            </button>

                            {isLangOpen && (
                                <div className="absolute right-0 mt-2 w-28 bg-white border border-gray-200 rounded-lg shadow-lg">
                                    <ul className="py-2 text-sm">
                                        {currentLang !== 'AR' && (
                                            <li>
                                                <button
                                                    onClick={() => handleLangChange('AR')}
                                                    className="w-full text-[var(--primary)] text-center text-sm px-3 py-2 hover:bg-[#ff6883]/10 transition-colors"
                                                >
                                                    AR
                                                </button>
                                            </li>
                                        )}
                                        {currentLang !== 'FR' && (
                                            <li>
                                                <button
                                                    onClick={() => handleLangChange('FR')}
                                                    className="w-full text-[var(--primary-dark)] text-center text-sm px-3 py-2 hover:bg-[#ff6883]/10 transition-colors"
                                                >
                                                    FR
                                                </button>
                                            </li>
                                        )}
                                        {currentLang !== 'EN' && (
                                            <li>
                                                <button
                                                    onClick={() => handleLangChange('EN')}
                                                    className="w-full text-[var(--primary-dark)] text-center text-sm px-3 py-2 hover:bg-[#ff6883]/10 transition-colors"
                                                >
                                                    EN
                                                </button>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Hamburger Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 text-gray-700 hover:text-blue-600 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden fixed left-0 right-0 top-20 bg-white shadow-lg transition-all duration-300 ease-in-out overflow-y-auto ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`} style={{ zIndex: 45 }}>
                    <div className="flex flex-col items-center gap-6 py-8 px-6" dir="rtl">
                        <Link
                            href="#services"
                            className="text-xl text-gray-700 hover:text-blue-600 font-medium transition-colors w-full text-center py-3"
                            onClick={closeMobileMenu}
                        >
                            خدماتنا
                        </Link>
                        <Link
                            href="#expertise"
                            className="text-xl text-gray-700 hover:text-blue-600 font-medium transition-colors w-full text-center py-3"
                            onClick={closeMobileMenu}
                        >
                            خبرتنا
                        </Link>
                        <Link
                            href="#why-us"
                            className="text-xl text-gray-700 hover:text-blue-600 font-medium transition-colors w-full text-center py-3"
                            onClick={closeMobileMenu}
                        >
                            لماذا نحن
                        </Link>
                        <Link
                            href="#contact"
                            className="border-2 border-[#ff6883] text-[#ff6883] hover:bg-[#ff6883] hover:text-white rounded-lg px-8 py-3 transition-colors text-xl font-medium w-full text-center"
                            onClick={closeMobileMenu}
                        >
                            تواصل معنا
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
}
