"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

type FormState = "idle" | "success" | "error";

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nextErrors: Record<string, string> = {};
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();

    if (!name) nextErrors.name = "Name is required.";
    if (!phone) nextErrors.phone = "Phone number is required.";
    if (!location) nextErrors.location = "Interested location is required.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setState("error");
      return;
    }

    setState("success");
    event.currentTarget.reset();
  }

  const fieldClass =
    "mt-2 w-full rounded-md border border-[#c9d3cf] bg-white px-3 py-3 text-sm text-[#102a43] focus:border-[#0f6b4f] focus:outline-none focus:ring-2 focus:ring-[#0f6b4f]/20";

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
      <div className={`grid gap-4 ${compact ? "" : "md:grid-cols-2"}`}>
        <label className="text-sm font-semibold text-[#102a43]">
          Name
          <input name="name" type="text" className={fieldClass} aria-invalid={Boolean(errors.name)} />
          {errors.name ? <span className="mt-1 block text-xs text-[#b42318]">{errors.name}</span> : null}
        </label>
        <label className="text-sm font-semibold text-[#102a43]">
          Phone number
          <input name="phone" type="tel" className={fieldClass} aria-invalid={Boolean(errors.phone)} />
          {errors.phone ? <span className="mt-1 block text-xs text-[#b42318]">{errors.phone}</span> : null}
        </label>
        <label className="text-sm font-semibold text-[#102a43]">
          Email
          <input name="email" type="email" className={fieldClass} aria-invalid={Boolean(errors.email)} />
          {errors.email ? <span className="mt-1 block text-xs text-[#b42318]">{errors.email}</span> : null}
        </label>
        <label className="text-sm font-semibold text-[#102a43]">
          Interested location
          <input name="location" type="text" placeholder="Kokapet, Tellapur, Neopolis..." className={fieldClass} aria-invalid={Boolean(errors.location)} />
          {errors.location ? <span className="mt-1 block text-xs text-[#b42318]">{errors.location}</span> : null}
        </label>
        <label className="text-sm font-semibold text-[#102a43]">
          Buy / Rent
          <select name="intent" className={fieldClass}>
            <option>Buy</option>
            <option>Rent</option>
            <option>Investment</option>
            <option>Sell</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-[#102a43]">
          Budget
          <input name="budget" type="text" placeholder="Example: Rs. 1.5 Cr" className={fieldClass} />
        </label>
        <label className={`text-sm font-semibold text-[#102a43] ${compact ? "" : "md:col-span-2"}`}>
          Message
          <textarea name="message" rows={4} className={fieldClass} placeholder="Tell us your preferred property type, timeline, or site visit needs." />
        </label>
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0f6b4f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b563f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f] focus-visible:ring-offset-2"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Request Callback
      </button>
      {state === "success" ? (
        <p className="mt-4 rounded-md bg-[#eef8f2] p-3 text-sm font-semibold text-[#0f6b4f]">
          Thank you! Our property consultant will contact you shortly.
        </p>
      ) : null}
      {state === "error" && Object.keys(errors).length === 0 ? (
        <p className="mt-4 rounded-md bg-[#fff8f7] p-3 text-sm font-semibold text-[#b42318]">
          Something went wrong. Please try again or contact us directly on WhatsApp.
        </p>
      ) : null}
    </form>
  );
}
