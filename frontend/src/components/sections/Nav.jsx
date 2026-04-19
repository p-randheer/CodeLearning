import { useEffect, useState } from "react";
import { Linkedin, Menu, X } from "lucide-react";

const links = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Expertise" },
    { id: "case-studies", label: "Case Studies" },
    { id: "services", label: "Work With Me" },
    { id: "contact", label: "Contact" },
];

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleJump = (id) => {
        setOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <header
            data-testid="site-nav"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-white/85 backdrop-blur-md border-b border-[rgba(10,22,40,0.08)]"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
                <button
                    data-testid="nav-logo"
                    onClick={() => handleJump("top")}
                    className="flex items-center gap-3 group"
                    aria-label="Randheer Ponnamkunnath — home"
                >
                    <span className="w-7 h-7 flex items-center justify-center border border-[#C9A84C] text-[#C9A84C] text-xs tracking-[0.14em] font-medium">
                        RP
                    </span>
                    <span className="hidden sm:inline font-serif-display text-lg text-ink">
                        Randheer Ponnamkunnath
                    </span>
                </button>

                <nav className="hidden md:flex items-center gap-8">
                    {links.map((l) => (
                        <button
                            key={l.id}
                            data-testid={`nav-link-${l.id}`}
                            onClick={() => handleJump(l.id)}
                            className="text-sm text-ink/70 hover:text-[#C9A84C] transition-colors tracking-wide"
                        >
                            {l.label}
                        </button>
                    ))}
                    <a
                        data-testid="nav-linkedin"
                        href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="text-ink/70 hover:text-[#C9A84C] transition-colors"
                    >
                        <Linkedin className="w-4 h-4" />
                    </a>
                </nav>

                <button
                    data-testid="nav-mobile-toggle"
                    onClick={() => setOpen((v) => !v)}
                    className="md:hidden text-ink"
                    aria-label="Toggle menu"
                >
                    {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {open && (
                <div
                    data-testid="nav-mobile-menu"
                    className="md:hidden bg-white border-t border-[rgba(10,22,40,0.08)]"
                >
                    <div className="px-6 py-5 flex flex-col gap-4">
                        {links.map((l) => (
                            <button
                                key={l.id}
                                data-testid={`nav-mobile-link-${l.id}`}
                                onClick={() => handleJump(l.id)}
                                className="text-left text-base text-ink/80 hover:text-[#C9A84C] transition-colors"
                            >
                                {l.label}
                            </button>
                        ))}
                        <a
                            href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm link-gold inline-flex items-center gap-2"
                        >
                            <Linkedin className="w-4 h-4" /> LinkedIn
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
