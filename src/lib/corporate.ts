import type { IconName } from "@/components/ui/Icon";

export const services: Array<{
  id: string;
  title: string;
  description: string;
  icon: IconName;
  includes: string[];
}> = [
  {
    id: "corporate-management", title: "Corporate Management", icon: "building",
    description: "Bring structure to business administration, internal coordination and everyday decisions.",
    includes: ["Business administration", "Organisational coordination", "Administrative documentation"],
  },
  {
    id: "workforce-management", title: "Workforce Management", icon: "people",
    description: "Give teams clear roles, consistent personnel processes and dependable administrative support.",
    includes: ["Personnel administration", "Workforce support", "Employee process coordination"],
  },
  {
    id: "business-operations", title: "Business Operations", icon: "layers",
    description: "Organise the processes, reporting and resources that keep day-to-day work moving.",
    includes: ["Operational coordination", "Process organisation", "Internal reporting and resource support"],
  },
  {
    id: "recruitment", title: "Recruitment & Talent Acquisition", icon: "case",
    description: "Coordinate hiring from vacancy planning and candidate screening to interview scheduling and onboarding handoff.",
    includes: ["Vacancy and candidate coordination", "Screening and interviews", "Onboarding handoff"],
  },
  {
    id: "documentation", title: "Compliance & Documentation", icon: "shield",
    description: "Maintain clear corporate records and formal documentation for internal processes and approved compliance activities.",
    includes: ["Corporate records", "Compliance administration", "Formal documentation"],
  },
  {
    id: "programme-coordination", title: "Project & Programme Coordination", icon: "grid",
    description: "Keep approved projects organised with clear plans, progress reporting and administrative support.",
    includes: ["Project planning", "Progress reporting", "Programme administration"],
  },
  {
    id: "enterprise-support", title: "Enterprise Support & Development", icon: "globe",
    description: "Help enterprises and growth initiatives organise the people, systems and routines they need to operate.",
    includes: ["Enterprise coordination", "Growth programme support", "Operational planning"],
  },
];

export const contactEmail = "admin@auspxexpress.com";
