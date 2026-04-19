import { useState } from "react";
import { ChevronDown } from "lucide-react";

const ROLES = [
    {
        id: "wk",
        title: "Head of Product / Lead Product Manager",
        company: "Wolters Kluwer",
        location: "Rotterdam, Netherlands",
        period: "Current",
        tags: ["AI/ML", "LegalTech", "B2B SaaS", "Agile / Scrum"],
        summary:
            "Led the transformation of a legacy research platform into a modern, AI-ready LegalTech product suite serving the Dutch legal market.",
        bullets: [
            "Led product portfolio transformation: replatformed Navigator into InView Essential and launched InView Legal, a premium AI-assisted LegalTech research product.",
            "Scaled product to 10,000+ daily active users; launched multiple practice areas including Business Law and Contract Law.",
            "Led Innovation Week 2023 — 60+ colleagues, 4 customer-value solutions delivered in one week.",
            "Nominated for WK Talent Summit; collaborated with senior leadership on strategic product and transformation challenges.",
        ],
    },
    {
        id: "spm",
        title: "Senior Product Manager / Business Analyst",
        company: "Previous company",
        location: "India",
        period: "Earlier",
        tags: ["Telecom", "B2B SaaS", "Delivery"],
        summary:
            "Delivered complex, high-stakes Telecom products and mentored cross-functional team members.",
        bullets: [
            "Received company award for Telecom domain expertise and consistent project delivery.",
            "Supported fellow team members and showed strong potential in managing complex, multi-stakeholder programmes.",
            "Shaped requirements, roadmaps and go-to-market plans for B2B information products.",
        ],
    },
    {
        id: "earlier",
        title: "Earlier career — Product & Business Analysis",
        company: "Various",
        location: "India & Europe",
        period: "Early career",
        tags: ["Product Discovery", "Analysis", "Consulting"],
        summary:
            "Foundational product and business-analysis roles that built a strong discovery, strategy and delivery backbone.",
        bullets: [
            "Worked across Telecom, Information Services and Professional Services domains.",
            "Partnered with enterprise clients on product discovery, requirements engineering and roadmap definition.",
            "Built the foundation for later leadership roles in B2B SaaS and LegalTech.",
        ],
    },
];

function RoleCard({ role, index }) {
    const [open, setOpen] = useState(index === 0);
    return (
        <article
            data-testid={`experience-card-${role.id}`}
            className="relative pl-10 md:pl-14"
        >
            <span className="timeline-dot absolute left-[6px] md:left-[6px] top-2" aria-hidden />
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-[#C9A84C] font-medium">
                        {role.period}
                    </div>
                    <h3 className="mt-2 font-serif-display text-2xl md:text-3xl text-ink leading-tight">
                        {role.title}
                    </h3>
                    <div className="mt-1 text-ink/70 text-sm md:text-base">
                        {role.company} · <span className="text-ink/55">{role.location}</span>
                    </div>
                </div>
                <button
                    data-testid={`experience-toggle-${role.id}`}
                    onClick={() => setOpen((v) => !v)}
                    className="self-start md:self-auto inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C9A84C] hover:text-[#B3933E] transition-colors"
                >
                    {open ? "Collapse" : "Read more"}
                    <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                </button>
            </div>

            <p className="mt-4 text-ink/75 text-base md:text-lg leading-relaxed max-w-3xl">
                {role.summary}
            </p>

            {open && (
                <div className="mt-6 max-w-3xl">
                    <ul className="space-y-3">
                        {role.bullets.map((b, i) => (
                            <li
                                key={i}
                                className="flex gap-3 text-ink/75 text-[15px] leading-relaxed"
                            >
                                <span className="mt-2 w-1 h-1 bg-[#C9A84C] shrink-0" />
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {role.tags.map((t) => (
                            <span
                                key={t}
                                className="text-[11px] tracking-[0.18em] uppercase text-ink/60 border border-[rgba(10,22,40,0.12)] px-2.5 py-1"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}

export default function Experience() {
    return (
        <section
            id="experience"
            data-testid="experience-section"
            className="bg-paperAlt py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4">
                        <div className="overline mb-6">
                            <span className="gold-rule" />
                            Work Experience
                        </div>
                        <h2
                            data-testid="experience-heading"
                            className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                        >
                            Building LegalTech,
                            <br />
                            <span className="italic text-[#C9A84C]">scaling transformation.</span>
                        </h2>
                        <p className="mt-6 text-ink/65 font-sans-brand max-w-sm">
                            A 15-year journey across product management, digital transformation and
                            innovation leadership in B2B SaaS and regulated industries.
                        </p>
                    </div>

                    <div className="lg:col-span-8 relative">
                        <div className="timeline-rail" />
                        <div className="space-y-14">
                            {ROLES.map((r, i) => (
                                <RoleCard key={r.id} role={r} index={i} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
