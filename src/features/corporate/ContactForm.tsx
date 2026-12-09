"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { FormField, Input, Select, Textarea } from "@/components/ui/FormControls";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: data.get("subject"),
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        setStatus("error");
        setErrorMessage(result.error || "Unable to submit enquiry.");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => {
        if (status === "error") setStatus("idle");
      }}
      className="ae-form"
    >
      <FormField id="contact-topic" label="Enquiry topic">
        <Select id="contact-topic" name="subject" defaultValue="" required>
          <option value="" disabled>Select a topic</option>
          <option>Corporate services</option>
          <option>Enterprise support</option>
          <option>Recruitment</option>
          <option>General enquiry</option>
        </Select>
      </FormField>
      <FormField id="contact-name" label="Full name">
        <Input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120} />
      </FormField>
      <FormField id="contact-email" label="Email address">
        <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </FormField>
      <FormField id="contact-message" label="Enquiry">
        <Textarea id="contact-message" name="message" rows={4} required maxLength={3000} />
      </FormField>
      <p className="ae-quiet">See our <Link href="/privacy">privacy information</Link>.</p>
      <div className="ae-actions">
        <Button type="submit" variant="primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Send enquiry"}
        </Button>
      </div>
      <div aria-live="polite">
        {status === "success" && (
          <Alert variant="success" title="Enquiry received">
            Thank you. Your enquiry has been saved and our team will respond shortly.
          </Alert>
        )}
        {status === "error" && (
          <Alert variant="error" title="Could not send enquiry">
            {errorMessage}
          </Alert>
        )}
      </div>
    </form>
  );
}
