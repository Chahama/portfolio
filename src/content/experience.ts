export type Experience = {
  id: string;
  /** What the work was about; shown as the entry title. */
  title: string;
  company: string;
  kind: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Areas of expertise the work demonstrates; used to link skills to evidence. */
  domains?: string[];
};

export const experiences: Experience[] = [
  {
    id: "talys",
    title: "MLOps platform for automatic invoice reading",
    company: "TALYS",
    kind: "Summer internship",
    period: "Summer 2026",
    summary:
      "Designed a platform that reads invoices automatically and keeps its models observable in production.",
    highlights: [
      "Designed the MLOps platform end to end, from invoice intake to model monitoring.",
      "Integrated a computer vision and OCR pipeline with workflow orchestration in Airflow and model tracking in MLflow.",
      "Implemented a human-in-the-loop step so people can validate or correct extracted results.",
      "Set up monitoring of the models and pipeline with Prometheus and Grafana.",
    ],
    stack: ["Python", "FastAPI", "Airflow", "MLflow", "Docker", "Angular", "Prometheus", "Grafana"],
    domains: ["MLOps", "Computer Vision / OCR", "Machine Learning"],
  },
  {
    id: "tagamuta-valley",
    title: "Mobile application for a dental clinic",
    company: "Tagamuta Valley",
    kind: "End-of-studies internship",
    period: "June 2024",
    summary:
      "Final bachelor's internship: designed and developed a mobile app for a dental clinic.",
    highlights: [
      "Designed and developed the application from requirements to delivery.",
      "Built the backend with Spring Boot and PostgreSQL and the mobile client with Flutter.",
      "Containerized the services with Docker.",
    ],
    stack: ["Spring Boot", "Flutter", "PostgreSQL", "Docker"],
  },
  {
    // "Stage de perfectionnement": a short improvement/training internship.
    id: "innovup",
    title: "Improvement internship",
    company: "INNOVUP",
    kind: "Short training internship",
    period: "January 2023",
    summary: "Short intensive training internship focused on full-stack web development practices.",
    highlights: [
      "Short intensive training internship focused on full-stack web development practices.",
      "Worked on hands-on exercises covering front-end and back-end integration.",
      "Gained practical exposure to professional development workflows and version control with Git.",
    ],
    stack: ["JavaScript", "PHP", "MySQL", "Git"],
  },
];
