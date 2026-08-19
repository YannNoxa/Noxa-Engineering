import Link from "next/link";

import { Container } from "@/components/layout/container";
import { cn, focusRing } from "@/lib/utils";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

const navItems = [
    { label: "Projects", href: "/projects"},
    { label: "Stack", href: "/stack"},
    { label: "Articles", href: "/articles"},
    { label: "About", href: "/about"},
    { label: "Contact", href: "/contact"},
];

export function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05050A]/80 backdrop-blur-xl">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className={cn("font-semibold tracking-wide text-white", focusRing)}>
                    DEAYUS<span className="text-indigo-400">ENGINEERING</span>
                </Link>

                <nav className="hidden items-center gap-6 md:flex">
                    {navItems.map((item) => (
                        <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "text-sm text-zinc-400 transition hover:text-white", 
                            focusRing
                        )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <MobileNavigation/>
            </Container>
        </header>
    );
}