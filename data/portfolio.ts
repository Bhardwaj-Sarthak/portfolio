export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  liveLabel?: string;
};

export const introLines = [
  "Hi",
  "Sarthak here",
  "Kudos to you for reaching my showcase page!",
  "Hope you enjoy your time here!",
  "Here are some of my works:-",
];

export const coreProjects: ProjectItem[] = [
  {
    title: "Rocket League Replay Analyzer",
    description:
      "Me and my friends enjoy playing Rocket League in our free time and there is a lot of argument about our positioning, so I built an interactive arena viewer for Rocket League replays with playback, heatmaps, movement statistics, tactical zones, and match events.",
    tags: ["Python", "Replay Analytics", "Data Visualization"],
    links: [
      { label: "Live Demo", href: "https://rocket-league-nine.vercel.app/" },
      {
        label: "Source",
        href: "https://github.com/Bhardwaj-Sarthak/Rocket-League",
      },
    ],
  },
  {
    title: "TübiFit",
    description:
      "We built a fitness coach mobile app for a hackathon submission powered by MCP servers and AI models. TübiFit is a mobile-first fitness companion with exercise rep tracking, AI-powered workout planning, nutrition guidance, and pose-based form feedback.",
    tags: ["React", "FastAPI", "MediaPipe", "AI Agents"],
    links: [
      {
        label: "Source",
        href: "https://github.com/Bhardwaj-Sarthak/tuebifit",
      },
    ],
  },
];

export const huggingFaceSpaces: ProjectItem[] = [
  {
    title: "STEM Question Generator",
    description:
      "An interactive AI-powered tool that generates STEM questions through a Gradio interface.",
    tags: ["Hugging Face", "Generative AI", "Gradio"],
    liveLabel: "Built in partnership with EPFL Lausanne",
    links: [
      {
        label: "Open Space",
        href: "https://huggingface.co/spaces/bhardwaj08sarthak/STEM-Question-Generator",
      },
    ],
  },
  {
    title: "Vernacular",
    description:
      "A character-aware game translation pipeline that preserves each character's voice and provides a human review workflow.",
    tags: ["Translation", "LLM", "Gradio"],
    liveLabel: "Built for internal testing at Techyonic",
    links: [
      {
        label: "Open Space",
        href: "https://huggingface.co/spaces/bhardwaj08sarthak/hacktest",
      },
    ],
  },
];

export const publications = [
  {
    title:
      "Marketing at the Margins: How Informal Street Vendors Adapt the Marketing Mix Strategy",
    venue: "International Journal of Research in Social Sciences",
    href: "https://ijrss.org/index.php/ijrss/article/view/645",
    linkLabel: "View Publication",
  },
  {
    title:
      "Extending the Business Model Canvas for Informal Markets: Insights from Street Vendors in Delhi, India",
    venue: "International Journal for Multidisciplinary Research",
    href: "https://www.ijfmr.com/papers/2025/4/50592.pdf",
    linkLabel: "Read PDF",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Bhardwaj-Sarthak" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sarthak-bhardwaj-/",
  },
  {
    label: "Hugging Face",
    href: "https://huggingface.co/bhardwaj08sarthak",
  },
  { label: "Email", href: "mailto:sarthakpurubhardwaj@gmail.com" },
];
