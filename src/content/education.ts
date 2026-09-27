export type Education = {
  id: string;
  degree: string;
  detail?: string;
  school: string;
  location?: string;
  period: string;
  current?: boolean;
};

export const education: Education[] = [
  {
    id: "tekup",
    degree: "Engineering degree in Advanced Computer Science",
    detail: "Software Engineering & Artificial Intelligence, currently in 3rd year",
    school: "TEK-UP University",
    period: "2024 – 2027",
    current: true,
  },
  {
    id: "iset-siliana",
    degree: "Bachelor's degree in Information Technology",
    detail: "Information Systems Development (DSI)",
    school: "Higher Institute of Technological Studies of Siliana",
    period: "2021 – 2024",
  },
  {
    id: "bac",
    degree: "Baccalaureate in Mathematics",
    school: "Lycée Mourouj 4",
    location: "Ben Arous",
    period: "2021",
  },
];
