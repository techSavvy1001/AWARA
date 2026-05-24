"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="rounded-[2rem] border border-ink/10 bg-white p-6 shadow-[0_24px_100px_rgba(7,9,15,0.12)]"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input
          required
          className="rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 py-4 outline-none focus:border-coral"
          placeholder="Name"
        />
        <input
          required
          className="rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 py-4 outline-none focus:border-coral"
          placeholder="Phone or email"
        />
        <input
          className="rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 py-4 outline-none focus:border-coral"
          placeholder="Destination"
        />
        <input
          className="rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 py-4 outline-none focus:border-coral"
          placeholder="Travel month"
        />
      </div>
      <textarea
        className="mt-4 min-h-40 w-full rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 py-4 outline-none focus:border-coral"
        placeholder="What kind of trip should this become?"
      />
      <button
        type="submit"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-black text-mist transition hover:bg-coral"
      >
        Send trip brief <Send size={16} />
      </button>
      {sent && (
        <p className="mt-4 rounded-2xl bg-teal/15 px-4 py-3 text-sm font-bold text-ink">
          Trip brief captured. Connect this form to a CRM or email API when you are ready for leads.
        </p>
      )}
    </form>
  );
}
