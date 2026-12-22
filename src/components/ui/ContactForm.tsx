"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";

type FormStatus = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorText, setErrorText] = useState("");

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Message from ${name.trim() || "emmaineden.com"}`,
    );
    const body = encodeURIComponent(
      [message.trim(), email.trim() ? `\n\nReply to: ${email.trim()}` : ""]
        .join("")
        .trim(),
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Silently ignore honeypot hits
    if (website.trim().length > 0) {
      setStatus("sent");
      return;
    }

    if (!name.trim()) {
      setStatus("error");
      setErrorText("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorText("Please enter a valid email address.");
      return;
    }

    if (message.trim().length < 5) {
      setStatus("error");
      setErrorText("Please write a short message before sending.");
      return;
    }

    setStatus("sending");
    setErrorText("");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${siteConfig.formSubmitToken}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          signal: controller.signal,
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            _subject: `Message from ${name.trim()} (emmaineden.com)`,
            _replyto: email.trim(),
            _template: "table",
          }),
        },
      );

      const data = (await response.json()) as {
        success?: string | boolean;
        message?: string;
      };

      const ok =
        response.ok && (data.success === true || data.success === "true");

      if (!ok) {
        setStatus("error");
        setErrorText(
          "I couldn't send that right now. You can email me directly below.",
        );
        return;
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText(
        "That took too long to send. You can email me directly below.",
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  const inputClass =
    "w-full rounded-2xl border-2 border-light-green bg-white px-4 py-3 text-[15px] text-dark-green outline-none transition-colors placeholder:text-dark-green/45 focus:border-teal normal-case";

  if (status === "sent") {
    return (
      <div className="flex max-w-[560px] flex-col items-start gap-4 rounded-2xl border-2 border-light-green p-6">
        <p className="text-dark-green">
          Thank you for writing. Your message is on its way to my inbox.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="eie-link min-h-[44px] cursor-pointer text-[14px] font-medium text-pomegranate underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-[560px] flex-col gap-5"
      noValidate
    >
      {/* Hidden honeypot for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-name" className="text-[14px] text-dark-green">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
          placeholder="Your name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-[14px] text-dark-green">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={200}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-[14px] text-dark-green"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-y`}
          placeholder="Write your message here"
        />
      </div>

      {status === "error" && (
        <div role="alert" className="flex flex-col gap-2 text-[14px]">
          <p className="text-pomegranate">{errorText}</p>
          <a
            href={buildMailtoHref()}
            className="eie-link inline-flex min-h-[44px] items-center text-dark-green underline underline-offset-4"
          >
            Open this message in your email app
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-6 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-pomegranate px-7 text-[15px] font-medium text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        <a
          href={`mailto:${siteConfig.email}`}
          className="eie-link inline-flex min-h-[44px] items-center text-[13px] text-dark-green/80 underline underline-offset-4 normal-case"
        >
          {siteConfig.email}
        </a>
      </div>
    </form>
  );
}
