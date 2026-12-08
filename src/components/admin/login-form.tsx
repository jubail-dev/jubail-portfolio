
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { adminLoginSchema } from "@/lib/schemas";
import { login } from "@/lib/api/auth";
import { getApiErrorMessage } from "@/lib/api/client";
import { storeToken } from "@/lib/auth";
import { Button } from "@/components/shared/button";
import { FormField } from "@/components/shared/form-field";
import { TextInput } from "@/components/shared/fields";
import { notify } from "@/components/shared/toast";

type LoginValues = z.infer<typeof adminLoginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  const rootError = form.formState.errors.root?.message;

  async function handleSubmit(values: LoginValues) {
    try {
      const token = await login(values.email, values.password);

      storeToken(token);
      notify.success("Welcome back!");
      router.replace("/admin/dashboard");
    } catch (error) {
      const message = getApiErrorMessage(error);

      form.setError("root", { message });
      notify.error(message);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-16 sm:px-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-2">
        <section className="relative hidden flex-col justify-between border-r border-border bg-surface-elevated p-10 lg:flex">
          <Link href="/" className="text-xl font-bold tracking-wider text-foreground">
            JUBAIL<span className="text-primary">.</span>
          </Link>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Private Access
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground">
              Portfolio management,
              <span className="block text-primary">
                behind one secure door.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-foreground-muted">
              Sign in with the owner account to manage projects, messages, and
              website content. Public visitors never see this area.
            </p>
          </div>

          <p className="text-xs text-foreground-muted">
            Authorized owner access only.
          </p>
        </section>

        <section className="p-8 sm:p-10">
          <div className="mb-9">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Admin Login
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Welcome back<span className="text-primary">.</span>
            </h1>
            <p className="mt-3 text-sm text-foreground-muted">
              Use the owner credentials configured on the server.
            </p>
          </div>

          <form
            method="post"
            noValidate
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-6"
          >
            <FormField
              label="Email Address"
              htmlFor="email"
              required
              error={form.formState.errors.email?.message}
            >
              <div className="relative">
                <Mail
                  size={17}
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-foreground-muted"
                />
                <TextInput
                  id="email"
                  type="email"
                  autoComplete="username"
                  placeholder="owner@example.com"
                  className="pl-11"
                  invalid={Boolean(form.formState.errors.email)}
                  aria-describedby={
                    form.formState.errors.email ? "email-error" : undefined
                  }
                  {...form.register("email")}
                />
              </div>
            </FormField>

            <FormField
              label="Password"
              htmlFor="password"
              required
              error={form.formState.errors.password?.message}
            >
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-foreground-muted"
                />
                <TextInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Your password"
                  className="pr-12 pl-11"
                  invalid={Boolean(form.formState.errors.password)}
                  aria-describedby={
                    form.formState.errors.password
                      ? "password-error"
                      : undefined
                  }
                  {...form.register("password")}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1.5 text-foreground-muted transition-colors hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </FormField>

            {rootError ? (
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive-soft px-4 py-3 text-sm text-destructive"
              >
                {rootError}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full"
            >
              {form.formState.isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-primary-strong"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
        </section>
      </div>
    </main>
  );
}
