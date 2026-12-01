/**
 * Verified project data.
 *
 * Sources: live-site audit (c:\...\portfolio-redesign\audit.md §5), direct
 * fetches of each live homepage (descriptions derived from the sites' own
 * content), and the GitHub API repo metadata. Nothing here is invented:
 * no years, no clients, no unverified tech.
 */

export interface FeaturedProject {
  name: string;
  description: string;
  tech: string[];
  screenshot: string;
  alt: string;
  liveUrl: string;
  repoUrl: string;
  contribution: string;
}

export interface ClientProject {
  name: string;
  description: string;
  tech: string[];
  screenshot: string;
  alt: string;
  liveUrl: string;
}

/* All screenshots captured from the live sites at 1280x800, WebP. */
const SHOT = (slug: string) => `/img/projects/${slug}.webp`;

export const featuredProjects: FeaturedProject[] = [
  {
    name: "SeedPower Foundation",
    description:
      "Website for a Kenya-based education foundation. It presents the two school campuses (Oyugis and Grinnell Family), the foundation's programmes — inclusive schooling, teacher training, water and sanitation, and a sustainable food project — alongside stories of change and clear donate, volunteer and child-sponsorship calls to action.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    screenshot: SHOT("seedpower"),
    alt: "Homepage of the SeedPower Foundation website, showing the hero heading about empowering vulnerable children and communities through education, with student counts for the Oyugis and Grinnell Family campuses",
    liveUrl: "https://seedpower-foundation.vercel.app/",
    repoUrl: "https://github.com/Damarice/seedpower-foundation",
    contribution:
      "Designed and built the site: responsive layouts, reusable components, navigation and a consistent design system across the foundation's programme, story and donation pages."
  },
  {
    name: "Africa CSID",
    description:
      "Public website for a Kenya-registered NGO advancing sustainable and inclusive development. The site is structured around the organisation's three pillars, with impact counters, programme and project features (climate, peace and security, women's initiatives), field stories and partner sections.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    screenshot: SHOT("africacsid"),
    alt: "Homepage of the Africa CSID website, showing current projects such as the Seeds of Change and Youth Climate Peace and Security projects, with impact counters",
    liveUrl: "https://africacsid.vercel.app/",
    repoUrl: "https://github.com/Damarice/africacsid",
    contribution:
      "Designed and built the public website: the full frontend architecture, including the hero, impact counters, programmes, partners and footer components."
  },
  {
    name: "Dabecks Laundry & Kitchen Solutions",
    description:
      "Marketing site for a commercial laundry and kitchen equipment supplier serving hotels, hospitals and institutions across East Africa since 2011. The site covers authorised dealerships (Electrolux Professional, Alliance Laundry Systems, Pellerin Milnor), company news and a quote / site-assessment request flow.",
    tech: ["TypeScript"],
    screenshot: SHOT("dabecks"),
    alt: "Homepage of the Dabecks Laundry and Kitchen Solutions website, showing the East Africa commercial equipment partner hero and authorised dealership information",
    liveUrl: "https://dabecks.vercel.app/",
    repoUrl: "https://github.com/Damarice/Dabecks",
    contribution:
      "Built a modern, responsive marketing site with quote and contact flows plus dealership, news and company sections."
  }
];

export const clientProjects: ClientProject[] = [
  {
    name: "MyWebbWorks",
    description:
      "My own development studio — I independently handle website development, technical implementation and client delivery. Mobile-first, SEO-ready builds with 90+ PageSpeed scores, delivered for clients across Africa.",
    tech: ["HTML", "CSS", "JavaScript", "React"],
    screenshot: SHOT("mywebbworks"),
    alt: "Homepage of the MyWebbWorks website studio, showing the mobile-first, SEO-ready website services",
    liveUrl: "https://www.mywebbworks.com/"
  },
  {
    name: "Serene Sphere",
    description:
      "Developed the frontend of Serene Sphere using React, Next.js, TypeScript and Tailwind CSS. The platform covers wellness retreat and digital-detox travel packages in Kenya, including curated itineraries to Diani Beach, Maasai Mara, Amboseli, Samburu and Lake Naivasha.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    screenshot: SHOT("serenesephere"),
    alt: "Homepage of the Serene Sphere wellness retreat platform, showing the digital-detox travel packages in Kenya",
    liveUrl: "https://serenesephere.com/"
  },
  {
    name: "Welstand Rehab Services",
    description:
      "Rehabilitation practice offering individualized occupational therapy and physiotherapy, with service details, therapist profiles and a contact flow.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("welstand"),
    alt: "Homepage of the Welstand Rehab Services website, showing the occupational therapy and physiotherapy services hero",
    liveUrl: "https://welstandhealth.co.ke/"
  },
  {
    name: "Sylverkerry Images",
    description:
      "Event management and photography company site covering custom stand fabrication, exhibition management, event production and branding services.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("sylverkerry"),
    alt: "Homepage of the Sylverkerry Images website, showing event solutions and stand fabrication services",
    liveUrl: "https://sylverkerryimages.netlify.app/"
  },
  {
    name: "Trade Wings Systems",
    description:
      "ICT solutions company site presenting its story, services and reach across infrastructure, security systems and emerging technologies.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("tradewings"),
    alt: "Homepage of the Trade Wings Systems website, showing the technology partner story and services",
    liveUrl: "https://tradewings.netlify.app/"
  },
  {
    name: "Insight Pathways",
    description:
      "Site for a mission-driven African R&D organization working on inclusive education, equitable health and safe migration pathways.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("insightpathways"),
    alt: "Homepage of the Insight Pathways website, showing the about, vision and mission sections",
    liveUrl: "https://insightpathways.netlify.app/"
  },
  {
    name: "Pestwipe & Hygiene",
    description:
      "Pest control, disinfection, cleaning and landscaping services company site with service listings and client testimonials.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("pestwipe"),
    alt: "Homepage of the Pestwipe and Hygiene website, showing pest control and hygiene services with client testimonials",
    liveUrl: "https://pestwipeandhygiene.co.ke/"
  },
  {
    name: "Maisha Yangu",
    description:
      "Site for an organization empowering children and youth in Kawangware, Nairobi, through education, mentorship and community programs.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("maishayangu"),
    alt: "Homepage of the Maisha Yangu website, showing education and mentorship programs with impact counters",
    liveUrl: "https://maishayangu.org/"
  },
  {
    name: "Baraka Mental Health Foundation",
    description:
      "Mental health foundation site detailing its school and college awareness, counseling and advocacy programs.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("barakamentalhealth"),
    alt: "Homepage of the Baraka Mental Health Foundation website, showing ongoing projects",
    liveUrl: "https://barakamentalhealth.org/"
  },
  {
    name: "Unikampus Link",
    description:
      "Education consultancy site for students seeking university placement abroad, with study package details, course categories and testimonials.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("unikampuslink"),
    alt: "Homepage of the Unikampus Link website, showing study-abroad placement packages and courses",
    liveUrl: "https://unikampuslink.co.ke/"
  },
  {
    name: "Fiscal Hub",
    description:
      "Site for a civic engagement initiative using policy research, strategic communications and advocacy on taxation, public debt and public spending.",
    tech: ["HTML", "CSS", "SCSS"],
    screenshot: SHOT("fiscalhub"),
    alt: "Homepage of the Fiscal Hub website, showing the civic engagement and accountability mission",
    liveUrl: "https://fiscalhub.org/"
  }
];
