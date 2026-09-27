"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactLimits,
  contactSchema,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact-schema";

type Status =
  { state: "idle" } | { state: "sent"; email: string } | { state: "error"; message: string };

type FieldProps = {
  id: keyof ContactInput;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {hint ? <span className="font-normal text-muted-foreground"> {hint}</span> : null}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [honeypot, setHoneypot] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const messageLength = watch("message")?.length ?? 0;

  const onSubmit = async (values: ContactInput) => {
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && data?.ok) {
        setStatus({ state: "sent", email: values.email });
        reset();
        return;
      }
      setStatus({
        state: "error",
        message:
          data && !data.ok
            ? data.error
            : `The message couldn't be sent. Try again, or email me at ${fallbackEmail}.`,
      });
    } catch {
      setStatus({
        state: "error",
        message: `The message couldn't be sent because the connection failed. Check your connection and try again, or email me at ${fallbackEmail}.`,
      });
    }
  };

  const describedBy = (field: keyof ContactInput, extra?: string) =>
    [errors[field] ? `${field}-error` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            {...register("email")}
          />
        </Field>
      </div>

      <Field id="subject" label="Subject" hint="(optional)" error={errors.subject?.message}>
        <Input
          id="subject"
          placeholder="PFE internship at your company"
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={describedBy("subject")}
          {...register("subject")}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message?.message}>
        <Textarea
          id="message"
          rows={7}
          placeholder="What is the role or project, and when does it start?"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message", "message-count")}
          {...register("message")}
        />
        <p id="message-count" className="text-right text-xs text-muted-foreground">
          {messageLength.toLocaleString("en-US")} /{" "}
          {contactLimits.messageMax.toLocaleString("en-US")} characters
        </p>
      </Field>

      {/* Spam trap: hidden from people and assistive tech, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting} className="sm:w-auto">
          {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>

        <div role="status" aria-live="polite" className="text-[0.9375rem]">
          {status.state === "sent" ? (
            <p className="flex items-start gap-2 text-foreground">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>Message sent. I&apos;ll reply to {status.email}.</span>
            </p>
          ) : null}
        </div>
      </div>

      {status.state === "error" ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/5 p-3 text-[0.9375rem]"
        >
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
          <span>{status.message}</span>
        </p>
      ) : null}
    </form>
  );
}
