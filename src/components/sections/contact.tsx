"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

import { contactMessageSchema } from "@/lib/schemas";
import { apiRequest, getApiErrorMessage } from "@/lib/api/client";
import type {
  ContactMessageInput,
  PublicProfile,
} from "@/lib/types";

import { notify } from "@/components/shared/toast";
import { Button } from "@/components/shared/button";
import { FormField } from "@/components/shared/form-field";
import {
  TextInput,
  TextareaInput,
} from "@/components/shared/fields";

export default function Contact({
  profile,
}: {
  profile: PublicProfile | null;
}) {
  const form = useForm<ContactMessageInput>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactMessageInput) {
    try {
      await apiRequest("/api/contact", {
        method: "POST",
        body: values,
      });

      notify.success("Your message was sent successfully.");
      form.reset();
    } catch (error) {
      const message = getApiErrorMessage(error);

      form.setError("root", { message });
      notify.error(message);
    }
  }

  const email = profile?.email;
  const phone = profile?.phoneNumber;
  const whatsapp = profile?.whatsappNumber;

  const rootError = form.formState.errors.root?.message;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-ink px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 border-b border-line pb-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />

            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent-bright">
              Get In Touch
            </p>
          </div>

          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-charcoal sm:text-5xl lg:text-7xl">
            Have an idea?
            <br />
            <span className="font-serif font-normal italic text-accent-bright">
              Let&apos;s make it happen.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
            Whether you have a project in mind, a collaboration opportunity,
            or simply want to connect, I&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left: Contact Information */}
          <div className="flex flex-col">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent-bright">
                <Sparkles size={21} strokeWidth={1.6} />
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
                Let&apos;s start a conversation.
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                I&apos;m always open to discussing new projects, creative ideas
                and opportunities to contribute to something meaningful.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="mt-10 space-y-3">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:border-accent/40 hover:shadow-sm sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent-bright">
                      <Mail size={19} />
                    </span>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        Email
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                        {email}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-bright"
                  />
                </a>
              ) : null}

              {phone ? (
                <a
                  href={`tel:${phone}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:border-accent/40 hover:shadow-sm sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent-bright">
                      <Phone size={19} />
                    </span>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        Phone
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                        {phone}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-bright"
                  />
                </a>
              ) : null}

              {whatsapp ? (
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:border-accent/40 hover:shadow-sm sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent-bright">
                      <MessageSquare size={19} />
                    </span>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                        WhatsApp
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                        {whatsapp}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-bright"
                  />
                </a>
              ) : null}

              {!email && !phone && !whatsapp ? (
                <p className="rounded-xl border border-line bg-surface p-5 text-sm leading-7 text-muted">
                  Contact information will be available here soon. You can
                  still send a message using the contact form.
                </p>
              ) : null}
            </div>

            <div className="mt-auto hidden border-t border-line pt-8 lg:mt-12 lg:block">
              <p className="text-xs leading-6 text-muted">
                Have something in mind? Feel free to reach out.
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-[0_20px_60px_-45px_rgba(29,41,36,0.25)] sm:p-9 lg:p-10">
            <div className="mb-8 flex items-start justify-between gap-4 border-b border-line pb-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-bright">
                  Send a Message
                </p>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
                  Tell me about it.
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  Fill in the details below and I&apos;ll get back to you.
                </p>
              </div>

              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent sm:flex">
                <Send size={19} />
              </span>
            </div>

            <form
              noValidate
              onSubmit={form.handleSubmit(onSubmit)}
              className="
                [&_input]:!bg-white
                [&_input]:!text-[#1d2924]
                [&_input]:!caret-[#16835f]
                [&_input]:!opacity-100
                [&_input::placeholder]:!text-[#85877f]
                [&_input:focus]:!border-[#16835f]
                [&_textarea]:!bg-white
                [&_textarea]:!text-[#1d2924]
                [&_textarea]:!caret-[#16835f]
                [&_textarea]:!opacity-100
                [&_textarea::placeholder]:!text-[#85877f]
                [&_textarea:focus]:!border-[#16835f]
              "
            >
              {/* Name and Email */}
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  label="Full Name"
                  htmlFor="contact-name"
                  required
                  error={form.formState.errors.fullName?.message}
                >
                  <TextInput
                    id="contact-name"
                    autoComplete="name"
                    placeholder="Your full name"
                    invalid={Boolean(form.formState.errors.fullName)}
                    {...form.register("fullName")}
                  />
                </FormField>

                <FormField
                  label="Email Address"
                  htmlFor="contact-email"
                  required
                  error={form.formState.errors.email?.message}
                >
                  <TextInput
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    invalid={Boolean(form.formState.errors.email)}
                    {...form.register("email")}
                  />
                </FormField>
              </div>

              {/* Subject */}
              <div className="mt-6">
                <FormField
                  label="Subject"
                  htmlFor="contact-subject"
                  required
                  error={form.formState.errors.subject?.message}
                >
                  <TextInput
                    id="contact-subject"
                    placeholder="What is this regarding?"
                    invalid={Boolean(form.formState.errors.subject)}
                    {...form.register("subject")}
                  />
                </FormField>
              </div>

              {/* Message */}
              <div className="mt-6">
                <FormField
                  label="Message"
                  htmlFor="contact-message"
                  required
                  error={form.formState.errors.message?.message}
                >
                  <TextareaInput
                    id="contact-message"
                    rows={6}
                    placeholder="Tell me a little about your idea, project or opportunity..."
                    invalid={Boolean(form.formState.errors.message)}
                    {...form.register("message")}
                  />
                </FormField>
              </div>

              {/* Honeypot: spam protection */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="contact-website">
                  Website
                </label>

                <input
                  id="contact-website"
                  tabIndex={-1}
                  autoComplete="off"
                  {...form.register("website")}
                />
              </div>

              {/* Submission Error */}
              {rootError ? (
                <p
                  role="alert"
                  className="mt-6 rounded-lg border border-red-500/25 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  {rootError}
                </p>
              ) : null}

              {/* Submit Button */}
              <div className="mt-8">
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {form.formState.isSubmitting
                    ? "Sending..."
                    : "Send Message"}

                  {!form.formState.isSubmitting ? (
                    <ArrowUpRight size={17} />
                  ) : null}
                </Button>
              </div>

              <p className="mt-5 text-xs leading-6 text-muted">
                Your information will only be used to respond to your
                message.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}