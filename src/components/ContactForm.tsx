"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock3, Layers3, Mail, MessageSquare, Send, UserRound } from "lucide-react";
import { STUDIO_IDENTITY } from "@/data/PortfolioData";

const projectTypes = ["Social creatives", "Brand identity", "Marketing collateral"];
const timelines = ["2-4 weeks", "1-2 months", "Flexible"];

type ContactFormState = {
  name: string;
  email: string;
  brief: string;
};

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [timeline, setTimeline] = useState(timelines[1]);
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    brief: "",
  });
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const updateField =
    (field: keyof ContactFormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = `Design brief from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project lane: ${projectType}`,
      `Timeline: ${timeline}`,
      "",
      "Brief:",
      form.brief,
    ].join("\n");

    window.location.href = `mailto:${STUDIO_IDENTITY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const handleButtonMouse = (event: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    setButtonPos({ x: x * 0.22, y: y * 0.22 });
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-black/10 bg-[#f6f2e9] px-4 py-20 text-[#141414] md:px-10 md:py-28">
      <div className="ambient-ribbon animate-ribbon left-[-16%] top-24 h-24 w-[58%] opacity-80" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="text-[10px] font-black uppercase tracking-[0.24em] text-[#bd9b57]">
            Contact
          </span>
          <h2 className="text-balance mt-4 text-4xl font-black uppercase leading-none md:text-6xl">
            Bring a brief into focus.
          </h2>
          <p className="text-pretty mt-5 text-sm font-semibold leading-7 text-[#555650]">
            Share the campaign, platform, audience, required formats, and the visual direction the creative should follow.
          </p>

          <div className="mt-8 space-y-3">
            <Signal label="Availability" value={STUDIO_IDENTITY.availability} />
            <Signal label="Email" value={STUDIO_IDENTITY.email} />
            <Signal label="Phone" value={STUDIO_IDENTITY.phone} />
            <Signal label="Fit" value={`${projectType} / ${timeline}`} />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="chromatic-border relative overflow-hidden rounded-lg bg-[#fffdf8] shadow-xl shadow-black/8">
            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#fffdf8] p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.82, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    className="grid size-14 place-items-center rounded-lg bg-[#141414] text-white"
                  >
                    <Check size={24} strokeWidth={2.5} aria-hidden="true" />
                  </motion.div>
                  <h3 className="mt-5 text-xl font-black uppercase">Mail draft opened</h3>
                  <p className="mt-2 max-w-sm text-sm font-semibold leading-6 text-[#62635d]">
                    Your email app should open with the brief details. Send the email there to finish the request.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6 p-5 md:p-8">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FieldShell
                  label="Name"
                  active={focusedField === "name"}
                  icon={<UserRound size={16} aria-hidden="true" />}
                >
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={updateField("name")}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className="h-12 w-full bg-transparent text-sm font-semibold text-[#141414] outline-none placeholder:text-[#aaa99f]"
                    placeholder="Your name"
                  />
                </FieldShell>

                <FieldShell
                  label="Email"
                  active={focusedField === "email"}
                  icon={<Mail size={16} aria-hidden="true" />}
                >
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={updateField("email")}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className="h-12 w-full bg-transparent text-sm font-semibold text-[#141414] outline-none placeholder:text-[#aaa99f]"
                    placeholder="you@studio.com"
                  />
                </FieldShell>
              </div>

              <ChoiceGroup
                label="Project lane"
                icon={<Layers3 size={16} aria-hidden="true" />}
                options={projectTypes}
                value={projectType}
                onChange={setProjectType}
              />

              <ChoiceGroup
                label="Timeline"
                icon={<Clock3 size={16} aria-hidden="true" />}
                options={timelines}
                value={timeline}
                onChange={setTimeline}
              />

              <FieldShell
                label="Brief"
                active={focusedField === "brief"}
                icon={<MessageSquare size={16} aria-hidden="true" />}
              >
                <textarea
                  required
                  rows={5}
                  value={form.brief}
                  onChange={updateField("brief")}
                  onFocus={() => setFocusedField("brief")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full resize-none bg-transparent py-3 text-sm font-semibold leading-7 text-[#141414] outline-none placeholder:text-[#aaa99f]"
                  placeholder="Creative type, platform, audience, timeline, sizes, references, and brand guidelines."
                />
              </FieldShell>

              <motion.button
                ref={buttonRef}
                onMouseMove={handleButtonMouse}
                onMouseLeave={() => setButtonPos({ x: 0, y: 0 })}
                animate={{ x: buttonPos.x, y: buttonPos.y }}
                transition={{ type: "spring", stiffness: 170, damping: 16, mass: 0.55 }}
                type="submit"
                className="magnetic-button inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#141414] text-xs font-black uppercase tracking-[0.14em] text-white shadow-lg shadow-black/15 transition-colors hover:bg-[#2a2a2a]"
              >
                Send Brief
                <Send size={16} aria-hidden="true" />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChoiceGroup({
  label,
  icon,
  options,
  value,
  onChange,
}: {
  label: string;
  icon: React.ReactNode;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="rounded-lg border border-black/10 bg-[#f6f2e9] p-3">
      <div className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#777870]">
        {icon}
        {label}
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`h-11 rounded-lg text-[10px] font-black uppercase tracking-[0.12em] transition-colors ${
              value === option ? "bg-[#141414] text-white" : "bg-[#fffdf8] text-[#62635d] hover:text-[#141414]"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function FieldShell({
  label,
  active,
  icon,
  children,
}: {
  label: string;
  active: boolean;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label
      className={`block rounded-lg border bg-[#f6f2e9] px-4 py-3 transition-colors ${
        active ? "border-[#141414]" : "border-black/10"
      }`}
    >
      <span className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#777870]">
        {icon}
        {label}
      </span>
      {children}
    </label>
  );
}

function Signal({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-surface rounded-lg p-4">
      <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#8b8c84]">{label}</p>
      <p className="mt-2 text-sm font-black uppercase leading-tight text-[#141414]">{value}</p>
    </div>
  );
}
