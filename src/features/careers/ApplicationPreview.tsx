"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { FormField, Input, Select } from "@/components/ui/FormControls";

const steps = ["Details", "Review", "Complete"];

export function ApplicationPreview() {
  const [step, setStep] = useState(0);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [experience, setExperience] = useState("");
  const [workPreference, setWorkPreference] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function goTo(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function handleReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    goTo(1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/careers/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicantName,
          applicantEmail,
          areaOfInterest: interest,
          experienceLevel: experience,
          workPreference,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error || "Unable to submit application.");
        return;
      }

      setReference(result.reference);
      goTo(2);
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="ae-stack">
      <ol className="ae-steps" aria-label="Application steps">
        {steps.map((name, index) => (
          <li key={name} aria-current={step === index ? "step" : undefined}>
            {name}
          </li>
        ))}
      </ol>
      <h2 ref={heading} tabIndex={-1} className="ae-panel-title">
        {steps[step]}
      </h2>
      {step === 0 && (
        <form className="ae-form" onSubmit={handleReview}>
          <FormField id="career-name" label="Full name">
            <Input
              id="career-name"
              type="text"
              value={applicantName}
              onChange={(event) => setApplicantName(event.target.value)}
              autoComplete="name"
              required
              maxLength={120}
            />
          </FormField>
          <FormField id="career-email" label="Email address">
            <Input
              id="career-email"
              type="email"
              value={applicantEmail}
              onChange={(event) => setApplicantEmail(event.target.value)}
              autoComplete="email"
              required
              maxLength={254}
            />
          </FormField>
          <FormField id="career-interest" label="Area of interest">
            <Select
              id="career-interest"
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
              required
            >
              <option value="">Choose an area</option>
              <option>Corporate administration</option>
              <option>Recruitment and workforce</option>
              <option>Business operations</option>
              <option>Enterprise support</option>
            </Select>
          </FormField>
          <FormField id="career-experience" label="Experience level">
            <Select
              id="career-experience"
              value={experience}
              onChange={(event) => setExperience(event.target.value)}
              required
            >
              <option value="">Choose an experience level</option>
              <option>Entry level</option>
              <option>Mid-level</option>
              <option>Senior level</option>
            </Select>
          </FormField>
          <FormField id="career-work" label="Work preference">
            <Select
              id="career-work"
              value={workPreference}
              onChange={(event) => setWorkPreference(event.target.value)}
              required
            >
              <option value="">Choose a work preference</option>
              <option>On-site</option>
              <option>Hybrid</option>
              <option>Remote</option>
            </Select>
          </FormField>
          <div className="ae-actions">
            <Button type="submit">Review application</Button>
          </div>
        </form>
      )}
      {step === 1 && (
        <form className="ae-form" onSubmit={handleSubmit}>
          <dl className="ae-facts">
            <dt>Applicant</dt>
            <dd>{applicantName}</dd>
            <dt>Email</dt>
            <dd>{applicantEmail}</dd>
            <dt>Area of interest</dt>
            <dd>{interest}</dd>
            <dt>Experience</dt>
            <dd>{experience}</dd>
            <dt>Work preference</dt>
            <dd>{workPreference}</dd>
          </dl>
          <label className="ae-check">
            <input type="checkbox" required />
            <span>
              I have read the <Link href="/privacy">privacy information</Link>.
            </span>
          </label>
          {submitError && (
            <Alert variant="error" title="Could not submit application">
              {submitError}
            </Alert>
          )}
          <div className="ae-actions">
            <Button type="button" variant="outline" onClick={() => goTo(0)} disabled={submitting}>
              Edit details
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit application"}
            </Button>
          </div>
        </form>
      )}
      {step === 2 && (
        <div className="ae-stack">
          <Alert variant="success" title="Application submitted">
            Your application reference is <strong>{reference}</strong>.
          </Alert>
          <p className="ae-card-description">
            Your application has been saved. Visit the applicant dashboard to view your status.
          </p>
          <div className="ae-actions">
            <Link
              href={reference ? `/careers/applicant?reference=${encodeURIComponent(reference)}` : "/careers/applicant"}
              className="ae-btn ae-btn-primary ae-btn-md"
            >
              Open applicant dashboard
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
