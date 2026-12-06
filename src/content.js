export const introduction = "Hi! My name is Saunak Roy, and I'm a senior computer science and mathematics student at the University of Maryland, College Park. I'm interested in software engineering, computer vision, machine learning, and human-computer interaction. I enjoy exploring how AI and XR can help people interact with technology and understand the world around them.";

// Experience follows the résumé supplied for this revision (November 2026).
export const experiences = [
  {
    organization: 'IBM',
    role: 'Software Engineer Intern',
    dates: 'Aug 2026 – Present',
    location: 'San Jose, CA',
    details: [
      'Building production tooling for IBM watsonx.data ContextHub to improve context retrieval, selection, and knowledge integration for enterprise AI applications.',
      'Developing an MCP-based agent integrating real-time Kafka/Flink streams with Databricks Delta Lake and PostgreSQL through IBM Context Gateway, enabling agents to retrieve personalized context.',
    ],
  },
  {
    organization: 'Johns Hopkins University Applied Physics Laboratory',
    role: 'Software Developer Intern',
    dates: 'Jun 2026 – Aug 2026',
    location: 'Laurel, MD',
    details: [
      'Developed, tested, and deployed critical features for Cerberus multi-mission planning microservices.',
      'Built an agentic CI/CD workflow with LangChain, LangGraph, Python AST, and the GitLab API to triage failures, retrieve cross-file context via local RAG, and automate analysis across 12 pipelines.',
      'Designed a Docker-containerized task prioritization framework using Celery and Redis to optimize geospatial mapping tools and prioritize ship operating areas, eliminating rigid processing queues.',
    ],
  },
  {
    organization: 'University of Maryland',
    role: 'Undergraduate Teaching Assistant',
    dates: 'Feb 2026 – May 2026',
    location: 'College Park, MD',
    details: [
      'Assisted with instruction, grading, and hands-on support for XR devices, Unity programming, and VR displays for CMSC498F/731 — Advances in XR under Professor Ming Lin.',
    ],
  },
  {
    organization: 'AstraZeneca',
    role: 'Data Science Intern',
    dates: 'Jun 2025 – Aug 2025',
    location: 'Frederick, MD',
    details: [
      'Built Python/SQL data pipelines for biologics manufacturing, streamlining raw-material processing and reporting while eliminating 175+ hours of manual work and delivering approximately $13k in savings.',
      'Applied statistical methods including MSA, time series, and causal inference, alongside regression, clustering, and anomaly detection, to evaluate production metrics and conditions.',
    ],
  },
];

export const selectedProjects = [
  {
    category: 'SOFTWARE ENGINEERING', context: 'Obsidian plugin',
    title: 'Research Inbox',
    description: 'Built an Obsidian plugin for capturing arXiv papers as Markdown notes, organizing them by research project, and managing a reading queue. Includes metadata lookup, reading reviews, and local relevance ranking to help decide what to read next.',
    tools: ['TypeScript', 'Obsidian API', 'Markdown'],
    href: 'https://community.obsidian.md/plugins/research-inbox', linkLabel: 'View Obsidian plugin',
  },
  {
    category: 'COMPUTER VISION', context: 'ML capstone',
    title: '3D Gaussian Splatting for Novel View Synthesis',
    description: 'Explored improving 3D Gaussian Splatting with sparse input views, combining diffusion models and monocular depth cues to improve novel-view synthesis.',
    tools: ['3D Gaussian Splatting', 'PyTorch', 'Diffusion models'],
    href: 'https://github.com/Baozpy/CMSC473_3D_Gaussian', linkLabel: 'View project',
  },
  {
    category: 'HUMAN + AI', context: 'ACM SIGCSE 2025',
    title: 'SIGCSE 2025 Research Paper',
    description: 'Examined undergraduate AI literacy at UMD through the OUR Summer Research internship, analyzing relationships between technical AI knowledge and perceptions of risk. Published and presented at ACM SIGCSE 2025.',
    tools: ['AI literacy', 'R', 'NVivo'],
    href: 'https://drive.google.com/file/d/1PZYVS4tUz96Lc9AKLdC-QrCUDICeRBNJ/view', linkLabel: 'Read paper',
  },
  {
    category: 'AI + HEALTHCARE', context: 'Image classification',
    title: 'Brain Tumor Classification',
    description: 'Built a custom CNN and explored transfer learning with models including ResNet to classify brain tumor MRI scans. Used data augmentation and regularization, achieving an F1 score of 0.96.',
    tools: ['TensorFlow', 'OpenCV', 'Transfer learning'],
    href: 'https://github.com/saunakroy/Brain-Tumor-Classification/blob/main/brainML.ipynb', linkLabel: 'View notebook',
  },
];

export const otherProjects = [
  { title: 'TSP Algorithms Implementation', description: 'Implemented and analyzed seven algorithms for the Traveling Salesman Problem, comparing runtime, cost, and efficiency through visualizations.', category: 'Algorithms', href: 'https://github.com/saunakroy/Solving-TSP-HW/blob/main/Saunak_Roy_TSP.ipynb' },
  { title: 'US Wage Analysis', description: 'Analyzed 49 years of US wage data using regression, ANOVA, and t-tests to assess wage impacts and predict trends.', category: 'Data science', href: 'https://github.com/saunakroy/320-Final-Project/blob/main/320wagesfinalproject.ipynb' },
  { title: 'Personal Portfolio Website', description: 'Built with React and Tailwind CSS to present my experience, research, and projects.', category: 'Web development', href: 'https://saunakroy.github.io' },
];

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/saunakroy' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saunak-roy/' },
];
