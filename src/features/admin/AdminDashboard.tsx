"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { FormField, Input, Select, Textarea } from "@/components/ui/FormControls";

interface VacancyRow {
  id: number;
  title: string;
  department: string;
  location: string;
  workType: string;
  published: boolean;
}

interface ApplicationRow {
  id: number;
  reference: string;
  applicantName: string;
  applicantEmail: string;
  areaOfInterest: string;
  experienceLevel: string;
  workPreference: string;
  status: string;
}

const STATUS_OPTIONS = [
  "submitted",
  "Under review",
  "Interview scheduled",
  "Shortlisted",
  "Closed",
];

export function AdminDashboard({ initialAuthenticated }: { initialAuthenticated: boolean }) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [vacancies, setVacancies] = useState<VacancyRow[]>([]);
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [savingVacancy, setSavingVacancy] = useState(false);
  const [vacancyMessage, setVacancyMessage] = useState("");
  const [vacancyError, setVacancyError] = useState("");

  useEffect(() => {
    if (!authenticated) return;
    let active = true;

    Promise.all([
      fetch("/api/careers/vacancies?all=1").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/careers/applications").then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([vacData, appData]) => {
        if (!active) return;
        if (vacData?.vacancies) setVacancies(vacData.vacancies);
        if (appData?.applications) setApplications(appData.applications);
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });

    return () => {
      active = false;
    };
  }, [authenticated]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoggingIn(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Sign-in failed.");
        return;
      }
      setAuthenticated(true);
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setVacancies([]);
    setApplications([]);
  }

  async function handleCreateVacancy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setVacancyMessage("");
    setVacancyError("");
    setSavingVacancy(true);

    try {
      const res = await fetch("/api/careers/vacancies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: data.get("title"),
          department: data.get("department"),
          location: data.get("location"),
          workType: data.get("workType"),
          description: data.get("description"),
          published: data.get("published") === "on",
        }),
      });

      const result = await res.json();
      if (!res.ok) {
        setVacancyError(result.error || "Unable to save job listing.");
        return;
      }

      if (result.vacancy) {
        setVacancies((prev) => [result.vacancy, ...prev]);
      }
      form.reset();
      setVacancyMessage("Vacancy saved.");
    } catch {
      setVacancyError("Network error. Please try again.");
    } finally {
      setSavingVacancy(false);
    }
  }

  async function toggleVacancyPublished(id: number, published: boolean) {
    setVacancies((prev) =>
      prev.map((item) => (item.id === id ? { ...item, published } : item))
    );
    await fetch("/api/careers/vacancies", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published }),
    });
  }

  async function updateApplicationStatus(id: number, status: string) {
    setApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    await fetch("/api/careers/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  }

  if (!authenticated) {
    return (
      <Card>
        <CardTitle>Admin sign in</CardTitle>
        <CardDescription>
          Sign in to manage job listings and review submitted applications.
        </CardDescription>
        <form onSubmit={handleLogin} className="ae-form ae-narrow">
          <FormField id="admin-username" label="Username">
            <Input id="admin-username" name="username" type="text" required autoComplete="username" />
          </FormField>
          <FormField id="admin-password" label="Password">
            <Input id="admin-password" name="password" type="password" required autoComplete="current-password" />
          </FormField>
          {loginError && (
            <Alert variant="error" title="Sign-in failed">
              {loginError}
            </Alert>
          )}
          <div className="ae-actions">
            <Button type="submit" disabled={loggingIn}>
              {loggingIn ? "Signing in..." : "Sign in"}
            </Button>
          </div>
        </form>
      </Card>
    );
  }

  return (
    <div className="ae-stack">
      <div className="ae-card-heading">
        <p className="ae-quiet">Signed in as admin</p>
        <Button type="button" variant="outline" onClick={handleLogout}>
          Sign out
        </Button>
      </div>

      <Card>
        <CardTitle>Post a job listing</CardTitle>
        <form onSubmit={handleCreateVacancy} className="ae-form">
          <div className="ae-two-up">
            <FormField id="vac-title" label="Role title">
              <Input id="vac-title" name="title" type="text" required placeholder="Operations Coordinator" />
            </FormField>
            <FormField id="vac-dept" label="Department">
              <Input id="vac-dept" name="department" type="text" required placeholder="Corporate Operations" />
            </FormField>
          </div>
          <div className="ae-two-up">
            <FormField id="vac-location" label="Location">
              <Input id="vac-location" name="location" type="text" required placeholder="Lagos" />
            </FormField>
            <FormField id="vac-type" label="Work type">
              <Select id="vac-type" name="workType" defaultValue="On-site" required>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </Select>
            </FormField>
          </div>
          <FormField id="vac-desc" label="Role summary">
            <Textarea id="vac-desc" name="description" rows={3} required />
          </FormField>
          <label className="ae-check">
            <input type="checkbox" name="published" defaultChecked />
            <span>Publish immediately on /careers</span>
          </label>
          {vacancyMessage && (
            <Alert variant="success" title={vacancyMessage}>
              It is now available in the listings below.
            </Alert>
          )}
          {vacancyError && (
            <Alert variant="error" title="Could not save job listing">
              {vacancyError}
            </Alert>
          )}
          <div className="ae-actions">
            <Button type="submit" disabled={savingVacancy}>
              {savingVacancy ? "Saving..." : "Save job listing"}
            </Button>
          </div>
        </form>
      </Card>

      <Card>
        <CardTitle>Job listings ({vacancies.length})</CardTitle>
        {loadingData ? (
          <p className="ae-quiet">Loading listings...</p>
        ) : vacancies.length === 0 ? (
          <p className="ae-quiet">No job listings yet.</p>
        ) : (
          <ul className="ae-review-list">
            {vacancies.map((vac) => (
              <li key={vac.id}>
                <div>
                  <strong>{vac.title}</strong>
                  <br />
                  <span>
                    {vac.department} &middot; {vac.location} ({vac.workType})
                  </span>
                </div>
                <div className="ae-actions">
                  <Badge variant={vac.published ? "blue" : "neutral"}>
                    {vac.published ? "Published" : "Draft"}
                  </Badge>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => toggleVacancyPublished(vac.id, !vac.published)}
                  >
                    {vac.published ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <CardTitle>Job applications ({applications.length})</CardTitle>
        {loadingData ? (
          <p className="ae-quiet">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="ae-quiet">No applications submitted yet.</p>
        ) : (
          <ul className="ae-review-list">
            {applications.map((app) => (
              <li key={app.id}>
                <div>
                  <strong>{app.applicantName}</strong>{" "}
                  <span className="ae-quiet">({app.reference})</span>
                  <br />
                  <span>
                    {app.applicantEmail} &middot; {app.areaOfInterest} &middot; {app.experienceLevel} ({app.workPreference})
                  </span>
                </div>
                <div className="ae-actions">
                  <Select
                    id={`admin-app-${app.id}`}
                    aria-label={`Status for ${app.applicantName}`}
                    value={app.status}
                    onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
