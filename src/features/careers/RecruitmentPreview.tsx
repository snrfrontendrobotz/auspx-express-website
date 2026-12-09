"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardDescription } from "@/components/ui/Card";
import { FormField, Select } from "@/components/ui/FormControls";

const stages = ["Vacancies", "Applications", "Interviews", "Decisions"];
const STATUS_OPTIONS = ["submitted", "Under review", "Interview scheduled", "Shortlisted"];

interface ApplicationRow {
  id: number;
  reference: string;
  applicantName: string;
  areaOfInterest: string;
  status: string;
}

const stageCopy: Record<string, { title: string; copy: string }> = {
  Vacancies: { title: "Operations Assistant", copy: "Sample vacancy · Corporate operations · Draft for review" },
  Interviews: { title: "Interviews", copy: "Scheduled interviews will appear here once candidates move to the interview stage." },
  Decisions: { title: "No hiring decisions recorded", copy: "This view will show the decision and onboarding handoff for approved applicants." },
};

export function RecruitmentPreview() {
  const [stage, setStage] = useState("Applications");
  const [statusFilter, setStatusFilter] = useState("");
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/careers/applications")
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.applications)) {
          setApplications(data.applications);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function updateStatus(id: number, nextStatus: string) {
    setApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    await fetch("/api/careers/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    });
  }

  const visible = applications.filter(
    (applicant) => !statusFilter || applicant.status === statusFilter
  );
  const current = stageCopy[stage];

  return (
    <div className="ae-stack">
      <div className="ae-actions" aria-label="Recruitment workspaces">
        {stages.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={stage === name}
            className={"ae-btn ae-btn-md " + (stage === name ? "ae-btn-primary" : "ae-btn-outline")}
            onClick={() => setStage(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {stage === "Applications" ? (
        <Card>
          <h2 className="ae-panel-title">Applications</h2>
          <div className="ae-narrow">
            <FormField id="review-status" label="Filter by status">
              <Select
                id="review-status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="">All statuses</option>
                {STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </FormField>
          </div>
          {loading ? (
            <p className="ae-quiet">Loading applications...</p>
          ) : visible.length === 0 ? (
            <p className="ae-quiet">No applications found.</p>
          ) : (
            <ul className="ae-review-list" aria-live="polite">
              {visible.map(({ id, reference, applicantName, areaOfInterest, status }) => (
                <li key={id}>
                  <div>
                    <strong>{applicantName}</strong>{" "}
                    <span className="ae-quiet">({reference})</span>
                    <br />
                    <span>{areaOfInterest}</span>
                  </div>
                  <div className="ae-actions">
                    <Badge variant="blue">{status}</Badge>
                    <Select
                      id={`status-${id}`}
                      aria-label={`Update status for ${applicantName}`}
                      value={status}
                      onChange={(event) => updateStatus(id, event.target.value)}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </Select>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ) : (
        <Card>
          <h2 className="ae-panel-title">{stage}</h2>
          <p className="ae-card-title">{current?.title}</p>
          <CardDescription>{current?.copy}</CardDescription>
        </Card>
      )}
    </div>
  );
}
