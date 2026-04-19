import { ArrowUpRight } from "lucide-react";

const POSTS = [
    {
        id: "post1",
        title: "From legacy tool to AI-ready product — a transformation playbook",
        excerpt:
            "Lessons from replatforming a flagship B2B product into an AI-ready suite — and the strategic calls that made the difference.",
        category: "AI & Transformation",
    },
    {
        id: "post2",
        title: "Innovation Week: a facilitator's guide to bottom-up product ideas",
        excerpt:
            "How to run a five-day sprint that turns 60 people and a blank slate into four viable customer-value prototypes.",
        category: "Innovation",
    },
    {
        id: "post3",
        title: "The quiet art of product evangelism in large organisations",
        excerpt:
            "Vision without alignment is just slideware. A senior product leader's field notes on moving hearts and roadmaps.",
        category: "Leadership",
    },
];

export default function ThoughtLeadership() {
    return (
        <section
            id="thought-leadership"
            data-testid="thought-leadership-section"
            className="bg-white py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex items-end justify-between flex-wrap gap-6">
                    <div className="max-w-2xl">
                        <div className="overline mb-6">
                            <span className="gold-rule" />
                            Thought Leadership
                        </div>
                        <h2
                            data-testid="thought-heading"
                            className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                        >
                            Field notes on{" "}
                            <span className="italic text-[#C9A84C]">
                                product, strategy & transformation
                            </span>
                            .
                        </h2>
                    </div>
                    <a
                        data-testid="thought-linkedin"
                        href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-gold text-sm inline-flex items-center gap-1"
                    >
                        All posts on LinkedIn <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="mt-14 grid md:grid-cols-3 gap-0 border-t border-l border-[rgba(10,22,40,0.08)]">
                    {POSTS.map((p) => (
                        <article
                            key={p.id}
                            data-testid={`thought-post-${p.id}`}
                            className="border-r border-b border-[rgba(10,22,40,0.08)] p-8 min-h-[260px] flex flex-col justify-between hover:bg-paperAlt transition-colors"
                        >
                            <div>
                                <div className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                                    {p.category}
                                </div>
                                <h3 className="mt-4 font-serif-display text-xl md:text-2xl text-ink leading-snug">
                                    {p.title}
                                </h3>
                                <p className="mt-3 text-sm text-ink/65 leading-relaxed">
                                    {p.excerpt}
                                </p>
                            </div>
                            <a
                                href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 link-gold text-xs uppercase tracking-[0.2em] inline-flex items-center gap-1"
                            >
                                Read on LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
