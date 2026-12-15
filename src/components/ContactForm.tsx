"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-line bg-white p-8 md:p-10">
        <p className="font-display text-2xl text-ink">Thank you</p>
        <p className="mt-3 text-ink-soft">
          Your message has been captured locally for this preview. Connect a
          mail or CRM endpoint to enable live delivery.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-line bg-white p-6 md:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Full name</span>
          <input
            required
            name="name"
            className="w-full border border-line bg-paper px-3 py-3 outline-none transition focus:border-teal"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Organization</span>
          <input
            name="organization"
            className="w-full border border-line bg-paper px-3 py-3 outline-none transition focus:border-teal"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Email</span>
          <input
            required
            type="email"
            name="email"
            className="w-full border border-line bg-paper px-3 py-3 outline-none transition focus:border-teal"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block font-medium text-ink">Interest</span>
          <select
            name="interest"
            className="w-full border border-line bg-paper px-3 py-3 outline-none transition focus:border-teal"
            defaultValue="partnership"
          >
            <option value="partnership">Strategic partnership</option>
            <option value="investment">Investment inquiry</option>
            <option value="project">Project collaboration</option>
            <option value="general">General inquiry</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block text-sm">
        <span className="mb-2 block font-medium text-ink">Message</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full border border-line bg-paper px-3 py-3 outline-none transition focus:border-teal"
        />
      </label>
      <button type="submit" className="btn-primary mt-6">
        Send message
      </button>
    </form>
  );
}
