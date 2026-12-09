"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import {
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui/FormControls";

interface RequestErrors {
  topic?: string;
  name?: string;
  email?: string;
  details?: string;
}

export function SupportRequestForm() {
  const [topic, setTopic] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<RequestErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: RequestErrors = {};

    if (!topic) {
      nextErrors.topic = "Please select a support topic.";
    }
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!details.trim()) {
      nextErrors.details = "Please describe your request.";
    }

    setErrors(nextErrors);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedRef(null);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, name, email, details }),
      });
      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error || "Unable to submit support request.");
        setSubmittedRef(null);
        return;
      }

      setSubmittedRef(result.reference);
      setTopic("");
      setName("");
      setEmail("");
      setDetails("");
    } catch {
      setSubmitError("Network error. Please try again.");
      setSubmittedRef(null);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="ae-form"
    >
      {submittedRef && (
        <Alert variant="success" title="Support request received">
          Your reference is <strong>{submittedRef}</strong>. Use it to{" "}
          <Link href={`/support/track?reference=${encodeURIComponent(submittedRef)}`}>
            track your request
          </Link>.
        </Alert>
      )}
      {submitError && (
        <Alert variant="error" title="Could not submit request">
          {submitError}
        </Alert>
      )}

      <FormField id="support-topic" label="Support Topic" error={errors.topic}>
        <Select
          id="support-topic"

          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          hasError={Boolean(errors.topic)}
        >
          <option value="">Select a topic...</option>
          <option value="account-access">Account &amp; Access</option>
          <option value="general-enquiry">General Enquiries</option>
          <option value="technical">Technical Assistance</option>
        </Select>
      </FormField>

      <FormField id="support-name" label="Full Name" error={errors.name}>
        <Input
          id="support-name"

          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          hasError={Boolean(errors.name)}
          placeholder="Your name"
          autoComplete="name"
        />
      </FormField>

      <FormField id="support-email" label="Email Address" error={errors.email}>
        <Input
          id="support-email"

          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          hasError={Boolean(errors.email)}
          placeholder="you@example.com"
          autoComplete="email"
        />
      </FormField>

      <FormField
        id="support-details"
        label="Request Details"
        hint="Do not include sensitive personal or confidential information in this demo."
        error={errors.details}
      >
        <Textarea
          id="support-details"

          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          hasError={Boolean(errors.details)}
          placeholder="Describe how we can help..."
        />
      </FormField>

      <p className="ae-quiet">See our <Link href="/privacy">privacy information</Link>.</p>
      <div className="ae-actions">
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit support request"}
        </Button>
      </div>
    </form>
  );
}
