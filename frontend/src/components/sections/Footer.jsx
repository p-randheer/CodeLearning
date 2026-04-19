import { Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
    return (
        <footer
            data-testid="site-footer"
            className="bg-[#0A1628] text-white relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-12 gap-10">
                <div className="md:col-span-6">
                    <div className="font-serif-display text-3xl md:text-4xl font-light italic text-white leading-tight">
                        "Turning product complexity into customer value."
                    </div>
                    <p className="mt-6 text-slate-400 max-w-md leading-relaxed">
                        Randheer Ponnamkunnath — Senior Product Leader, AI Innovator and Product
                        Transformation expert based in Rotterdam, available globally for
                        consulting, coaching and mentoring.
                    </p>
                </div>
                <div className="md:col-span-3">
                    <div className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                        Explore
                    </div>
                    <ul className="mt-5 space-y-2 text-sm text-slate-300">
                        {[
                            ["about", "About"],
                            ["experience", "Experience"],
                            ["services", "Work With Me"],
                            ["contact", "Contact"],
                        ].map(([id, label]) => (
                            <li key={id}>
                                <button
                                    data-testid={`footer-link-${id}`}
                                    onClick={() =>
                                        document
                                            .getElementById(id)
                                            ?.scrollIntoView({ behavior: "smooth" })
                                    }
                                    className="hover:text-[#C9A84C] transition-colors"
                                >
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="md:col-span-3">
                    <div className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                        Connect
                    </div>
                    <ul className="mt-5 space-y-3 text-sm text-slate-300">
                        <li>
                            <a
                                data-testid="footer-linkedin"
                                href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-[#C9A84C] transition-colors"
                            >
                                <Linkedin className="w-4 h-4" /> LinkedIn
                            </a>
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <Mail className="w-4 h-4" /> p.randheer@gmail.com
                        </li>
                        <li>
                            <button
                                data-testid="footer-back-top"
                                onClick={() =>
                                    window.scrollTo({ top: 0, behavior: "smooth" })
                                }
                                className="inline-flex items-center gap-2 hover:text-[#C9A84C] transition-colors"
                            >
                                <ArrowUp className="w-4 h-4" /> Back to top
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-[rgba(255,255,255,0.08)]">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-slate-500">
                    <div>
                        © 2026 Randheer Ponnamkunnath · Senior Product Leader · Rotterdam,
                        Netherlands
                    </div>
                    <div className="tracking-[0.2em] uppercase">
                        Product Leadership · AI Innovation · Transformation
                    </div>
                </div>
            </div>
        </footer>
    );
}
