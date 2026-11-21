'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'

export default function Navigation() {
    const pathname = usePathname()

    const links = [
        { href: '/', label: 'Home' },
        { href: '/planetarium', label: 'Planetarium' },
        { href: '/documentation', label: 'Docs' }
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
                {/* Logo */}
                <Link
                    href="/"
                    className="text-base sm:text-xl font-light tracking-[0.25em] sm:tracking-[0.3em] text-white hover:text-white/80 transition-colors"
                >
                    ECHOES
                </Link>

                {/* Navigation Links + Auth */}
                <div className="flex items-center gap-3 sm:gap-6">
                    <div className="flex items-center gap-3 sm:gap-6">
                        {links.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-xs sm:text-sm font-light tracking-wider uppercase transition-colors py-1 ${
                                    pathname === link.href
                                        ? 'text-white border-b border-white'
                                        : 'text-white/60 hover:text-white'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="pl-2 border-l border-white/10 flex items-center">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="px-3 sm:px-4 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-all text-[11px] sm:text-xs font-light uppercase tracking-widest text-white/90">
                                    Connect
                                </button>
                            </SignInButton>
                        </SignedOut>
                        <SignedIn>
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-7 h-7 sm:w-8 sm:h-8 border border-white/20 transition-all hover:border-white/50"
                                    }
                                }}
                            />
                        </SignedIn>
                    </div>
                </div>
            </div>
        </nav>
    )
}
