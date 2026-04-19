const STATS = [
    { label: "Years of experience", value: "15+" },
    { label: "Daily active users delivered", value: "10K+" },
    { label: "LinkedIn recommendations", value: "20+" },
    { label: "Professional connections", value: "500+" },
];

export default function About() {
    return (
        <section
            id="about"
            data-testid="about-section"
            className="bg-white py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-12 gap-14">
                    <div className="lg:col-span-4">
                        <div className="overline mb-6">
                            <span className="gold-rule" />
                            About
                        </div>
                        <h2
                            data-testid="about-heading"
                            className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                        >
                            Product leadership,
                            <br />
                            <span className="italic text-[#C9A84C]">with a craftsman's eye.</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-8">
                        <p
                            data-testid="about-paragraph"
                            className="text-lg md:text-xl leading-relaxed text-ink/80 font-sans-brand"
                        >
                            With over 15 years of experience spanning{" "}
                            <span className="text-ink font-medium">product management</span>,{" "}
                            <span className="text-ink font-medium">digital transformation</span> and{" "}
                            <span className="text-ink font-medium">innovation leadership</span>, I've
                            built and scaled B2B SaaS products across the legal, regulatory and
                            professional-services sectors. At Wolters Kluwer, I led the
                            transformation of a legacy research platform into a modern, AI-ready
                            LegalTech product suite — taking it from concept to{" "}
                            <span className="text-ink font-medium">10,000+ daily active users</span>{" "}
                            across the Netherlands.
                        </p>
                        <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink/70 font-sans-brand">
                            I'm a hands-on product leader who bridges strategy and execution, builds
                            high-performance teams, and drives measurable outcomes — for C-suite
                            executives, VPs of Product, and scale-up founders who want products that
                            actually ship.
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <div
                    data-testid="about-stats"
                    className="mt-20 grid grid-cols-2 md:grid-cols-4 border-t border-l border-[rgba(10,22,40,0.08)]"
                >
                    {STATS.map((s) => (
                        <div
                            key={s.label}
                            data-testid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className="border-r border-b border-[rgba(10,22,40,0.08)] p-6 md:p-8"
                        >
                            <div className="font-serif-display font-light text-5xl md:text-6xl text-ink leading-none">
                                {s.value}
                            </div>
                            <div className="mt-4 text-xs tracking-[0.22em] uppercase text-ink/55">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
