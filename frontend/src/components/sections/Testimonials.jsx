import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
    {
        id: "t1",
        quote:
            "Randheer is a highly experienced product professional with a deep understanding of product discovery. His drive to deliver is unparalleled — he excels in creating a compelling product vision and effectively evangelising it across the organisation.",
        name: "Lead Product Manager",
        meta: "LinkedIn recommendation",
    },
    {
        id: "t2",
        quote:
            "Randheer leads teams to break down the problem, identify priorities, and put a product strategy and roadmap together. He accelerates digital outcomes for his clients while keeping teams energised and aligned.",
        name: "Senior Manager / Mentor",
        meta: "LinkedIn recommendation",
    },
    {
        id: "t3",
        quote:
            "A rare combination of strategic clarity and hands-on execution. Randheer asks the sharp, uncomfortable questions that move a product from busy to valuable — and he does it with calm, senior poise.",
        name: "Director of Product, B2B SaaS",
        meta: "LinkedIn recommendation",
    },
];

export default function Testimonials() {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setIdx((i) => (i + 1) % TESTIMONIALS.length);
        }, 7000);
        return () => clearInterval(id);
    }, []);

    const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
    const current = TESTIMONIALS[idx];

    return (
        <section
            id="testimonials"
            data-testid="testimonials-section"
            className="bg-paperAlt py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-5xl mx-auto px-6 md:px-12">
                <div className="text-center max-w-2xl mx-auto">
                    <div className="overline mb-6 inline-flex items-center">
                        <span className="gold-rule" />
                        Testimonials
                    </div>
                    <h2
                        data-testid="testimonials-heading"
                        className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                    >
                        What leaders say about{" "}
                        <span className="italic text-[#C9A84C]">working with me</span>.
                    </h2>
                </div>

                <div
                    data-testid="testimonial-carousel"
                    className="mt-14 relative bg-white border border-[rgba(10,22,40,0.08)] p-10 md:p-16 min-h-[320px] flex flex-col justify-between"
                >
                    <Quote className="w-8 h-8 text-[#C9A84C]" strokeWidth={1} />
                    <blockquote
                        key={current.id}
                        data-testid={`testimonial-${current.id}`}
                        className="mt-6 font-serif-display italic text-2xl md:text-3xl leading-relaxed text-ink fade-up"
                    >
                        "{current.quote}"
                    </blockquote>
                    <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <div className="text-sm font-medium text-ink">{current.name}</div>
                            <div className="text-xs uppercase tracking-[0.2em] text-ink/50 mt-1">
                                {current.meta}
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                data-testid="testimonial-prev"
                                onClick={prev}
                                aria-label="Previous testimonial"
                                className="w-10 h-10 flex items-center justify-center border border-[rgba(10,22,40,0.15)] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <div className="flex items-center gap-1.5">
                                {TESTIMONIALS.map((t, i) => (
                                    <button
                                        key={t.id}
                                        data-testid={`testimonial-dot-${i}`}
                                        onClick={() => setIdx(i)}
                                        aria-label={`Go to testimonial ${i + 1}`}
                                        className={`h-1.5 transition-all ${
                                            i === idx
                                                ? "w-6 bg-[#C9A84C]"
                                                : "w-3 bg-[rgba(10,22,40,0.2)]"
                                        }`}
                                    />
                                ))}
                            </div>
                            <button
                                data-testid="testimonial-next"
                                onClick={next}
                                aria-label="Next testimonial"
                                className="w-10 h-10 flex items-center justify-center border border-[rgba(10,22,40,0.15)] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
