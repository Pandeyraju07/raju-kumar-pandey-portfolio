export type Achievement = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  description: string;
  tag?: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "apis",
    label: "REST APIs Delivered",
    value: 100,
    suffix: "+",
    description: "Production endpoints across HRMS, prepaid card, wallet, and expense modules.",
    tag: "Backend Scale",
  },
  {
    id: "experience",
    label: "Production Experience",
    value: 1,
    suffix: "+ Yrs",
    description: "Building enterprise Java/Spring Boot platforms and Kotlin Android applications.",
    tag: "Industry Craft",
  },
  {
    id: "dsa",
    label: "DSA Problems Solved",
    value: 300,
    suffix: "+",
    description: "Practiced across LeetCode and GeeksforGeeks with algorithms and data structures focus.",
    tag: "Computer Science",
  },
  {
    id: "cgpa",
    label: "Academic CGPA",
    value: 7.9,
    suffix: " / 10",
    description: "B.Tech in Computer Science & Engineering (Modern Institute of Technology & Research Centre).",
    tag: "Degree Performance",
  },
];
