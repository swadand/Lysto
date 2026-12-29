"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import "../../styles/common/Navbar.css";

const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let previousY = Math.max(0, window.scrollY);

        function handleScroll() {
            const currentY = Math.max(0, window.scrollY);
            if (currentY > 30 && Math.abs(currentY - previousY) < 5) return;
            setHidden(currentY > 100 && currentY > previousY);
            previousY = currentY;
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`navbar${hidden ? " navbar-hidden" : ""}`} onFocusCapture={() => setHidden(false)}>
            <Link href="/" className="navbar-brand" aria-label="Lysto home">
                Lysto
            </Link>

            <nav className="navbar-links" aria-label="Main navigation">
                {navItems.map((item) => {
                    const active = pathname === item.href ||
                        (item.href !== "/" && pathname.startsWith(item.href + "/"));

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="navbar-link"
                            aria-current={active ? "page" : undefined}
                        >
                            <span className="navbar-link-label">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <Link
                href="/contact"
                className="navbar-contact"
            >
                <span>Get started</span>
                <ArrowRight size={25} strokeWidth={1.7} aria-hidden="true" />
            </Link>
        </header>
    );
}
