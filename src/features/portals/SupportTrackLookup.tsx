"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { FormField, Input } from "@/components/ui/FormControls";

interface TicketRecord {
  reference: string;
  topic: string;
  status: string;
  updatedAt: string;
}

export function SupportTrackLookup() {
  const [reference, setReference] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TicketRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = reference.trim().toUpperCase();

    if (!normalized) {
      setError("Please enter a reference number.");
      setResult(null);
      setNotFound(false);
      return;
    }

    setError(undefined);
    setLoading(true);
    setNotFound(false);

    try {
      const response = await fetch(
        `/api/support?reference=${encodeURIComponent(normalized)}`
      );
      if (response.status === 404) {
        setResult(null);
        setNotFound(true);
        return;
      }
      const data = await response.json();
      if (!response.ok || !data.ticket) {
        setError(data.error || "Unable to look up reference.");
        setResult(null);
        return;
      }
      setResult(data.ticket);
    } catch {
      setError("Network error. Please try again.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="ae-form"
      >
        <FormField
          id="track-reference"
          label="Reference Number"
          hint="Enter the reference number you received when submitting your request (e.g. SUP-A1B2C3)."
          error={error}
        >
          <Input
            id="track-reference"

            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            hasError={Boolean(error)}
            placeholder="SUP-DEMO-101"
          />
        </FormField>

        <div className="ae-actions">
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? "Looking up..." : "Look up reference"}
          </Button>
        </div>
      </form>

      {result && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--space-2)" }}>
            <CardTitle>{result.reference}</CardTitle>
            <Badge variant="blue">{result.status}</Badge>
          </div>
          <CardDescription>
            Topic: {result.topic} &middot; Updated{" "}
            {new Date(result.updatedAt).toLocaleDateString()}
          </CardDescription>
        </Card>
      )}

      {notFound && (
        <Alert variant="warning" title="No Sample Match">
          No sample request matched that reference. Try{" "}
          <strong>SUP-DEMO-101</strong>, <strong>SUP-DEMO-102</strong>, or{" "}
          <strong>SUP-DEMO-103</strong>.
        </Alert>
      )}
    </div>
  );
}
