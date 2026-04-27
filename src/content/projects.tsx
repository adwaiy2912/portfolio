import type { ProjectEntry, RepoEntry } from "./types";

/**
 * Featured projects rendered in the "Selected works" article section.
 * Each `body` is encyclopedic prose; the heading already carries name,
 * period, repo link and citation, so the prose just describes the work.
 */
export const projects: ProjectEntry[] = [
  {
    name: "GreenTech Inventory Assistant",
    period: "September 2025 – December 2025",
    stack: ["React", "FastAPI", "Supabase", "PostgreSQL", "TypeScript"],
    repo: "https://github.com/adwaiy2912/Green-Tech-Inventory-Assistant",
    citationId: "greentech-repo",
    body: (
      <p>
        From September to December 2025, Adwaiy architected and developed
        GreenTech Inventory Assistant, a multi-tenant inventory-management
        platform built with React, FastAPI and Supabase. The platform combines
        real-time dashboards and automated alerting with a machine-learning
        pipeline that uses linear regression, anomaly detection and
        rule-based scoring to predict stock-out dates and generate reorder
        suggestions, alongside a sustainability-scoring engine that evaluates
        supplier choices for environmental impact.
      </p>
    ),
  },
  {
    name: "Number Recognition",
    period: "January 2025 – March 2025",
    stack: ["React", "FastAPI", "Python", "scikit-learn", "XGBoost"],
    repo: "https://github.com/adwaiy2912/Handwritten-Digit-Recognition",
    citationId: "digit-repo",
    body: (
      <p>
        Earlier in 2025, Adwaiy built a full-stack handwritten-digit
        recognition web application that compares classifier performance
        across K-nearest neighbours, naive Bayes, support-vector
        classification, random forests and XGBoost, combined in an ensemble
        voting classifier. The interface pairs an HTML canvas for free-hand
        drawing with file upload for bringing in pre-existing samples.
      </p>
    ),
  },
  {
    name: "Small Object Detection",
    period: "October 2024 – December 2024",
    stack: ["Python", "MMDetection", "Faster R-CNN", "PyTorch"],
    citationId: "resume",
    body: (
      <p>
        Between October and December 2024, Adwaiy developed a tiny-person
        detection model on the Visible-Thermal UAV Tracking (VTUAV) dataset
        using MMDetection. The work fused RGB and thermal imagery (RGBT) and
        achieved its best results with a Faster R-CNN backbone, evaluated on
        mean average precision.
      </p>
    ),
  },
];

/**
 * "See also" gallery - a curated subset of public GitHub repositories.
 * Verbatim descriptions from each repository's GitHub metadata.
 */
export const additionalRepos: RepoEntry[] = [
  {
    name: "EventifyMIT",
    description:
      "Event-management and coordination platform for the Manipal community.",
    url: "https://github.com/adwaiy2912/EventifyMIT",
    language: "EJS",
  },
  {
    name: "Autocomplete-using-nGrams",
    description:
      "Next-word prediction system using N-gram language models, built with Node.js and React.",
    url: "https://github.com/adwaiy2912/Autocomplete-using-nGrams",
    language: "Jupyter Notebook",
  },
  {
    name: "Object-Detection",
    description:
      "Web application for performing object detection using various deep-learning models.",
    url: "https://github.com/adwaiy2912/Object-Detection",
    language: "JavaScript",
  },
  {
    name: "Java-DSA",
    description:
      "Comprehensive collection of Java source code covering pattern printing through advanced dynamic-programming techniques.",
    url: "https://github.com/adwaiy2912/Java-DSA",
    language: "Java",
  },
  {
    name: "AdventOfCode-24",
    description:
      "Java-based solutions for the Advent of Code 2024 programming challenges.",
    url: "https://github.com/adwaiy2912/AdventOfCode-24",
    language: "Java",
  },
  {
    name: "ASTER",
    description:
      "Inventory-management system aimed at users unfamiliar with inventory tooling.",
    url: "https://github.com/adwaiy2912/ASTER",
    language: "Python",
  },
  {
    name: "EntranceTest-javaSwing",
    description:
      "Java Swing GUI simulating an entrance examination experience.",
    url: "https://github.com/adwaiy2912/EntranceTest-javaSwing",
    language: "Java",
  },
  {
    name: "portfolio (legacy)",
    description:
      "Personal portfolio coded in HTML, CSS and JavaScript with full responsiveness.",
    url: "https://github.com/adwaiy2912/portfolio",
    language: "HTML",
  },
];
