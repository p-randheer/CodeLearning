import { GraduationCap, Award } from "lucide-react";

const ITEMS = [
    {
        id: "mba",
        type: "education",
        title: "MBA",
        org: "Institute of Management Technology, Ghaziabad",
        note: "Postgraduate business education with focus on strategy and management.",
    },
    {
        id: "pspo",
        type: "cert",
        title: "Professional Scrum Product Owner (PSPO)",
        org: "Scrum.org",
        note: "Certification in outcome-driven product ownership and agile delivery.",
    },
    {
        id: "psm",
        type: "cert",
        title: "Professional Scrum Master (PSM)",
        org: "Scrum.org",
        note: "Certification in Scrum facilitation, team coaching and agile leadership.",
    },
    {
        id: "gp",
        type: "cert",
        title: "GP Strategies — Verified Achievement",
        org: "Leadership & Coaching",
        note: "Verified achievement in leadership and coaching development programmes.",
    },
];

export default function Education() {
    return (
        <section
            id="education"
            data-testid="education-section"
            className="bg-white py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="max-w-2xl">
                    <div className="overline mb-6">
                        <span className="gold-rule" />
                        Education & Certifications
                    </div>
                    <h2
                        data-testid="education-heading"
                        className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                    >
                        Credentials that back the{" "}
                        <span className="italic text-[#C9A84C]">practice</span>.
                    </h2>
                </div>

                <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[rgba(10,22,40,0.08)]">
                    {ITEMS.map((item) => {
                        const Icon = item.type === "education" ? GraduationCap : Award;
                        return (
                            <div
                                key={item.id}
                                data-testid={`edu-card-${item.id}`}
                                className="border-r border-b border-[rgba(10,22,40,0.08)] p-8 min-h-[220px] flex flex-col justify-between hover:bg-paperAlt transition-colors"
                            >
                                <Icon
                                    className="w-7 h-7 text-[#C9A84C]"
                                    strokeWidth={1.25}
                                />
                                <div>
                                    <h3 className="font-serif-display text-xl text-ink leading-snug">
                                        {item.title}
                                    </h3>
                                    <div className="mt-2 text-sm text-ink/60">{item.org}</div>
                                    <p className="mt-3 text-sm text-ink/60 leading-relaxed">
                                        {item.note}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
