"use client";

import { useState } from "react";
import { Mail, Phone, Send, MapPin, MessageCircle } from "lucide-react";

const CONTACT_EMAIL = "mdsakibhasanankon@gmail.com";
const CONTACT_PHONE = "01953604890";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `BLOODLINE Contact Message from ${form.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand">
            <MessageCircle size={14} />
            Get in Touch
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Contact <span className="text-brand">Us</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            Have questions or need assistance? We are here to help. Reach out to
            the BLOODLINE team.
          </p>
        </div>

        <div className="grid gap-8 overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative overflow-hidden bg-[#171B25] p-8 text-white sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />

            <div className="relative">
              <h3 className="text-2xl font-bold">Let's talk.</h3>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Your feedback and questions matter to us. Get in touch through
                any of the following channels.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F28BA5]">
                    <Phone size={21} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/50">
                      Phone Number
                    </p>
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      className="mt-2 block text-sm font-semibold transition hover:text-[#F28BA5]"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F28BA5]">
                    <Mail size={21} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white/50">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="mt-2 block break-all text-sm font-semibold transition hover:text-[#F28BA5]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F28BA5]">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/50">
                      Location
                    </p>
                    <p className="mt-2 text-sm font-semibold">
                      Khulna, Bangladesh
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold">Every drop matters.</p>
                <p className="mt-2 text-xs leading-6 text-white/50">
                  Together, we can make a difference and save lives through the
                  power of blood donation.
                </p>
              </div>
            </div>
          </div>

          <div className="p-7 sm:p-10 lg:p-12">
            <h3 className="text-xl font-bold text-foreground">
              Send us a message
            </h3>

            <p className="mt-2 text-sm text-muted">
              Fill out the form below and get in touch with us.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  maxLength={2000}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <button
                type="submit"
                className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold"
              >
                Send Message
                <Send size={17} />
              </button>

              <p className="text-center text-xs leading-5 text-muted">
                Submitting this form will open your default email application.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
