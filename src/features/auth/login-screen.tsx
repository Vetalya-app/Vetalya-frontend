"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Brand } from "@/components/layout/app-shell";
import { demoCredentials } from "@/lib/auth/demo-session";
import {
  authenticationHref,
  workspaceDestination,
} from "@/lib/auth/workspace-destination";
import { FormField } from "@/components/ui/form-field";
import { useWorkspace } from "@/providers/workspace-provider";

export function LoginScreen({ returnTo }: { returnTo?: string }) {
  const { isMock, demoStatus, startDemo } = useWorkspace();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<{ email: string; password: string }>({
    defaultValues: { email: demoCredentials.email, password: "" },
  });

  return (
    <main className="login-page" id="main-content">
      <section className="login-card">
        <Brand />
        <h1>{isMock ? "Demo sign in" : "Sign in"}</h1>
        {isMock ? (
          <>
            <p>Sign in with the fictional account below.</p>
            <dl className="demo-credentials">
              <div>
                <dt>Demo email</dt>
                <dd>
                  <code>{demoCredentials.email}</code>
                </dd>
              </div>
              <div>
                <dt>Demo password</dt>
                <dd>
                  <code>{demoCredentials.password}</code>
                </dd>
              </div>
            </dl>
            <form
              className="login-form"
              noValidate
              onSubmit={handleSubmit(({ email, password }) => {
                if (
                  email.trim().toLowerCase() !== demoCredentials.email ||
                  password !== demoCredentials.password
                ) {
                  setError("root.credentials", {
                    message:
                      "Email or password is incorrect. Use the demo account shown above.",
                  });
                  return;
                }
                const role = startDemo();
                router.replace(
                  role
                    ? workspaceDestination(returnTo, role)
                    : authenticationHref("/select-workspace", returnTo),
                );
              })}
            >
              <FormField label="Email" error={errors.email?.message}>
                {(attributes) => (
                  <input
                    {...attributes}
                    type="email"
                    autoComplete="off"
                    {...register("email", {
                      validate: (value) =>
                        z.string().email().safeParse(value.trim()).success ||
                        "Enter a valid email address.",
                    })}
                  />
                )}
              </FormField>
              <FormField label="Password" error={errors.password?.message}>
                {(attributes) => (
                  <input
                    {...attributes}
                    type="password"
                    autoComplete="off"
                    {...register("password", {
                      required: "Enter a fictional password.",
                    })}
                  />
                )}
              </FormField>
              {errors.root?.credentials?.message && (
                <p role="alert" className="field-error">
                  {errors.root.credentials.message}
                </p>
              )}
              <button type="submit" className="primary">
                Demo sign in
              </button>
            </form>
          </>
        ) : (
          <p>
            Use your organization’s configured sign-in provider to establish an
            API session.
          </p>
        )}
        {(!isMock || demoStatus === "ready") && (
          <Link href="/dashboard">Back to workspace</Link>
        )}
      </section>
    </main>
  );
}
