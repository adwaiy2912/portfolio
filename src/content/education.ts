import type { EducationEntry } from "./types";

/**
 * Formal post-secondary education only. Pre-university schooling is now
 * narrated under "Early life and background" via {@link earlyLife}.
 * Per editorial convention, no academic scores are surfaced here.
 */
export const education: EducationEntry[] = [
  {
    institution: "Manipal Institute of Technology",
    degree: "Bachelor of Technology in Data Science and Engineering",
    period: "August 2022 – present",
    citationId: "mit",
    coursework: [
      "Operating Systems",
      "Database Systems",
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
      "Artificial Intelligence",
      "Big Data",
      "Deep Learning",
      "Machine Learning",
      "Data Analytics",
    ],
  },
];
