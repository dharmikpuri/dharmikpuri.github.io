"use client";

import { useState } from "react";
import { Check, Copy, FileText, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { profile, services } from "@/data/portfolio";
import { cn, scrollToId } from "@/lib/utils";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/Icons";
import DrawLine from "@/components/motion/DrawLine";
import Reveal from "@/components/motion/Reveal";
import Tag from "@/components/motion/Tag";
import SplitWords from "@/components/motion/SplitWords";
import SwapArrow from "@/components/motion/SwapArrow";

const emptyForm = { name: "", email: "", phone: "", message: "" };

/** Large link rows under the contact details; each turns ember on hover. */
const elsewhere = [
  { label: "Résumé", meta: "PDF", href: profile.resume, icon: FileText, dir: "down" as const },
  { label: "LinkedIn", meta: "Profile", href: profile.linkedin, icon: LinkedinIcon, dir: "up-right" as const },
  { label: "GitHub", meta: "@dharmikpuri", href: profile.github, icon: GithubIcon, dir: "up-right" as const },
  { label: "WhatsApp", meta: "Chat", href: profile.whatsapp, icon: WhatsappIcon, dir: "up-right" as const },
];

function Field({
  label,
  required,
  textarea,
  ...props
}: { label: string; required?: boolean; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const cls =
    "mt-2 w-full resize-none border-b border-white/20 bg-transparent pb-3 text-base text-porcelain outline-none transition-colors duration-300 placeholder:text-night-muted/60 focus:border-ember touch:min-h-11";
  return (
    <label className="block">
      <span className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">
        {label}
        {required && <span className="text-ember"> *</span>}
      </span>
      {textarea ? (
        <textarea rows={4} required={required} className={cls} {...props} />
      ) : (
        <input required={required} className={cls} {...props} />
      )}
    </label>
  );
}

const intents = ["Full-time role", "Freelance project", "Just saying hi"] as const;
type Intent = (typeof intents)[number];

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [intent, setIntent] = useState<Intent>("Full-time role");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const startProject = () => {
    setIntent("Freelance project");
    scrollToId("contact-form");
    // Focus the first field once the smooth scroll has settled.
    setTimeout(() => document.getElementById("contact-name")?.focus({ preventScroll: true }), 1200);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — please select the address instead");
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    if (!publicKey || !serviceId || !templateId) {
      toast.error("Service temporarily unavailable. Please contact me directly via email.");
      return;
    }

    setSending(true);
    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          // The enquiry type leads the message so it shows up even with the existing EmailJS template.
          message: `[${intent}] ${form.message}`,
          enquiry_type: intent,
          to_name: profile.firstName,
        },
        publicKey,
      );
      toast.success("Message sent — I'll get back to you soon.");
      setForm(emptyForm);
    } catch (error) {
      console.error("Email send error:", error);
      toast.error("Failed to send message. Please try again or use direct email.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" data-theme="dark" className="bg-night pt-12 pb-12 text-porcelain sm:pt-20 md:pt-32 md:pb-16">
      <div className="shell">
        <Tag className="text-night-muted!">Contact</Tag>
        <h2 className="h-display mt-6 max-w-5xl text-[clamp(3rem,8vw,7.5rem)]">
          <SplitWords text="Let's build something great." accent={["great."]} />
        </h2>

        {/* Two ways to work together */}
        <div className="mt-10 grid gap-4 sm:mt-14 md:mt-20 lg:grid-cols-12">
          <Reveal className="flex flex-col rounded-2xl border border-night-line bg-night-2 p-6 md:p-8 lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">01 · Full-time</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">Join your team</h3>
            <p className="mt-3 leading-relaxed text-night-text">
              Software engineering roles, full stack and AI, on product teams building SaaS, CRM and web platforms.
            </p>
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-line-night">
                Résumé (PDF)
                <SwapArrow dir="down" size={15} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="rounded-2xl border border-ember/40 bg-night-2 p-6 md:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-ember uppercase">02 · Freelance</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">Build something with me</h3>
              </div>
              <button onClick={startProject} className="btn btn-ember">
                Start a project
                <SwapArrow />
              </button>
            </div>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-xl bg-night-line sm:grid-cols-2">
              {services.map((s, i) => (
                <li key={s.title} className="bg-night-2 p-5">
                  <p className="flex items-baseline gap-2.5 font-medium">
                    <span className="font-mono text-[11px] text-ember">0{i + 1}</span>
                    {s.title}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-night-text md:text-sm">{s.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <DrawLine className="mt-12 bg-white/25 sm:mt-16 md:mt-20" />
        <div className="grid gap-12 pt-10 sm:gap-16 sm:pt-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-night-text">
              <span className="text-porcelain">{profile.availability}</span> Whether it&apos;s a role, a project or just a
              question, I&apos;d love to hear from you.
            </p>

            <div className="mt-10">
              <p className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">Email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {/* Clicking the address copies it; the mail app is one pill over. */}
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="Copy"
                  aria-label={`Copy email address ${profile.email}`}
                  className="link-u text-left text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium tracking-[-0.02em] touch:-my-2 touch:py-2"
                >
                  {profile.email}
                </button>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-night-text transition-colors hover:border-ember hover:text-porcelain touch:min-h-11 touch:px-4"
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} className="text-ember" /> : <Copy size={13} />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-night-text transition-colors hover:border-ember hover:text-porcelain touch:min-h-11 touch:px-4"
                >
                  <Mail size={13} />
                  Mail app
                </a>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-6 text-base md:text-sm">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">Phone</dt>
                <dd className="mt-2">
                  <a href={profile.phoneHref} className="link-u touch:-mt-2 touch:-mb-5 touch:inline-block touch:pt-2 touch:pb-5">
                    {profile.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">Based in</dt>
                <dd className="mt-2">
                  {profile.location} · {profile.timezone}
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <p className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">Elsewhere</p>
              <ul className="mt-3 border-t border-night-line">
                {elsewhere.map(({ label, meta, href, icon: Icon, dir }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 border-b border-night-line py-4 text-porcelain transition-colors duration-300 hover:text-ember md:py-5"
                    >
                      <span className="text-night-muted transition-colors duration-300 group-hover:text-ember">
                        <Icon size={18} />
                      </span>
                      <span className="text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                        {label}
                      </span>
                      <span className="ml-auto font-mono text-[11px] text-night-muted">{meta}</span>
                      <SwapArrow dir={dir} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <form
              id="contact-form"
              onSubmit={onSubmit}
              className="scroll-mt-28 space-y-8 rounded-2xl border border-night-line bg-night-2 p-6 md:p-9"
            >
              <fieldset>
                <legend className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">I&apos;m reaching out about</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {intents.map((option) => (
                    <label
                      key={option}
                      className={cn(
                        "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember touch:inline-flex touch:min-h-11 touch:items-center",
                        intent === option
                          ? "border-ember bg-ember text-ink"
                          : "border-white/15 text-night-text hover:border-white/40 hover:text-porcelain",
                      )}
                    >
                      <input
                        type="radio"
                        name="intent"
                        value={option}
                        checked={intent === option}
                        onChange={() => setIntent(option)}
                        className="sr-only"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="contact-name" label="Name" name="name" required value={form.name} onChange={onChange} autoComplete="name" />
                <Field label="Email" name="email" type="email" required value={form.email} onChange={onChange} autoComplete="email" />
              </div>
              <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={onChange} autoComplete="tel" />
              <Field
                label="Message"
                name="message"
                textarea
                required
                value={form.message}
                onChange={onChange}
                placeholder={
                  intent === "Freelance project"
                    ? "What are you building? Scope, timeline and budget help…"
                    : intent === "Full-time role"
                      ? "Tell me about the role and the team…"
                      : "Tell me about your project or inquiry…"
                }
              />
              <button
                type="submit"
                disabled={sending}
                className="btn btn-ember w-full disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
              >
                {sending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <SwapArrow />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
