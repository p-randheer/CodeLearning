import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Mail, Linkedin, Loader2, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [submitting, setSubmitting] = useState(false);
    const [sent, setSent] = useState(false);

    const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            toast.error("Please complete all fields.");
            return;
        }
        setSubmitting(true);
        try {
            await axios.post(`${API}/contact`, form);
            setSent(true);
            setForm({ name: "", email: "", message: "" });
            toast.success("Message sent. I'll get back to you shortly.");
        } catch (err) {
            const msg =
                err?.response?.data?.detail?.[0]?.msg ||
                err?.response?.data?.detail ||
                "Could not send message. Please try again.";
            toast.error(typeof msg === "string" ? msg : "Message failed.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section
            id="contact"
            data-testid="contact-section"
            className="bg-paperAlt py-24 md:py-32 border-b border-[rgba(10,22,40,0.08)]"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-12 gap-14">
                    <div className="lg:col-span-5">
                        <div className="overline mb-6">
                            <span className="gold-rule" />
                            Contact
                        </div>
                        <h2
                            data-testid="contact-heading"
                            className="font-serif-display font-light text-4xl md:text-5xl leading-tight text-ink"
                        >
                            Let's talk about your
                            <br />
                            <span className="italic text-[#C9A84C]">next product chapter</span>.
                        </h2>
                        <p className="mt-6 text-ink/70 leading-relaxed max-w-md">
                            Whether you're steering a complex transformation, scaling a B2B SaaS
                            portfolio, or investing in your product team — I'd love to hear from
                            you.
                        </p>
                        <div className="mt-10 space-y-4">
                            <a
                                data-testid="contact-linkedin"
                                href="https://www.linkedin.com/in/randheer-ponnamkunnath-7a937012/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-ink/75 hover:text-[#C9A84C] transition-colors"
                            >
                                <span className="w-9 h-9 flex items-center justify-center border border-[rgba(10,22,40,0.15)] group-hover:border-[#C9A84C]">
                                    <Linkedin className="w-4 h-4" />
                                </span>
                                linkedin.com/in/randheer-ponnamkunnath
                            </a>
                            <div className="flex items-center gap-3 text-ink/75">
                                <span className="w-9 h-9 flex items-center justify-center border border-[rgba(10,22,40,0.15)]">
                                    <Mail className="w-4 h-4" />
                                </span>
                                p.randheer@gmail.com
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        {sent ? (
                            <div
                                data-testid="contact-confirmation"
                                className="bg-white border border-[rgba(10,22,40,0.08)] p-10 md:p-14 text-center flex flex-col items-center"
                            >
                                <div className="w-12 h-12 rounded-full border border-[#C9A84C] text-[#C9A84C] flex items-center justify-center">
                                    <Check className="w-5 h-5" />
                                </div>
                                <h3 className="mt-6 font-serif-display text-2xl text-ink">
                                    Message received.
                                </h3>
                                <p className="mt-3 text-ink/65 max-w-md">
                                    Thank you for reaching out. I read every note personally and
                                    will reply within 48 hours.
                                </p>
                                <button
                                    data-testid="contact-send-another"
                                    onClick={() => setSent(false)}
                                    className="mt-8 text-sm link-gold"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form
                                data-testid="contact-form"
                                onSubmit={onSubmit}
                                className="bg-white border border-[rgba(10,22,40,0.08)] p-8 md:p-10"
                            >
                                <div className="grid md:grid-cols-2 gap-5">
                                    <div>
                                        <Label htmlFor="c-name" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                            Name
                                        </Label>
                                        <Input
                                            id="c-name"
                                            data-testid="contact-name"
                                            value={form.name}
                                            onChange={onChange("name")}
                                            required
                                            className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="c-email" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                            Email
                                        </Label>
                                        <Input
                                            id="c-email"
                                            type="email"
                                            data-testid="contact-email"
                                            value={form.email}
                                            onChange={onChange("email")}
                                            required
                                            className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                        />
                                    </div>
                                </div>
                                <div className="mt-5">
                                    <Label htmlFor="c-message" className="text-xs uppercase tracking-[0.18em] text-ink/60">
                                        Message
                                    </Label>
                                    <Textarea
                                        id="c-message"
                                        data-testid="contact-message"
                                        rows={6}
                                        value={form.message}
                                        onChange={onChange("message")}
                                        required
                                        className="mt-1 rounded-none border-[rgba(10,22,40,0.15)] focus-visible:ring-[#C9A84C]"
                                        placeholder="A short note about your context and what you'd like to explore."
                                    />
                                </div>
                                <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
                                    <div className="text-xs text-ink/50 max-w-sm">
                                        I'll only use your details to respond to your message.
                                    </div>
                                    <button
                                        data-testid="contact-submit"
                                        type="submit"
                                        disabled={submitting}
                                        className="inline-flex items-center gap-2 bg-[#0A1628] text-white px-7 py-3 text-sm tracking-wide hover:bg-[#C9A84C] hover:text-[#0A1628] transition-colors disabled:opacity-60"
                                    >
                                        {submitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" /> Sending
                                            </>
                                        ) : (
                                            <>Send Message</>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
