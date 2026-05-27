"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";

const spendOptions = [
  { value: "<10k", label: "<$10k" },
  { value: "10-30k", label: "$10–30k" },
  { value: "30-100k", label: "$30–100k" },
  { value: "100k+", label: "$100k+" },
];

export function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const businessRef = useRef<HTMLInputElement | null>(null);
  const spendRef = useRef<HTMLSelectElement | null>(null);

  useEffect(() => {
    const applyFocusForHash = () => {
      const hash = window.location.hash;
      if (hash === "#application-plus") {
        spendRef.current?.focus({ preventScroll: true });
      } else if (hash === "#application") {
        businessRef.current?.focus({ preventScroll: true });
      }
    };

    // Defer the initial focus until after the layout settles so smooth-scroll has finished.
    const timer = window.setTimeout(applyFocusForHash, 600);
    window.addEventListener("hashchange", applyFocusForHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", applyFocusForHash);
    };
  }, []);

  if (submitted) {
    return (
      <div className="max-w-[35rem] mx-auto py-12">
        <h3 className="type-h3 text-ink">Application received.</h3>
        <p className="type-body-lg text-slate mt-6">
          We&rsquo;ll review it within one business day. If it&rsquo;s a fit,
          an account manager will call to walk through next steps.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const entries = Object.fromEntries(data);
    // Stubbed backend. Wire to CRM / endpoint in a later session.
    console.log("Trade Account application:", entries);
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-[35rem] mx-auto"
      id="application-form"
    >
      <div className="flex flex-col gap-6">
        <Field
          ref={businessRef}
          name="business"
          label="Business name"
          required
        />
        <Field name="name" label="Your name" required />
        <Field name="role" label="Role" required />
        <Field name="email" type="email" label="Email" required />
        <Field name="phone" type="tel" label="Phone" required />
        <Field
          ref={spendRef}
          name="spend"
          label="Roughly how much do you spend on workwear per year?"
          as="select"
          required
          placeholderOption="Select a range"
          options={spendOptions}
        />
        <Field
          name="industries"
          label="What industries does your business operate in?"
          required
          placeholder="e.g. construction, hospitality, logistics"
        />
        <Field
          name="notes"
          label="Anything else we should know? (optional)"
          as="textarea"
          rows={4}
        />
      </div>
      <div className="mt-12 flex flex-col items-start gap-6">
        <Button variant="primary" type="submit">
          Apply now
        </Button>
        <p className="type-body-sm text-slate">
          We&rsquo;ll review your application within one business day. If
          it&rsquo;s a fit, an account manager will call to walk through next
          steps. If it&rsquo;s not, we&rsquo;ll let you know - and you can
          still order from us anytime through the shop.
        </p>
      </div>
    </form>
  );
}
