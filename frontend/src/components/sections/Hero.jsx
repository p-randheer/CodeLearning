import { Linkedin, MapPin, ArrowRight } from "lucide-react";

const PHOTO_URL =
    "https://customer-assets.emergentagent.com/job_randheer-product/artifacts/glgpnol3_Randheer%20Head%20Shot.jpg";

export default function Hero() {
    const jump = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative bg-[#0A1628] text-white overflow-hidden"
        >
            {/* Decorative gold hairlines */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
            <div className="absolute inset-0 paper-texture-dark pointer-events-none opacity-70" />

            <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-36 md:pt-40 pb-24 md:pb-32">
                <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
                    {/* Copy */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                        <div className="fade-up flex items-center text-[#C9A84C] text-xs tracking-[0.28em] font-medium mb-8 uppercase">
                            <span className="gold-rule" />
                            Senior Product Leader · Rotterdam
                        </div>

                        <h1
                            data-testid="hero-name"
                            className="fade-up fade-up-delay-1 font-serif-display font-light text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-white"
                        >
                            Randheer
                            <br />
                            <span className="italic text-[#E8D68E]">Ponnamkunnath</span>
                        </h1>

                        <p
                            data-testid="hero-subtitle"
                            className="fade-up fade-up-delay-2 mt-6 text-slate-300 font-sans-brand text-sm md:text-base tracking-[0.2em] uppercase"
                        >
                            Product Leader · AI Innovator · Product Transformation
                        </p>

                        <p
                            data-testid="hero-tagline"
                            className="fade-up fade-up-delay-3 mt-10 max-w-xl text-slate-200 font-serif-display italic text-2xl md:text-3xl leading-snug"
                        >
                            “I help organisations turn complexity into customer value — through sharp
                            product strategy, outcome-driven teams, and products that actually ship.”
                        </p>

                        <div className="fade-up fade-up-delay-4 mt-10 flex flex-wrap items-center gap-4">
                            <button
                                data-testid="hero-cta-work"
                                onClick={() => jump("services")}
                                className="group inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A1628] px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-[#B3933E] transition-colors"
                            >
                                Work With Me
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>
                            <button
                                data-testid="hero-cta-work-view"
                                onClick={() => jump("experience")}
                                className="inline-flex items-center gap-2 border border-[#C9A84C] text-[#C9A84C] px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-[#C9A84C] hover:text-[#0A1628] transition-colors"
                            >
                                View My Work
                            </button>
                            <a
                                data-testid="hero-linkedin"
                                href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-slate-300 hover:text-[#C9A84C] transition-colors text-sm ml-2"
                                aria-label="Randheer Ponnamkunnath on LinkedIn"
                            >
                                <Linkedin className="w-4 h-4" />
                                LinkedIn
                            </a>
                        </div>

                        <div
                            data-testid="hero-location-badge"
                            className="fade-up fade-up-delay-4 mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-400 border border-[rgba(255,255,255,0.12)] px-3 py-2"
                        >
                            <MapPin className="w-3 h-3 text-[#C9A84C]" />
                            Rotterdam, Netherlands · Available globally
                        </div>
                    </div>

                    {/* Portrait */}
                    <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
                        <div className="fade-up relative">
                            {/* outer gold frame */}
                            <div className="absolute -inset-6 border border-[#C9A84C]/30 rotate-[-3deg]" />
                            <div className="relative">
                                <div
                                    data-testid="hero-photo"
                                    className="relative w-60 h-60 md:w-80 md:h-80 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden gold-ring bg-[#142238]"
                                >
                                    <img
                                        src={PHOTO_URL}
                                        alt="Randheer Ponnamkunnath, senior product leader and digital transformation expert, headshot"
                                        loading="eager"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-4 -right-4 md:-bottom-5 md:-right-5 bg-[#C9A84C] text-[#0A1628] text-[10px] md:text-xs tracking-[0.2em] uppercase font-semibold px-3 py-2">
                                    15+ Years · Product
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />
        </section>
    );
}
