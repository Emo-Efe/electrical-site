"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const inputClass =
  "mt-1 w-full rounded border border-[#0F1B2D]/30 bg-white px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B9AD6]";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const params = useSearchParams();
  const product = params.get("product") ?? "";
  const items = (params.get("items") ?? "").split("|").filter(Boolean);
  const initialMessage = items.length
    ? `I would like a quotation for:\n${items.map((i) => `- ${i}`).join("\n")}\n\nSizes and quantities: `
    : product
      ? `I would like to ask about: ${product}.`
      : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [company, setCompany] = useState(""); // honeypot, left empty by real visitors
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, product, message, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded border-l-4 border-[#3B9C5A] bg-[#EEF1F5] p-5" role="status">
        <h3 className="text-lg font-semibold">Message sent</h3>
        <p className="mt-2 text-[#0F1B2D]/80">
          Thank you. We have received your enquiry and will get back to you
          using the details you gave us.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="font-medium">Your name</label>
        <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="email" className="font-medium">Email address</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="phone" className="font-medium">Phone number</label>
        <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
        <p className="mt-1 text-sm text-[#0F1B2D]/65">Please give at least an email or a phone number.</p>
      </div>
      <div>
        <label htmlFor="message" className="font-medium">What do you need?</label>
        <textarea
          id="message"
          required
          rows={items.length ? 10 : 5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Products, sizes and quantities"
          className={inputClass}
        />
      </div>

      {/* Honeypot field: hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>

      {status === "error" && (
        <p className="rounded border-l-4 border-[#E02B2B] bg-[#E02B2B]/10 p-3 text-[#7a1010]" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded bg-[#F5C400] px-6 py-3 font-semibold text-[#0F1B2D] hover:bg-[#ffd633] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1B2D]"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}