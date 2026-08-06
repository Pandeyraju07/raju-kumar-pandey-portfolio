import type { Achievement } from "@/types";

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "dsa",
    label: "DSA Problems Solved",
    value: 300,
    suffix: "+",
    description: "Across LeetCode and GeeksforGeeks",
  },
  {
    id: "apis",
    label: "REST APIs Delivered",
    value: 100,
    suffix: "+",
    description: "Across HRMS, expense, card, and wallet modules",
  },
  {
    id: "platforms",
    label: "Enterprise Platforms",
    value: 5,
    suffix: "+",
    description: "HRMS, Prepaid Card, Expense, Fleet Card, and Android apps",
  },
  {
    id: "cgpa",
    label: "Academic CGPA",
    value: 7.9,
    description: "B.Tech CSE — Modern Institute of Technology & Research Centre",
  },
];
