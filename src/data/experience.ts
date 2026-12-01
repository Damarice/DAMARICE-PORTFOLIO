/**
 * Verified experience data.
 *
 * Sources: the two employment entries on the previous portfolio (verified
 * against the live site during the audit). Copy is rewritten frontend-first;
 * no employers, dates, promotions or achievements are invented.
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
    role: "Freelance Front-End Developer & Digital Marketing Specialist",
    org: "MyWebbWorks",
    location: "Nairobi, Kenya",
    period: "November 2021 – Present",
    current: true,
    points: [
      "Build responsive, interactive web pages with HTML, CSS, JavaScript and Bootstrap, ensuring a seamless experience across devices and browsers.",
      "Develop reusable front-end components and layouts that keep client sites consistent and easy to maintain.",
      "Customize WordPress themes and plugins to match client requirements.",
      "Implement SEO strategies and optimize websites for performance and user experience.",
      "Support clients' digital marketing, including SEO, SEM and social media campaigns."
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
