// Single source of truth for the site's content (from Isah's CV and his own notes).

export const person = {
  name: "Isah Garba Isah",
  shortName: "Isah Garba",
  company: "Istack Integrated Solutions Ltd.",
  title: "Full-Stack Developer & Founder",
  location: "Katsina, Nigeria",
  email: "isahstack@gmail.com",
  phone: "+234 911 215 7177",
  phoneHref: "tel:+2349112157177",
  whatsapp: "https://wa.me/2349112157177",
  whatsappNumber: "2349112157177",
  photo: "/isah-garba.webp",
  ogPhoto: "/isah-garba-og.jpg",
};

export const ventures = [
  { role: "Founder", org: "Istack Integrated Solutions Ltd." },
  { role: "Co-founder & COO", org: "Gradepy Technologies Ltd." },
];

export const company = {
  name: "Istack Integrated Solutions Ltd.",
  short: "Istack",
  eyebrowA: "From",
  eyebrowB: "idea to product",
  headline: ["Software and", "data systems"],
  headlineHot: ["That", "deliver."],
  intro:
    "We build websites, web apps, backend systems and data solutions for businesses, schools and organisations.",
  intro2: "We ship real products too. CodeLab Academy and GasRefil are live and in use today, and ClimaSense AI brings practical weather advice to Northern Nigeria.",
  blurb:
    "From idea to product. Istack builds web apps, backend systems and data solutions for businesses and organisations in Northern Nigeria and beyond.",
};

export const about = [
  "I'm a full-stack developer and the founder of Istack Integrated Solutions Ltd. I build web products end to end: the interface people use, the APIs and databases behind it, and the deployment that keeps it running.",
  "I'm also co-founder and Chief Operating Officer at Gradepy Technologies Ltd., and Technology & Digital Services Officer at Katsina Digital Innovation Hub. That mix of engineering, operations and field data work means I build software that fits how organisations actually run.",
  "I hold a B.Sc. in Biochemistry from Federal University Dutsin-Ma, which is where my habit of careful, evidence-first work comes from. I write and research well too, so documentation, reports and product copy come with the build.",
];

export const pillars = [
  {
    num: "01",
    tag: "Frontend",
    title: "Interfaces",
    tagline: "What your users see and touch",
    color: "var(--c1)",
    items: ["React & Next.js apps", "Responsive websites", "UI/UX design", "Dashboards & admin panels"],
  },
  {
    num: "02",
    tag: "Backend",
    title: "Systems",
    tagline: "The engine behind the product",
    color: "var(--c2)",
    items: ["REST APIs & server logic", "Postgres databases with Prisma", "Authentication & roles", "Deployment on Vercel"],
  },
  {
    num: "03",
    tag: "Data & Ops",
    title: "Insight",
    tagline: "Clean data, clear decisions",
    color: "var(--ink)",
    items: ["Data collection (KoboCollect)", "Validation & quality assurance", "Reporting in Excel & Sheets", "ICT support & digital training"],
  },
];

export const projects = [
  {
    kind: "Ed-tech platform",
    name: "CodeLab Academy",
    body: "Online coding school with courses in fifteen programming languages, hands-on labs, real projects and one-to-one lessons with verified tutors.",
    stack: ["Next.js", "Prisma", "Neon Postgres"],
    url: "https://codelab-academy.vercel.app",
    host: "codelab-academy.vercel.app",
  },
  {
    kind: "On-demand service",
    name: "GasRefil",
    body: "Smart cooking-gas delivery: low-gas alerts, doorstep refills, auto-refill subscriptions and multiple payment options.",
    stack: ["Next.js", "Full-stack"],
    url: "https://gasrefil.vercel.app",
    host: "gasrefil.vercel.app",
  },
  {
    kind: "This website",
    name: "Isah Garba · Official",
    body: "Portfolio and hiring site with a database-backed enquiry form and a private admin inbox for incoming project requests.",
    stack: ["Next.js", "Prisma", "Postgres"],
    url: "/",
    host: "you are here",
  },
];

export const experience = [
  {
    role: "Founder",
    org: "Istack Integrated Solutions Ltd.",
    period: "Present",
    points: [
      "Lead the company's technology and digital services work, from scoping a client's problem to shipping the software.",
      "Design and build full-stack web products: interfaces, APIs, databases and deployment.",
    ],
  },
  {
    role: "Co-founder & Chief Operating Officer",
    org: "Gradepy Technologies Ltd.",
    period: "2023 – Present",
    points: [
      "Co-founded the company and run day-to-day operations, coordination and administration.",
      "Contribute to planning, execution and improvement of business and technology activities.",
    ],
  },
  {
    role: "Technology & Digital Services Officer",
    org: "Katsina Digital Innovation Hub",
    period: "Present",
    points: [
      "Support the use of digital tools and online platforms to improve operations and service delivery.",
      "Deliver digital literacy, technology training and user support to strengthen technology adoption.",
      "Assist with digital communications, content development and project coordination.",
    ],
  },
  {
    role: "Front-End Developer & UI/UX Designer",
    org: "Umaru Musa Yar’adua Airport (ATC Tour), Katsina",
    period: "2023 – Present",
    points: [
      "Develop and maintain front-end digital interfaces using modern web technologies.",
      "Apply UI/UX principles to improve usability, clarity and user experience.",
    ],
  },
  {
    role: "Data Validator & Coverage Survey Evaluator",
    org: "SARMAAN II · Public health, Katsina State",
    period: "2025",
    points: [
      "Supported field data collection, validation and coverage evaluation across selected LGAs using KoboCollect.",
      "Reviewed records for accuracy, completeness and consistency, and supported reporting.",
    ],
  },
];

export const stack = {
  Frontend: ["React", "Next.js", "JavaScript", "HTML & CSS", "UI/UX design"],
  Backend: ["Node.js", "Next.js API routes", "REST APIs", "Prisma ORM", "PostgreSQL / Neon"],
  "Data": ["KoboCollect", "Excel", "Google Sheets", "Validation & QA", "Reporting"],
  "Tools & Delivery": ["Git & GitHub", "Vercel", "Technical writing", "Research"],
};

export const hireOptions = {
  services: [
    "Website",
    "Custom software",
    "School or organisation system",
    "Data collection and reporting",
    "ICT training",
    "IT consulting and support",
    "Something else",
  ],
  budgets: ["Under ₦300k", "₦300k – ₦1m", "₦1m – ₦3m", "₦3m+", "Not sure yet"],
  timelines: ["ASAP", "Within a month", "1 – 3 months", "Flexible"],
};

// ───── Company-first content (2026-12 redesign) ─────

export const offer = {
  headline: "Digital systems for businesses, schools and institutions in Northern Nigeria",
  intro:
    "Istack Integrated Solutions designs, builds and supports websites, software and data systems that help organisations work better and serve people faster.",
  place: "Based in Katsina. Working with clients across Nigeria.",
};

export const services = [
  {
    title: "Websites and corporate portals",
    body: "Fast, secure websites that present your organisation properly and work well on every phone, with content you can update yourself.",
    gets: ["Design and copywriting support", "Domain, hosting and email setup", "Contact and enquiry forms"],
  },
  {
    title: "Custom software and web applications",
    body: "Software shaped around how your organisation actually runs, from booking and ordering systems to dashboards and client portals.",
    gets: ["Secure user accounts and roles", "Databases and reporting", "Payments and notifications"],
  },
  {
    title: "School and organisation management systems",
    body: "Systems for records, results, admissions, staff and members, so information is accurate and easy to find.",
    gets: ["Online results and admissions", "Staff and member records", "Parent and member access"],
  },
  {
    title: "Data collection, surveys and reporting",
    body: "Field data collection with KoboCollect and mobile tools, careful validation, and clear reports for programmes and decision-makers.",
    gets: ["Survey and form design", "Validation and quality checks", "Reports in Excel and Google Sheets"],
  },
  {
    title: "ICT training and digital skills",
    body: "Practical training that helps your staff use digital tools with confidence, delivered in English or Hausa.",
    gets: ["Computer and office skills", "Training on new systems", "Digital literacy for teams"],
  },
  {
    title: "IT consulting and support",
    body: "Advice on the right technology for your budget, and dependable support after launch so your systems keep running.",
    gets: ["Technology planning", "Maintenance and updates", "Troubleshooting and support"],
  },
];

export const sectors = [
  { name: "Businesses and SMEs", body: "Websites, ordering and customer systems that help you sell and serve better." },
  { name: "Schools and training centres", body: "Results, admissions and records systems that save staff time and keep parents informed." },
  { name: "NGOs and development programmes", body: "Field data collection, validation and reporting you can trust." },
  { name: "Public institutions", body: "Digital services, information portals and staff training for better service delivery." },
];

export const steps = [
  { title: "Consult", body: "We listen first: your goals, your users, your budget and your timeline." },
  { title: "Plan and design", body: "A clear proposal, then designs you can see and approve before we build." },
  { title: "Build and test", body: "We build in stages, show progress regularly and test on real devices." },
  { title: "Launch and support", body: "We go live, train your team and stay available for support." },
];

export const reasons = [
  { title: "Local and accessible", body: "We are in Katsina, we speak English and Hausa, and you can reach us directly." },
  { title: "Complete, under one roof", body: "Design, development, data and training from one accountable team." },
  { title: "Careful with information", body: "A background in field data validation means we take accuracy and privacy seriously." },
  { title: "Here after launch", body: "Training, maintenance and support continue long after the handover." },
];
