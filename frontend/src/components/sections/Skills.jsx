const CATEGORIES = [
    {
        id: "product-leadership",
        title: "Product Leadership",
        items: [
            "Product Strategy",
            "Product Discovery",
            "Product Vision",
            "Roadmapping",
            "Go-to-Market",
            "Portfolio Management",
        ],
    },
    {
        id: "digital-transformation",
        title: "Product Transformation",
        items: [
            "Platform Re-architecture",
            "Legacy Modernisation",
            "B2B SaaS",
            "AI / ML Integration",
            "AI Product Innovation",
        ],
    },
    {
        id: "agile-delivery",
        title: "Agile & Delivery",
        items: [
            "Scrum (PSM certified)",
            "PSPO",
            "Outcome-driven Delivery",
            "OKRs",
        ],
    },
    {
        id: "stakeholder-teams",
        title: "Stakeholder & Teams",
        items: [
            "Executive Evangelism",
            "Cross-functional Leadership",
            "Innovation Facilitation",
            "Team Coaching",
        ],
    },
    {
        id: "domain-expertise",
        title: "Domain Expertise",
        items: [
            "Legal & Regulatory",
            "Professional Services",
            "Telecom",
            "Information Products",
        ],
    },
];

export default function Skills() {
    return (
        <section
            id="skills"
            data-testid="skills-section"
            className="bg-white py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="max-w-2xl">
                    <div className="overline mb-6">
                        <span className="gold-rule" />
                        Skills & Expertise
                    </div>
                    <h2
                        data-testid="skills-heading"
                        className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                    >
                        A toolkit built for{" "}
                        <span className="italic text-[#C9A84C]">customer-centric</span> product
                        development.
                    </h2>
                </div>

                <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
                    {CATEGORIES.map((cat, idx) => (
                        <div
                            key={cat.id}
                            data-testid={`skills-category-${cat.id}`}
                            className={`${idx === 0 ? "lg:col-span-1" : ""}`}
                        >
                            <div className="flex items-baseline gap-3 mb-5">
                                <span className="text-[#C9A84C] font-serif-display text-xl font-light">
                                    0{idx + 1}
                                </span>
                                <h3 className="text-lg font-medium text-ink tracking-tight">
                                    {cat.title}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {cat.items.map((it) => (
                                    <span
                                        key={it}
                                        data-testid={`skill-${it.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                        className="text-sm text-ink/80 border border-[rgba(10,22,40,0.12)] px-3 py-1.5 rounded-full hover:border-[#C9A84C] hover:text-[#0A1628] transition-colors"
                                    >
                                        {it}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
