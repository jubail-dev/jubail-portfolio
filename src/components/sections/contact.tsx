"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
import type { ContactMessageInput, PublicProfile } from "@/lib/types";

import { AnimatedText, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { notify } from "@/components/shared/toast";
import { Button } from "@/components/shared/button";
import { FormField } from "@/components/shared/form-field";
import { TextInput, TextareaInput } from "@/components/shared/fields";

export default function Contact({
  profile,
}: {
  profile: PublicProfile | null;
}) {
  const reduceMotion = useReducedMotion();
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

  const contactMethods = [
    email
      ? {
          label: "Email",
          value: email,
          href: `mailto:${email}`,
          icon: Mail,
          external: false,
        }
      : null,
    phone
      ? {
          label: "Phone",
          value: phone,
          href: `tel:${phone}`,
          icon: Phone,
          external: false,
        }
      : null,
    whatsapp
      ? {
          label: "WhatsApp",
          value: whatsapp,
          href: `https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`,
          icon: MessageSquare,
          external: true,
        }
      : null,
  ].filter(
    (
      method,
    ): method is {
      label: string;
      value: string;
      href: string;
      icon: typeof Mail;
      external: boolean;
    } => method !== null,
  );

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-surface-warm px-5 py-24 sm:px-8 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="section-header mb-16 border-b border-border pb-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <p className="eyebrow">Get In Touch</p>
          </div>

          <h2 className="display-heading max-w-3xl text-4xl text-foreground sm:text-5xl lg:text-7xl">
            <AnimatedText text="Have an idea?" />
            <br />
            <AnimatedText
              text="Let's make it happen."
              delay={0.1}
              className="font-serif font-normal italic text-primary"
            />
          </h2>

          <p className="text-pretty mt-6 max-w-xl text-sm leading-7 text-foreground-muted sm:text-base">
            Whether you have a project in mind, a collaboration opportunity,
            or simply want to connect, I&apos;d love to hear from you.
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="flex flex-col">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-primary">
                <Sparkles size={21} strokeWidth={1.6} />
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Let&apos;s start a conversation.
              </h3>

              <p className="text-pretty mt-3 max-w-md text-sm leading-7 text-foreground-muted">
                I&apos;m always open to discussing new projects, creative ideas
                and opportunities to contribute to something meaningful.
              </p>
            </div>

            <div className="mt-10 space-y-3">
              {contactMethods.map((method) => {
                const Icon = method.icon;

                return (
                  <a
                    key={method.label}
                    href={method.href}
                    {...(method.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    data-cursor-label={method.label}
                    className="group flex items-center justify-between gap-4 rounded-card border border-border bg-surface p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-soft sm:p-5"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-primary">
                        <Icon size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="eyebrow block">{method.label}</span>
                        <span className="mt-1 block truncate text-sm font-semibold text-foreground">
                          {method.value}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-foreground-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary-strong"
                    />
                  </a>
                );
              })}

              {contactMethods.length === 0 ? (
                <p className="rounded-card border border-border bg-surface p-5 text-sm leading-7 text-foreground-muted">
                  Contact information will be available here soon. You can
                  still send a message using the contact form.
                </p>
              ) : null}
            </div>

            <div className="mt-auto hidden border-t border-border pt-8 lg:mt-12 lg:block">
              <p className="text-xs leading-6 text-foreground-muted">
                Have something in mind? Feel free to reach out.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.12}
            className="rounded-card border border-border bg-surface p-6 shadow-soft sm:p-9 lg:p-10"
          >
            <div className="mb-8 flex items-start justify-between gap-4 border-b border-border pb-6">
              <div>
                <p className="eyebrow">Send a Message</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Tell me about it.
                </h3>
                <p className="mt-2 text-sm leading-6 text-foreground-muted">
                  Fill in the details below and I&apos;ll get back to you.
                </p>
              </div>

              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-primary sm:flex">
                <Send size={19} />
              </span>
            </div>

            <form
              noValidate
              onSubmit={form.handleSubmit(onSubmit)}
              className="[&_input]:!bg-surface [&_input]:!text-foreground [&_input]:!caret-primary [&_input]:!opacity-100 [&_input::placeholder]:!text-foreground-muted [&_input:focus]:!border-primary [&_textarea]:!bg-surface [&_textarea]:!text-foreground [&_textarea]:!caret-primary [&_textarea]:!opacity-100 [&_textarea::placeholder]:!text-foreground-muted [&_textarea:focus]:!border-primary"
            >
              <Stagger className="grid gap-6 sm:grid-cols-2">
                <StaggerItem>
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
                </StaggerItem>

                <StaggerItem>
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
                </StaggerItem>

                <StaggerItem className="sm:col-span-2">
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
                </StaggerItem>

                <StaggerItem className="sm:col-span-2">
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
                </StaggerItem>
              </Stagger>

              {/* Honeypot: spam protection */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  tabIndex={-1}
                  autoComplete="off"
                  {...form.register("website")}
                />
              </div>

              <AnimatePresence initial={false}>
                {rootError ? (
                  <motion.p
                    key={rootError}
                    role="alert"
                    initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 rounded-lg border border-destructive/25 bg-destructive-soft px-4 py-3 text-sm leading-6 text-destructive"
                  >
                    {rootError}
                  </motion.p>
                ) : null}
              </AnimatePresence>

              <div className="mt-8">
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="w-full active:scale-[0.98] sm:w-auto"
                >
                  {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                  {!form.formState.isSubmitting ? (
                    <ArrowUpRight size={17} />
                  ) : null}
                </Button>
              </div>

              <p className="mt-5 text-xs leading-6 text-foreground-muted">
                Your information will only be used to respond to your
                message.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
