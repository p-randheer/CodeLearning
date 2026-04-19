const CASES = [
    {
        id: "legaltech",
        eyebrow: "Case Study 01",
        title: "LegalTech Platform Transformation at Wolters Kluwer",
        image:
            "https://images.pexels.com/photos/6949494/pexels-photo-6949494.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Senior executives in a modern boardroom discussing digital transformation",
        challenge:
            "An ageing legal research platform (Navigator) was no longer meeting the needs of modern legal professionals in the Netherlands.",
        approach:
            "Led a full product portfolio redesign — replatformed to InView Essential, then launched the premium, AI-assisted InView Legal. Aligned strategy, engineering and go-to-market around customer outcomes.",
        outcome:
            "10,000+ daily active users; multiple new practice areas launched (Business Law, Contract Law); positioned Wolters Kluwer as the LegalTech of choice in the Netherlands.",
        tags: ["LegalTech", "B2B SaaS", "AI/ML", "Platform Re-architecture"],
    },
    {
        id: "innovation-week",
        eyebrow: "Case Study 02",
        title: "Innovation Culture at Scale — Innovation Week 2023",
        image:
            "https://images.unsplash.com/photo-1769771744699-7b73a101b318?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMGJvYXJkcm9vbXxlbnwwfHx8fDE3NzY1OTIxOTd8MA&ixlib=rb-4.1.0&q=85",
        alt: "Elegant collaborative meeting space used for innovation workshops",
        challenge:
            "Drive bottom-up innovation across a 60+ person multi-disciplinary organisation without slowing down delivery.",
        approach:
            "Designed and led a structured Innovation Week — curated ideation, cross-team squads, tangible prototyping, and executive evangelism at every checkpoint.",
        outcome:
            "Four customer-value solutions developed in a single week, strong alignment with company values, and a reusable playbook for scaling innovation across teams.",
        tags: ["Innovation Leadership", "Team Coaching", "Facilitation"],
    },
    {
        id: "coaching",
        eyebrow: "Case Study 03",
        title: "Coaching a Mid-Market SaaS Team to Senior Leadership",
        image:
            "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        alt: "Product leader coaching a team around a strategy whiteboard",
        challenge:
            "A scale-up product team struggled to move from feature-factory mode into outcome-driven delivery while preparing mid-career PMs for senior roles.",
        approach:
            "Ran a 3-month coaching engagement — discovery workshops, OKR design, structured 1:1 coaching, and shadow executive stakeholder sessions.",
        outcome:
            "Two PMs promoted into senior roles, roadmap shifted to outcome-based quarterly bets, and measurable lift in stakeholder trust and release predictability.",
        tags: ["Product Coaching", "OKRs", "Leadership Development"],
    },
];

export default function CaseStudies() {
    return (
        <section
            id="case-studies"
            data-testid="case-studies-section"
            className="bg-[#0A1628] text-white py-24 md:py-32 relative overflow-hidden"
        >
            <div className="absolute inset-0 paper-texture-dark pointer-events-none opacity-60" />
            <div className="relative max-w-7xl mx-auto px-6 md:px-12">
                <div className="max-w-2xl">
                    <div className="overline mb-6">
                        <span className="gold-rule" />
                        Featured Case Studies
                    </div>
                    <h2
                        data-testid="case-studies-heading"
                        className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-white"
                    >
                        Outcomes, not output.
                        <br />
                        <span className="italic text-[#C9A84C]">Selected work.</span>
                    </h2>
                </div>

                <div className="mt-16 space-y-14">
                    {CASES.map((c, i) => (
                        <article
                            key={c.id}
                            data-testid={`case-study-${c.id}`}
                            className="grid lg:grid-cols-12 gap-8 lg:gap-12 border-t border-[rgba(255,255,255,0.1)] pt-10"
                        >
                            <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                                <div className="aspect-[4/3] overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[#142238]">
                                    <img
                                        src={c.image}
                                        alt={c.alt}
                                        loading="lazy"
                                        className="w-full h-full object-cover grayscale-[25%] hover:grayscale-0 transition-all duration-700"
                                    />
                                </div>
                            </div>
                            <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                                <div className="overline !text-[#C9A84C] mb-4">{c.eyebrow}</div>
                                <h3 className="font-serif-display font-light text-3xl md:text-4xl leading-tight text-white">
                                    {c.title}
                                </h3>
                                <dl className="mt-8 space-y-6">
                                    <div>
                                        <dt className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                                            Challenge
                                        </dt>
                                        <dd className="mt-2 text-slate-200 leading-relaxed">
                                            {c.challenge}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                                            Approach
                                        </dt>
                                        <dd className="mt-2 text-slate-200 leading-relaxed">
                                            {c.approach}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                                            Outcome
                                        </dt>
                                        <dd className="mt-2 text-slate-200 leading-relaxed">
                                            {c.outcome}
                                        </dd>
                                    </div>
                                </dl>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {c.tags.map((t) => (
                                        <span
                                            key={t}
                                            className="text-[11px] tracking-[0.18em] uppercase text-slate-300 border border-[rgba(255,255,255,0.15)] px-2.5 py-1"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
