// All the words on the site live here, so you can edit content without touching layout code.

export const profile = {
  name: "Odulapalli Hitesh",
  firstName: "Hitesh",
  role: "Software Engineer, GenAI",
  location: "Bengaluru, India",
  email: "odulapallihitesh369@gmail.com",
  github: "https://github.com/odulapalli1414",
  githubHandle: "odulapalli1414",
  linkedin: "https://www.linkedin.com/in/odulapalli-hitesh/",
  // Put your resume at portfolio/public/resume.pdf and set this to "/resume.pdf"
  resume: "" as string,
  intro:
    "I build the plumbing that lets AI read a company's systems: connectors that pull code and records out of tools like GitHub and ServiceNow, backend services that stay fast under load, and agents that turn that data into finished reports.",
};

export const about = {
  statement: "I connect the systems companies already run to the AI they want to use.",
  paragraphs: [
    "I'm a software engineer at Zensar Technologies in Bengaluru, where I've worked since November 2024 on an enterprise GenAI platform. My work sits where product UI, backend services and large language models meet.",
    "I like owning a feature from the screen a user clicks on down to the service that answers them. I use AI coding tools every day, and I treat them the way a good engineer treats any tool: they speed me up, and I stay responsible for the design and the result.",
  ],
  facts: [
    { label: "Now", value: "Software Engineer at Zensar Technologies" },
    { label: "Since", value: "November 2024" },
    { label: "Studied", value: "B.Tech, Amrita Vishwa Vidyapeetham" },
    { label: "Based in", value: "Bengaluru, India" },
  ],
};

export const connectorSources = [
  { id: "github", name: "GitHub", kind: "Code", pulls: "Repositories, branches, pull requests", auth: "Personal access token", color: "#E9ECF8" },
  { id: "gitlab", name: "GitLab", kind: "Code", pulls: "Projects, merge requests, pipelines", auth: "Access token", color: "#FC8D5B" },
  { id: "svn", name: "SVN", kind: "Code", pulls: "Repository trunk, branches, tags", auth: "Username and password", color: "#8FB8FF" },
  { id: "tfs", name: "TFS", kind: "Code", pulls: "Team projects and changesets", auth: "Personal access token", color: "#7AA7FF" },
  { id: "servicenow", name: "ServiceNow", kind: "Records", pulls: "Incidents, change requests, tables", auth: "OAuth client", color: "#7FE0B4" },
  { id: "zoho", name: "Zoho", kind: "Records", pulls: "CRM modules and records", auth: "OAuth client", color: "#FFC86B" },
  { id: "viva", name: "Viva", kind: "Knowledge", pulls: "Topics and learning content", auth: "Microsoft Entra app", color: "#C9A7FF" },
  { id: "drive", name: "Google Drive", kind: "Files", pulls: "Folders and documents", auth: "Google service account", color: "#FFE07A" },
] as const;

export type ConnectorSource = (typeof connectorSources)[number];

export const work = {
  company: "Zensar Technologies",
  period: "Nov 2024 – present",
  cases: [
    {
      id: "connectors",
      title: "A connector studio for an AI code-analysis platform",
      summary:
        "Before an LLM can analyse a company's code or tickets, someone has to get the data out of a dozen different tools. I built the React screens where users set that up themselves.",
      points: [
        "Built the UI for creating, configuring and managing connectors to GitHub, GitLab, SVN, TFS, ServiceNow, Zoho, Viva, Google Drive and more.",
        "Each connector lets a user choose exactly what to pull, such as specific code repositories, and send it on for AI and LLM-based analysis.",
      ],
      stack: ["React", "TypeScript", "REST APIs", "GitHub Copilot"],
      demo: "connectors" as const,
    },
    {
      id: "services",
      title: "Flask to FastAPI, and one server into many services",
      summary:
        "Several platform features ran as Flask services on a single deployment, so one busy feature slowed everything else down. I helped break that apart.",
      points: [
        "Migrated a set of Flask services to FastAPI to get async request handling and typed APIs.",
        "Split features such as content-factory versions and agent deployment into dedicated microservices.",
        "Each service now deploys and scales on its own, which spreads the load instead of piling it on one server.",
      ],
      stack: ["Python", "FastAPI", "Flask", "Microservices", "System design"],
      demo: "services" as const,
    },
    {
      id: "agent",
      title: "An agent that writes the reports analysts used to",
      summary:
        "For a global financial-services client, analysts prepared reports before and after every review by hand. I'm building an LLM agent that produces them end to end.",
      points: [
        "The agent gathers the inputs for each review, drafts the pre-review report, and produces the post-review report afterwards.",
        "Currently in active development.",
      ],
      stack: ["Python", "LLMs", "AI agents", "Prompt design"],
      demo: "agent" as const,
    },
  ],
};

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Three.js"] },
  { group: "Backend", items: ["Python", "FastAPI", "Flask", "REST APIs", "Microservices"] },
  { group: "AI", items: ["LLM applications", "AI agents", "Prompt design", "Retrieval and data pipelines"] },
  { group: "Tools", items: ["Git", "GitHub Actions", "GitHub Copilot", "Linux"] },
];

// Add side projects here as you build them. While the list is empty,
// the Projects section shows a link to your GitHub instead.
export type Project = {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [];
