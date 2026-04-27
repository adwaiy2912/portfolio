import type { ExperienceEntry } from "./types";

/**
 * Experience entries are rendered as encyclopedic prose paragraphs rather
 * than résumé bullet points. Each `body` is one or more <p> elements.
 */
export const experience: ExperienceEntry[] = [
  {
    employer: "Cisco Systems",
    role: "Technical Intern",
    period: "January 2026 – present",
    citationId: "cisco",
    body: (
      <p>
        Since January 2026, Adwaiy has been migrating a legacy Perl-based
        diagnostic system at Cisco to Go, designing a modular plugin
        architecture with goroutine-based execution to improve maintainability,
        scalability and performance. He has also built a JSON-driven
        configuration system that allows extensible, platform-specific
        diagnostic checks without changes to core logic, and is integrating
        the resulting Go-based system into Cisco's CI/CD pipeline with
        automated cross-compilation and packaging while developing unit tests
        to ensure production readiness.
      </p>
    ),
  },
  {
    employer: "Cisco Systems",
    role: "Technical Intern",
    period: "June 2025 – July 2025",
    citationId: "cisco",
    body: (
      <p>
        During an earlier internship at Cisco between June and July 2025,
        Adwaiy implemented Content Security Policy (CSP) enforcement in the
        company's internal WebVPN module, refactoring HTML and Lua code to
        remove inline styles and scripts and replacing them with nonce-based
        CSP headers. The work involved static and dynamic code analysis to
        identify policy violations, with security-focused review handled
        through Swarm.
      </p>
    ),
  },
  {
    employer: "Opalina Technologies",
    role: "Software Engineering Intern",
    period: "June 2024 – July 2024",
    citationId: "opalina",
    body: (
      <p>
        At Opalina Technologies between June and July 2024, Adwaiy built a
        secure authentication system in Spring Boot, providing signup, login
        and session management with JWT-based authorisation through Spring
        Security and role-based access control. By caching authentication
        endpoints he reduced response latency under heavy load.
      </p>
    ),
  },
];
