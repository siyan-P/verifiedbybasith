"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { categories } from "@/content/landing";
import type { EnquiryResult, FieldErrors } from "@/lib/enquiries/validation";

type FieldName = "name" | "phone" | "intent" | "preferredBrand" | "category" | "message";
type FieldProps = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

function Field({ name, label, errors, children }: {
  name: FieldName; label: string; errors: FieldErrors;
  children: (props: FieldProps) => ReactNode;
}) {
  const id = `enquiry-${name}`;
  const message = errors[name]?.[0];
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-invalid": message ? true : undefined, "aria-describedby": message ? `${id}-error` : undefined })}
      {message && <small id={`${id}-error`}>{message}</small>}
    </div>
  );
}

const failed = "We couldn’t submit your enquiry. Please try again or use an available contact channel.";

export function EnquiryForm({ enabled, intents }: { enabled: boolean; intents: { value: string; label: string }[] }) {
  const [category, setCategory] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const sending = useRef(false);
  const status = useRef<HTMLParagraphElement>(null);
  const errors = result?.success === false ? result.fieldErrors ?? {} : {};

  useEffect(() => {
    const prefill = (event: Event) => {
      const id: unknown = (event as CustomEvent).detail;
      if (typeof id === "string" && categories.some(item => item.id === id)) setCategory(id);
    };
    window.addEventListener("category-interest", prefill);
    return () => window.removeEventListener("category-interest", prefill);
  }, []);

  useEffect(() => {
    if (result) status.current?.focus({ preventScroll: true });
  }, [result]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setPending(true);
    setResult(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), consent: data.has("consent"), source: "landing" }),
        signal: AbortSignal.timeout(15000),
      });
      const body: EnquiryResult = await response.json();
      if (response.ok && body.success === true && body.referenceId) {
        form.reset();
        setCategory("");
        setResult(body);
      } else {
        setResult(body.success === false ? body : { success: false, message: failed });
      }
    } catch {
      setResult({ success: false, message: failed });
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <form className="enquiry-form" aria-label="Vehicle enquiry" aria-describedby={enabled ? undefined : "form-availability"} method="post" action="/api/enquiries" onSubmit={onSubmit}>
      <div className="form-grid">
        <Field name="intent" label="I’m interested in" errors={errors}>{props => (
          <select {...props} name="intent" defaultValue="buy" disabled={!enabled}>
            {intents.map(intent => <option key={intent.value} value={intent.value}>{intent.label}</option>)}
          </select>
        )}</Field>
        <Field name="category" label="Category (optional)" errors={errors}>{props => (
          <select {...props} name="category" value={category} onChange={event => setCategory(event.target.value)}>
            <option value="">Any category</option>
            {categories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        )}</Field>
        <Field name="name" label="Full name" errors={errors}>{props => (
          <input {...props} name="name" autoComplete="name" required minLength={2} maxLength={100} disabled={!enabled} />
        )}</Field>
        <Field name="phone" label="Mobile number" errors={errors}>{props => (
          <input {...props} name="phone" type="tel" autoComplete="tel" required maxLength={30} disabled={!enabled} />
        )}</Field>
      </div>
      <Field name="preferredBrand" label="Preferred brand (optional)" errors={errors}>{props => (
        <input {...props} name="preferredBrand" maxLength={80} disabled={!enabled} />
      )}</Field>
      <Field name="message" label="Message (optional)" errors={errors}>{props => (
        <textarea {...props} name="message" rows={2} maxLength={1500} disabled={!enabled} />
      )}</Field>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-consent">
        <input id="enquiry-consent" type="checkbox" name="consent" required disabled={!enabled}
          aria-describedby={errors.consent ? "enquiry-consent-error" : undefined} aria-invalid={errors.consent ? true : undefined} />
        <div>
          <label htmlFor="enquiry-consent">I agree to be contacted regarding my enquiry{enabled ? " and have read the " : "."}</label>
          {enabled && <><a href="/privacy" target="_blank" rel="noreferrer">privacy notice</a>.</>}
          {errors.consent && <p className="form-status" id="enquiry-consent-error">{errors.consent[0]}</p>}
        </div>
      </div>
      <button className="button" type="submit" disabled={!enabled || pending}>
        {pending ? "Submitting…" : "Submit enquiry"}<ArrowUpRight size={16} aria-hidden />
      </button>
      {!enabled && <p className="form-note" id="form-availability">Online enquiry submission is currently unavailable.</p>}
      <p ref={status} className="form-status" tabIndex={-1} role="status" aria-atomic="true" data-success={result?.success}>
        {result?.success ? "Thank you. Your enquiry has been received." : result?.message}
      </p>
    </form>
  );
}
