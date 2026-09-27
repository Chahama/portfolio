// To add a source code button, set: links: { repo: "https://github.com/Chahama/..." }
// (and `demo: "https://..."` inside `links` for a "Live demo" button).

export type FlowStage = {
  label: string;
  detail: string;
};

export type Project = {
  id: string;
  title: string;
  /** Used where space is tight, e.g. the skills page. */
  shortTitle: string;
  period?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  domains?: string[];
  /** Short left-to-right flow that explains how the system works. */
  flow: { caption: string; stages: FlowStage[] };
  links?: { repo?: string; demo?: string };
};

export const projects: Project[] = [
  {
    id: "cloud-deployment-platform",
    title: "Automated cloud deployment platform",
    shortTitle: "Cloud deployment platform",
    period: "March 2026",
    summary:
      "An application that takes code from a Git repository to a running Kubernetes deployment without manual steps.",
    highlights: [
      "Automates the path from a Git push to a deployment on Kubernetes.",
      "Architecture based on REST APIs and event-driven communication with Kafka.",
      "Services are packaged as Docker images and deployed to the cluster.",
    ],
    stack: ["Node.js", "Kafka", "Docker", "Kubernetes", "REST APIs", "Git"],
    flow: {
      caption: "How a change travels through the platform",
      stages: [
        { label: "Git push", detail: "Git" },
        { label: "REST API", detail: "Node.js" },
        { label: "Event bus", detail: "Kafka" },
        { label: "Build image", detail: "Docker" },
        { label: "Deploy", detail: "Kubernetes" },
      ],
    },
    links: {},
  },
  {
    id: "freelance-platform",
    title: "Freelancer and client matching platform",
    shortTitle: "Freelance platform",
    summary:
      "A web platform where clients post missions and freelancers apply, with recommendations powered by machine learning.",
    highlights: [
      "Profile management for freelancers and clients.",
      "Mission posting and application management.",
      "Recommendation system based on AI and machine learning to match freelancers with missions.",
    ],
    stack: ["Angular", "Spring Boot", "PostgreSQL", "Python"],
    domains: ["Machine Learning"],
    flow: {
      caption: "What happens between a new mission and a hire",
      stages: [
        { label: "Mission posted", detail: "Angular" },
        { label: "Stored by the API", detail: "Spring Boot, PostgreSQL" },
        { label: "Matches recommended", detail: "Python ML" },
        { label: "Applications managed", detail: "Angular" },
      ],
    },
    links: {},
  },
];
