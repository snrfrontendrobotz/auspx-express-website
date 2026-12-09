import type { IconName } from "@/components/ui/Icon";

interface Portal {
  slug: string;
  title: string;
  audience: string;
  copy: string;
  icon: IconName;
  preview?: string;
}

export const portals: Portal[] = [
  { slug: "recruitment", title: "Recruitment Portal", audience: "Applicants", copy: "Find opportunities, explore the application process and preview the applicant dashboard.", icon: "case", preview: "/careers" },
  { slug: "support", title: "Support Centre", audience: "Visitors, applicants, clients and staff", copy: "Find help, preview a support request and look up a sample ticket.", icon: "help", preview: "/support" },
  { slug: "recruitment-staff", title: "Recruitment Staff Portal", audience: "Authorised recruitment staff", copy: "Manage vacancies, review applications, coordinate interviews and record hiring decisions.", icon: "people" },
  { slug: "employee", title: "Employee Portal", audience: "Employees and authorised managers", copy: "Find employee notices, manage your profile and access approved documents and requests.", icon: "people" },
  { slug: "verification", title: "Employee Verification", audience: "Public verifiers and authorised staff", copy: "Request limited confirmation of approved employment details.", icon: "shield" },
  { slug: "documents", title: "Document Management", audience: "Authorised staff and management", copy: "Organise corporate records and manage access to business documents.", icon: "file" },
  { slug: "reporting", title: "Reporting System", audience: "Employees, administrators and management", copy: "Submit, route and review business reports for approval.", icon: "chart" },
  { slug: "management", title: "Management Dashboard", audience: "Executives and authorised managers", copy: "Review operational information, key metrics and approvals in one place.", icon: "grid" },
  { slug: "clients", title: "Client Portal", audience: "Approved clients and account teams", copy: "View service requests and documents, and keep track of updates from your account team.", icon: "building" },
];
