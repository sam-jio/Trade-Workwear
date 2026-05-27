"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";

type ContactFormProps = {
  heading: string;
  needLabel: string;
};

const whenOptions = [
  { value: "asap", label: "ASAP" },
  { value: "this-month", label: "This month" },
  { value: "exploring", label: "Just exploring" },
];

export function ContactForm({ heading, needLabel }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [when, setWhen] = useState("asap");

  if (submitted) {
    return (
      <div className="max-w-[35rem] mx-auto py-12">
        <h3 className="type-h3 text-ink">Locked in.</h3>
        <p className="type-body-lg text-slate mt-6">
          We&rsquo;ll come back to you within one business day.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const entries = Object.fromEntries(data);
    // Stubbed backend. Wire to CRM / endpoint in a later session.
    console.log("Get in touch submission:", entries);
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-[35rem] mx-auto">
      <h3 className="type-h3 text-ink mb-12">{heading}</h3>
      <div className="flex flex-col gap-6">
        <Field name="name" label="Your name" required />
        <Field name="business" label="Business name" required />
        <Field name="email" type="email" label="Email" required />
        <Field name="phone" type="tel" label="Phone (optional)" />
        <Field name="need" label={needLabel} as="textarea" rows={4} required />
        <Segmented
          name="when"
          label="How soon do you need it?"
          options={whenOptions}
          value={when}
          onChange={setWhen}
        />
      </div>
      <div className="mt-12 flex flex-col items-start gap-6">
        <Button variant="primary" type="submit">
          Send it through
        </Button>
        <p className="type-body-sm text-slate">
          We&rsquo;ll come back to you within one business day. Faster if
          it&rsquo;s urgent - flag it and we&rsquo;ll move.
        </p>
      </div>
    </form>
  );
}
