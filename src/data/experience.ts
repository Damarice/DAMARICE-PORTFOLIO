/**
 * Verified experience data.
 *
 * Sources: confirmed directly by Damarice Anyango (June 2025).
 * No employers, dates, promotions or achievements are invented.
 */
export interface ExperienceEntry {
  role: string;
  org: string;
  location: string;
  period: string;
  current: boolean;
  points: string[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    role: "Feature Developer",
    org: "DigitalQatalyst",
    location: "Nairobi County, Kenya",
    period: "January 2024 – Present",
    current: true,
    points: [
      "Joined as Software Engineer (January 2024 – September 2025), then progressed to Feature Developer (October 2025 – Present), with full-time, on-site engagement throughout.",
      "Developed and maintained frontend features using React and modern JavaScript, building reusable, maintainable UI components.",
      "Integrated REST APIs to connect frontend interfaces with backend services, handling data fetching, error states and loading flows.",
      "Debugged and resolved UI and functional issues across the application, improving reliability and user experience.",
      "Collaborated in a development workflow using Git and GitHub, participating in code reviews and feature branching.",
      "Applied AI-assisted development tools (GitHub Copilot, ChatGPT) to accelerate code generation, debugging and documentation tasks.",
      "Contributed to performance and usability improvements, ensuring responsive and accessible interfaces."
    ]
  },
  {
    role: "Independent Developer & Owner",
    org: "MyWebbWorks",
    location: "Nairobi, Kenya",
    period: "November 2021 – Present",
    current: true,
    points: [
      "Founded and run MyWebbWorks as my own development initiative — sole developer and owner, independently handling website development, technical implementation and client delivery.",
      "Build responsive websites and web applications for clients, translating requirements into functional, mobile-first interfaces using HTML, CSS, JavaScript and React.",
      "Develop reusable frontend components that keep client sites consistent, maintainable and straightforward to update.",
      "Integrate REST APIs and third-party services — including authentication flows, contact and form submissions, and external data sources.",
      "Manage version control and project workflows with Git and GitHub, maintaining clean commit histories and clear branching strategies.",
      "Optimize sites for performance and accessibility: image compression, lazy loading, semantic markup and keyboard navigation.",
      "Deliver and iterate on projects across the full development cycle: requirements, implementation, testing, deployment and ongoing support."
    ]
  },
  {
    role: "Digital Marketing Intern",
    org: "Revohouse Limited",
    location: "Nairobi, Kenya",
    period: "November 2021 – November 2022",
    current: false,
    points: [
      "Assisted in developing and executing digital marketing strategies, including SEO, SEM and social media campaigns.",
      "Managed content creation and analyzed campaign performance using Google Analytics."
    ]
  }
];
