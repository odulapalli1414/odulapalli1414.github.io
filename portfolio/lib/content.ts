// All the words on the site live here, so you can edit content without touching layout code.

export const profile = {
  name: "Odulapalli Hitesh",
  firstName: "Hitesh",
  role: "Software Engineer, LLM applications",
  location: "Bengaluru, India",
  email: "odulapallihitesh369@gmail.com",
  github: "https://github.com/odulapalli1414",
  githubHandle: "odulapalli1414",
  linkedin: "https://www.linkedin.com/in/odulapalli-hitesh/",
  // Put your resume at portfolio/public/resume.pdf and set this to "/resume.pdf"
  resume: "" as string,
  intro:
    "I build production AI: RAG and semantic search that give grounded answers, agents built with LangChain and LangGraph, and the connectors and backend services that feed them enterprise data.",
};

export const about = {
  statement: "I connect the systems companies already run to the AI they want to use.",
  paragraphs: [
    "I'm a software engineer at Zensar Technologies in Bengaluru with two years of experience designing and shipping AI-powered features on large language models. My focus is context management, reliability and value a customer can measure.",
    "I like owning a feature from the screen a user clicks on down to the service that answers them. I work with GitHub Copilot and Claude Code every day, and I review and test everything they write: they speed me up, and I stay responsible for the result.",
  ],
  facts: [
    { label: "Now", value: "Software Engineer at Zensar Technologies" },
    { label: "Experience", value: "2 years, since November 2024" },
    { label: "Studied", value: "B.Tech CSE, Amrita Vishwa Vidyapeetham" },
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

export const experience = {
  role: "Software Engineer",
  company: "Zensar Technologies",
  location: "Bengaluru, India",
  period: "Nov 2024 – present",
  summary:
    "I work on an enterprise GenAI platform: retrieval, agents, the LLM backend, the pipelines that feed it, and the screens people use to run it.",
  metrics: [
    { value: "10,000+", label: "enterprise documents indexed for RAG and semantic search" },
    { value: "~40%", label: "faster retrieval, with fewer hallucinated answers" },
    { value: "~25%", label: "lower inference cost per query across LLM providers" },
    { value: "60%+", label: "less processing time from a parallel ingestion pipeline" },
    { value: "~30%", label: "faster support turnaround from a system-health dashboard" },
    { value: "5+", label: "enterprise AI use cases shipped" },
  ],
  groups: [
    {
      title: "RAG and semantic search",
      points: [
        "Built a production RAG and semantic search service in Python that indexes 10,000+ enterprise documents with embeddings and FAISS vector search.",
        "Answers are grounded in retrieved sources, which reduced hallucinations and cut retrieval latency by about 40%.",
      ],
    },
    {
      title: "AI agents",
      points: [
        "Built agents with LangChain and LangGraph for support-ticket root-cause analysis, summarisation and AI search across 5+ enterprise use cases, with careful context management, prompt design and tool integration.",
        "Now building an agent for a global financial-services client that produces the reports analysts prepare before and after every review.",
      ],
    },
    {
      title: "Multi-provider LLM backend",
      points: [
        "Engineered one backend across Azure OpenAI, AWS Bedrock and Google Gemini, with prompt routing, cost tracking and evaluator hooks that measure answer quality.",
        "Brought per-query inference cost down by about 25%.",
      ],
    },
    {
      title: "Data connectors and pipelines",
      points: [
        "Built ingestion from ServiceNow, JIRA, Confluence, BMC Remedy, GitHub and GitLab, with diff-based change detection and secure credential management.",
        "Built the React screens where users create their own connectors (GitHub, GitLab, SVN, TFS, ServiceNow, Zoho, Viva, Google Drive and more) and choose what to send for LLM analysis.",
        "A parallel pipeline cut processing time by more than 60%.",
      ],
    },
    {
      title: "Backend services and microservices",
      points: [
        "Delivered REST APIs and backend services in Python, Flask and SQLAlchemy.",
        "Migrated Flask services to FastAPI and split features such as content-factory versions and agent deployment into dedicated microservices, spreading load off a single server.",
        "Built a React and Redux system-health dashboard that cut support turnaround by about 30%.",
      ],
    },
    {
      title: "Reliability and how I work",
      points: [
        "Write unit, integration and end-to-end tests, follow features through release, and fix production issues across ingestion, indexing and inference using structured logging.",
        "Use GitHub Copilot and Claude Code with small, well-scoped tasks and review every generated change.",
        "Work with engineering, product and partner teams across international time zones.",
      ],
    },
  ],
  stack: [
    "Python", "LangChain", "LangGraph", "FAISS", "Azure OpenAI", "AWS Bedrock", "Google Gemini",
    "Flask", "FastAPI", "SQLAlchemy", "React", "Redux", "Claude Code", "GitHub Copilot",
  ],
};

export const skills = [
  { group: "Languages", items: ["Python", "Java", "JavaScript", "SQL"] },
  {
    group: "LLMs and AI",
    items: ["LLMs", "RAG", "AI agents", "LangChain", "LangGraph", "Prompt engineering", "Tool calling", "LLM evaluation", "Hallucination mitigation", "Hugging Face"],
  },
  {
    group: "Retrieval and databases",
    items: ["Vector embeddings", "Vector databases", "FAISS", "Semantic search", "Azure AI Search", "Azure Cosmos DB", "MySQL", "PostgreSQL", "MongoDB"],
  },
  { group: "LLM platforms", items: ["Claude", "Azure OpenAI", "AWS Bedrock", "Google Gemini", "OCI Generative AI"] },
  { group: "Backend and frontend", items: ["FastAPI", "Flask", "SQLAlchemy", "REST APIs", "Microservices", "React", "Redux"] },
  { group: "Containers and DevOps", items: ["Docker", "Podman", "Kubernetes", "Git", "GitHub Actions", "Linux"] },
  { group: "AI-assisted development", items: ["Claude Code", "GitHub Copilot", "AI-assisted code review"] },
];

export const education = {
  schools: [
    {
      school: "Amrita Vishwa Vidyapeetham",
      place: "Amritapuri, Kerala",
      period: "2020 – 2024",
      detail: "B.Tech in Computer Science and Engineering",
      score: "CGPA 8.48",
    },
    {
      school: "FIITJEE Junior College",
      place: "Hyderabad, Telangana",
      period: "2018 – 2020",
      detail: "Class 12, Telangana State Board of Intermediate Education",
      score: "92.6%",
    },
    {
      school: "Sri Chaitanya Techno School",
      place: "Anantapur, Andhra Pradesh",
      period: "2017 – 2018",
      detail: "Class 10, AP State Board of Secondary Education",
      score: "GPA 10",
    },
  ],
  certifications: [
    {
      name: "Oracle Cloud Infrastructure Generative AI Professional",
      issuer: "Oracle",
      date: "July 2024",
      link: "https://drive.google.com/file/d/1qmqkGWWEH5nhCQjrqHo9Y14o7IFnYlrB/view",
    },
    {
      name: "Introduction to Git and GitHub",
      issuer: "Google, on Coursera",
      date: "",
      link: "https://www.coursera.org/account/accomplishments/verify/8Q68F49RFY69",
    },
  ],
};

export const publication = {
  title: "An Integrated Study on Convolutional Neural Networks and Graph Neural Networks for Brain Tumor Classification from MRI Images",
  venue: "Sixteenth International Conference on Contemporary Computing (IC3 2024)",
  date: "August 2024",
  summary:
    "Combines convolutional neural networks, used as feature extractors, with a graph convolutional network to classify brain tumours from MRI scans. Built with PyTorch and PyTorch Geometric.",
  tags: ["Deep learning", "CNN", "Graph neural networks", "Medical imaging", "PyTorch"],
  code: "https://github.com/odulapalli1414/GCN-with-CNN-Extractors-on-Brain-Tumor-Classification",
  certificate: "https://drive.google.com/file/d/1AvGi2IgCeCyEZ0zYWh53U_wCPRouDXsJ/view",
};

export const community = [
  {
    title: "Project Munimentum",
    org: "Student Social Responsibility programme, Amrita",
    date: "During my B.Tech",
    description:
      "Visited schools near campus to teach students why digital privacy matters and how to protect themselves from cybercrime.",
    certificate: "https://drive.google.com/file/d/1HSuDOjQSaAJFD553lDlc9txyU-Eg2Ypw/view",
  },
  {
    title: "National Coastal Cleanup Drive",
    org: "AYUDH-Amrita",
    date: "17 September 2022",
    description:
      "Joined a beach clean-up campaign to encourage environmental sustainability and protect marine habitats.",
    certificate: "https://drive.google.com/file/d/1YYSVff2JC_WG0z1A7j8VqX4GOOPXzPeY/view",
  },
];

// Add side projects here as you build them, then uncomment <Projects /> in app/page.tsx
// and add { id: "projects", label: "Projects" } back to lib/scenes.ts.
export type Project = {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [];
