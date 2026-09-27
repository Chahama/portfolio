export type Skill = {
  name: string;
  /**
   * Other names under which this skill appears in experience or project stacks.
   * Used to show where each skill was applied.
   */
  aliases?: string[];
};

export type SkillCategory = {
  id: string;
  name: string;
  description: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    name: "AI & machine learning",
    description: "Taking models from notebooks to monitored production systems.",
    skills: [{ name: "Machine Learning" }, { name: "Computer Vision / OCR" }, { name: "MLOps" }],
  },
  {
    id: "backend",
    name: "Backend",
    description: "APIs and services, mostly on the JVM and in Python.",
    skills: [
      { name: "Spring Boot" },
      { name: "Java", aliases: ["Spring Boot"] },
      { name: "Python" },
      { name: "Express.js" },
      { name: "PHP" },
    ],
  },
  {
    id: "devops",
    name: "DevOps & tools",
    description: "Containers, orchestration, messaging and identity.",
    skills: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Kafka" },
      { name: "Keycloak" },
      { name: "GitHub", aliases: ["Git"] },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    description: "Web interfaces for the systems above.",
    skills: [{ name: "Angular" }, { name: "JavaScript", aliases: ["Node.js"] }],
  },
  {
    id: "databases",
    name: "Databases",
    description: "Relational and document stores.",
    skills: [{ name: "PostgreSQL" }, { name: "MySQL" }, { name: "MongoDB" }],
  },
  {
    id: "other",
    name: "Other",
    description: "Integration and content platforms.",
    skills: [{ name: "REST APIs" }, { name: "WordPress" }],
  },
];
