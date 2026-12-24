export const categories = [
  "All",
  "Writing",
  "Coding",
  "Research",
  "Productivity",
  "Marketing",
  "Data",
];

export const agents = [
  {
    id: "promptcraft",
    name: "PromptCraft",
    tagline: "Turn rough ideas into precise, reusable prompts.",
    description:
      "PromptCraft helps you structure goals, context, constraints, and examples into prompts that work across models.",
    category: "Writing",
    publisher: "Northstar Labs",
    rating: 4.9,
    reviews: 1284,
    price: "Free",
    icon: "✍️",
    accent: "violet",
    featured: true,
    capabilities: ["Prompt optimization", "Tone control", "Reusable templates"],
    demoReply:
      "Here’s a clearer prompt structure: define the outcome, add the context, list constraints, and request a specific format.",
  },
  {
    id: "code-companion",
    name: "CodeCompanion",
    tagline: "A pair programmer for features, refactors, and tests.",
    description:
      "CodeCompanion explains code, drafts implementations, and suggests focused tests for everyday development tasks.",
    category: "Coding",
    publisher: "Stackwise",
    rating: 4.8,
    reviews: 2310,
    price: "Free",
    icon: "💻",
    accent: "blue",
    featured: true,
    capabilities: ["Code explanation", "Refactoring", "Test generation"],
    demoReply:
      "Start with the smallest change that satisfies the requirement, then add tests around the behavior you are changing.",
  },
  {
    id: "deep-research",
    name: "DeepResearch",
    tagline: "Turn a question into a sourced research brief.",
    description:
      "DeepResearch organizes a research question into subtopics, evidence checklists, and a structured summary for further review.",
    category: "Research",
    publisher: "Fieldwork AI",
    rating: 4.7,
    reviews: 986,
    price: "$19/mo",
    icon: "🔎",
    accent: "teal",
    featured: true,
    capabilities: ["Research planning", "Source checklists", "Summaries"],
    demoReply:
      "I would break the question into key claims, supporting evidence, and open questions, then rank each item by confidence.",
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    tagline: "Break big projects into clear next actions.",
    description:
      "TaskFlow turns goals and notes into prioritized task lists with owners, deadlines, and manageable milestones.",
    category: "Productivity",
    publisher: "Daylight Tools",
    rating: 4.6,
    reviews: 754,
    price: "Free",
    icon: "✅",
    accent: "green",
    featured: false,
    capabilities: ["Task planning", "Prioritization", "Reminders"],
    demoReply:
      "Let’s choose the next concrete action, define what done looks like, and remove anything that does not move the goal forward.",
  },
  {
    id: "content-pilot",
    name: "ContentPilot",
    tagline: "Create on-brand drafts for every channel.",
    description:
      "ContentPilot adapts a core idea into channel-specific drafts while preserving your brand voice and key messages.",
    category: "Marketing",
    publisher: "Brightpage",
    rating: 4.5,
    reviews: 643,
    price: "$29/mo",
    icon: "📣",
    accent: "orange",
    featured: false,
    capabilities: ["Drafting", "Brand voice", "Channel adaptation"],
    demoReply:
      "I can keep the core message consistent and adapt the hook, length, and call to action for each channel.",
  },
  {
    id: "data-insight",
    name: "DataInsight",
    tagline: "Make tabular data easier to understand.",
    description:
      "DataInsight summarizes datasets, surfaces notable patterns, and suggests the next analysis to run.",
    category: "Data",
    publisher: "Clearline",
    rating: 4.7,
    reviews: 518,
    price: "$19/mo",
    icon: "📊",
    accent: "indigo",
    featured: false,
    capabilities: ["Data summaries", "Pattern detection", "Visualization ideas"],
    demoReply:
      "I would start with distributions, outliers, and week-over-week changes before suggesting a deeper comparison.",
  },
  {
    id: "meeting-mind",
    name: "MeetingMind",
    tagline: "Turn meeting notes into decisions and owners.",
    description:
      "MeetingMind structures raw notes into decisions, action items, owners, and follow-up questions.",
    category: "Productivity",
    publisher: "Daylight Tools",
    rating: 4.8,
    reviews: 1102,
    price: "Free",
    icon: "🗒️",
    accent: "pink",
    featured: false,
    capabilities: ["Meeting notes", "Action items", "Follow-ups"],
    demoReply:
      "I would separate decisions from action items, assign an owner to each action, and flag anything still unresolved.",
  },
  {
    id: "bug-sentinel",
    name: "BugSentinel",
    tagline: "Review changes for likely defects and security risks.",
    description:
      "BugSentinel reviews pull requests for edge cases, regressions, and common security mistakes with actionable feedback.",
    category: "Coding",
    publisher: "Stackwise",
    rating: 4.9,
    reviews: 1867,
    price: "$29/mo",
    icon: "🛡️",
    accent: "red",
    featured: false,
    capabilities: ["Security review", "Edge cases", "Regression risks"],
    demoReply:
      "I would check input validation, error handling, authorization, and the cases most likely to cause a regression.",
  },
];

export function filterAgents({ query = "", category = "All" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return agents.filter((agent) => {
    if (category !== "All" && agent.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      agent.name,
      agent.tagline,
      agent.description,
      agent.category,
      agent.publisher,
      agent.price,
      ...agent.capabilities,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getAgent(id) {
  return agents.find((agent) => agent.id === id);
}
