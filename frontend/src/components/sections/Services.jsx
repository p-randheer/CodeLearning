import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const SERVICES = [
    {
        id: "strategy_sprint",
        label: "Strategy Sprint",
        tag: "Consulting",
        subtitle: "One-time 90-minute deep-dive",
        audience:
            "Founders, CPOs and VPs who need a sharp product strategy sounding board — fast.",
        price: "€350",
        priceMeta: "one-time",
        includes: [
            "Pre-session questionnaire",
            "Live 90-min working session",
            "Session recording",
            "Written summary with prioritised recommendations",
        ],
        cta: "Book a Strategy Sprint",
    },
    {
        id: "coaching",
        label: "Product Coaching Programme",
        tag: "Coaching",
        subtitle: "4 bi-weekly sessions · 2 months",
        audience:
            "Aspiring or mid-career product managers ready to step into senior or leadership roles.",
        price: "€500",
        priceMeta: "package",
        includes: [
            "Four 60-min coaching sessions",
            "Frameworks & session recordings",
            "Accountability check-ins between sessions",
            "Async Slack support",
        ],
        cta: "Start Coaching",
        featured: true,
    },
    {
        id: "mentoring",
        label: "Executive Mentoring Retainer",
        tag: "Mentoring",
        subtitle: "Monthly, ongoing engagement",
        audience:
            "Senior PMs, Heads of Product and CDOs navigating complex transformation programmes.",
        price: "€600",
        priceMeta: "per month",
        includes: [
            "2 × 60-min calls per month",
            "Async support between calls",
            "Introductions to Randheer's network",
            "Quarterly strategy review",
        ],
        cta: "Apply for Mentoring",
    },
];

function BookingDialog({ open, onOpenChange, service }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        role: "",
        challenge: "",
        referral: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [confirmed, setConfirmed] = useState(false);

    const reset = () => {
        setForm({ name: "", email: "", company: "", role: "", challenge: "", referral: "" });
        setConfirmed(false);
        setSubmitting(false);
    };

    const handleChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!service) return;
        if (!form.name.trim() || !form.email.trim() || !form.challenge.trim()) {
            toast.error("Please fill in name, email and your key challenge.");
            return;
        }
        setSubmitting(true);
        try {
            await axios.post(`${API}/bookings`, {
                service: service.id,
                ...form,
            });
            setConfirmed(true);
            toast.success("Request received. Randheer will be in touch within 24 hours.");
        } catch (err) {
            const msg =
                err?.response?.data?.detail?.[0]?.msg ||
                err?.response?.data?.detail ||
                "Something went wrong. Please try again.";
            toast.error(typeof msg === "string" ? msg : "Submission failed.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(v) => {
                onOpenChange(v);
                if (!v) setTimeout(reset, 200);
            }}
        >
            <DialogContent
                data-testid="booking-dialog"
                className="max-w-xl bg-white border border-[rgba(10,22,40,0.1)] rounded-none"
            >
                {!confirmed ? (
                    <>
                        <DialogHeader>
                            <div className="overline mb-2">
                                <span className="gold-rule" />
                                {service?.tag}
                            </div>
                            <DialogTitle className="font-serif-display font-light text-2xl md:text-3xl leading-tight text-ink">
                                {service?.label}
                            </DialogTitle>
                            <DialogDescription className="text-ink/60">
                                Tell me a little about your context. I'll confirm your booking within
                                24 hours.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={handleSubmit}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4"
                            data-testid="booking-form"
                        >
                            <div className="md:col-span-1">
                                <Label htmlFor="bk-name" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                    Name *
                                </Label>
                                <Input
                                    data-testid="booking-name"
                                    id="bk-name"
                                    value={form.name}
                                    onChange={handleChange("name")}
                                    required
                                    className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                />
                            </div>
                            <div className="md:col-span-1">
                                <Label htmlFor="bk-email" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                    Email *
                                </Label>
                                <Input
                                    data-testid="booking-email"
                                    id="bk-email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange("email")}
                                    required
                                    className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                />
                            </div>
                            <div className="md:col-span-1">
                                <Label htmlFor="bk-company" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                    Company
                                </Label>
                                <Input
                                    data-testid="booking-company"
                                    id="bk-company"
                                    value={form.company}
                                    onChange={handleChange("company")}
                                    className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                />
                            </div>
                            <div className="md:col-span-1">
                                <Label htmlFor="bk-role" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                    Current role
                                </Label>
                                <Input
                                    data-testid="booking-role"
                                    id="bk-role"
                                    value={form.role}
                                    onChange={handleChange("role")}
                                    className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <Label htmlFor="bk-challenge" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                    Key challenge or goal *
                                </Label>
                                <Textarea
                                    data-testid="booking-challenge"
                                    id="bk-challenge"
                                    rows={4}
                                    value={form.challenge}
                                    onChange={handleChange("challenge")}
                                    required
                                    className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                    placeholder="A short note on what you'd like to work on."
                                />
                            </div>
                            <div className="md:col-span-2">
                                <Label htmlFor="bk-referral" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                    How did you find me?
                                </Label>
                                <Input
                                    data-testid="booking-referral"
                                    id="bk-referral"
                                    value={form.referral}
                                    onChange={handleChange("referral")}
                                    className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                    placeholder="LinkedIn, referral, search..."
                                />
                            </div>

                            <DialogFooter className="md:col-span-2 mt-2 flex sm:justify-between items-center gap-4">
                                <div className="text-xs text-ink/50">
                                    Payment & calendar confirmation sent after booking is accepted.
                                </div>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    data-testid="booking-submit"
                                    className="inline-flex items-center justify-center gap-2 bg-[#0A1628] text-white px-7 py-3 text-sm tracking-wide hover:bg-[#C9A84C] hover:text-[#0A1628] transition-colors disabled:opacity-60"
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" /> Sending
                                        </>
                                    ) : (
                                        <>Request Booking</>
                                    )}
                                </button>
                            </DialogFooter>
                        </form>
                    </>
                ) : (
                    <div
                        data-testid="booking-confirmation"
                        className="py-10 text-center flex flex-col items-center"
                    >
                        <div className="w-12 h-12 rounded-full border border-[#C9A84C] flex items-center justify-center text-[#C9A84C]">
                            <Check className="w-5 h-5" />
                        </div>
                        <h3 className="mt-6 font-serif-display text-2xl text-ink">
                            Thank you — request received.
                        </h3>
                        <p className="mt-3 text-ink/65 max-w-md">
                            I'll review your note personally and confirm your booking within 24
                            hours. You'll receive a calendar invite and payment link by email.
                        </p>
                        <button
                            data-testid="booking-close"
                            onClick={() => onOpenChange(false)}
                            className="mt-8 text-sm link-gold"
                        >
                            Close
                        </button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}

export default function Services() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [activeService, setActiveService] = useState(null);

    const openDialog = (svc) => {
        setActiveService(svc);
        setDialogOpen(true);
    };

    return (
        <section
            id="services"
            data-testid="services-section"
            className="bg-[#0A1628] text-white py-24 md:py-32 relative overflow-hidden"
        >
            <div className="absolute inset-0 paper-texture-dark opacity-60 pointer-events-none" />
            <div className="relative max-w-7xl mx-auto px-6 md:px-12">
                <div className="max-w-3xl">
                    <div className="overline mb-6">
                        <span className="gold-rule" />
                        Work With Me
                    </div>
                    <h2
                        data-testid="services-heading"
                        className="font-serif-display font-light text-4xl md:text-5xl lg:text-6xl leading-tight text-white"
                    >
                        Accelerate your product outcomes.{" "}
                        <span className="italic text-[#C9A84C]">
                            Work with someone who has done it.
                        </span>
                    </h2>
                    <p className="mt-6 text-slate-300 max-w-2xl leading-relaxed">
                        Three focused engagements for founders, product leaders and mid-career PMs
                        — from a sharp one-off sprint to ongoing executive mentoring.
                    </p>
                </div>

                <div className="mt-16 grid md:grid-cols-3 gap-0 border-t border-l border-[rgba(255,255,255,0.1)]">
                    {SERVICES.map((svc) => (
                        <div
                            key={svc.id}
                            data-testid={`service-card-${svc.id}`}
                            className={`relative border-r border-b border-[rgba(255,255,255,0.1)] p-8 md:p-10 flex flex-col ${
                                svc.featured ? "bg-[#142238]" : "bg-transparent"
                            }`}
                        >
                            {svc.featured && (
                                <span className="absolute top-0 right-0 bg-[#C9A84C] text-[#0A1628] text-[10px] uppercase tracking-[0.2em] px-3 py-1 font-semibold">
                                    Most popular
                                </span>
                            )}
                            <div className="text-[11px] tracking-[0.22em] uppercase text-[#C9A84C] font-medium">
                                {svc.tag}
                            </div>
                            <h3 className="mt-4 font-serif-display text-2xl md:text-3xl text-white leading-tight">
                                {svc.label}
                            </h3>
                            <div className="mt-2 text-sm text-slate-400">{svc.subtitle}</div>
                            <p className="mt-5 text-slate-300 text-sm leading-relaxed min-h-[64px]">
                                {svc.audience}
                            </p>

                            <div className="mt-6 flex items-baseline gap-2">
                                <span
                                    data-testid={`service-price-${svc.id}`}
                                    className="font-serif-display text-4xl md:text-5xl text-white font-light"
                                >
                                    {svc.price}
                                </span>
                                <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    {svc.priceMeta}
                                </span>
                            </div>

                            <ul className="mt-6 space-y-2.5 border-t border-[rgba(255,255,255,0.08)] pt-6">
                                {svc.includes.map((i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 text-sm text-slate-300"
                                    >
                                        <Check className="w-3.5 h-3.5 text-[#C9A84C] mt-0.5 shrink-0" />
                                        <span>{i}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                data-testid={`service-cta-${svc.id}`}
                                onClick={() => openDialog(svc)}
                                className={`mt-8 group inline-flex items-center justify-between gap-2 px-5 py-3.5 text-sm tracking-wide transition-colors ${
                                    svc.featured
                                        ? "bg-[#C9A84C] text-[#0A1628] hover:bg-[#B3933E]"
                                        : "border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A1628]"
                                }`}
                            >
                                <span>{svc.cta}</span>
                                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </button>
                        </div>
                    ))}
                </div>

                <p className="mt-10 text-sm text-slate-400 max-w-2xl">
                    Not sure which one fits?{" "}
                    <button
                        data-testid="services-contact-link"
                        onClick={() => {
                            const el = document.getElementById("contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="link-gold"
                    >
                        Send me a note
                    </button>{" "}
                    and we'll find the right format together.
                </p>
            </div>

            <BookingDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                service={activeService}
            />
        </section>
    );
}
