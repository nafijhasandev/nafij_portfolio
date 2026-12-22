export const sections = ["Home", "About", "Skills", "Projects", "Experience", "Contact"] as const;

export const profile = {
  name: "Nafij Hasan",
  portrait: "/nafij-hasan.jpg",
  achievement: "AI Olympiad · National Round Finalist",
  role: "AI-Driven Software Engineer",
  experience: "1+ Year of Experience",
  email: "nafijhasan.sh@gmail.com",
  github: "https://github.com/nafijhasandev",
  linkedin: "https://www.linkedin.com/in/nafij-hasan-131903337/",
  cv: "", // PDF filename in public/, for example "resume.pdf"
  headline: ["Turning ideas ", "into ", "intelligent", ", ", "reliable software."],
  description:
    "I build web applications and AI-powered features with a focus on clean code, thoughtful user experiences, and dependable delivery.",
  about: [
    "I’m Nafij, a software engineer curious about where people get stuck. I like turning a messy problem into a small feature someone can try, then watching what they do with it.",
    "I use AI to explore alternatives and find edge cases. Before I keep a suggestion, I trace how the code works, check it against the requirements, and write tests for the behavior I expect.",
  ],
  contact: "Have a project in mind, a role to discuss, or an idea for a collaboration? Send me a note.",
};

export const workflow = ["Idea", "AI-Assisted Development", "Human Review", "Testing", "Deployment"];

type CodeExample = {
  language: string;
  file: string;
  lines: string[];
  command: string;
  output: string;
};

export const codeExamples: CodeExample[] = [
  {
    language: "Bash",
    file: "workflow.sh",
    lines: [
      "#!/usr/bin/env bash",
      "steps=(plan build test deploy)",
      'for step in "${steps[@]}"; do',
      "  printf '%s ' \"$step\"",
      "done",
    ],
    command: "bash workflow.sh",
    output: "plan build test deploy",
  },
  {
    language: "C++",
    file: "paths.cpp",
    lines: [
      "#include <iostream>",
      "int main() {",
      "  int paths = 1;",
      "  for (int i = 0; i < 5; ++i)",
      "    paths *= 2;",
      "  std::cout << paths;",
      "}",
    ],
    command: "g++ paths.cpp -o paths && ./paths",
    output: "32",
  },
  {
    language: "C# .NET",
    file: "Scores.cs",
    lines: [
      "using System;",
      "using System.Linq;",
      "",
      "int[] scores = [4, 9, 7, 8];",
      "var best = scores.Max();",
      'Console.WriteLine($"Best: {best}");',
    ],
    command: "dotnet run --file Scores.cs",
    output: "Best: 9",
  },
  {
    language: "Python",
    file: "predict.py",
    lines: [
      "def predict(x):",
      "    score = 2 * x - 1",
      "    return int(score > 0)",
      "",
      "samples = [0.2, 0.9, 0.7]",
      "print([predict(x) for x in samples])",
    ],
    command: "python predict.py",
    output: "[0, 1, 1]",
  },
];

export const processSteps = [
  { title: "Plan", body: "Define the user’s problem and what a good result looks like." },
  { title: "Build", body: "Implement a small change. Use AI to compare approaches when it helps." },
  { title: "Review", body: "Read the diff, question assumptions, and simplify the code." },
  { title: "Test", body: "Check the main path, edge cases, and failure states." },
  { title: "Iterate", body: "Gather feedback after release and use it to guide the next change." },
];

export const skills = {
  sample: true,
  groups: [
    { title: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
    { title: "Backend", items: ["Node.js", "Python", "REST APIs"] },
    { title: "Databases", items: ["PostgreSQL", "Redis", "SQLite"] },
    { title: "AI Integration", items: ["LLM APIs", "Embeddings", "Retrieval"] },
    { title: "Development Tools", items: ["Git", "Docker", "Playwright", "GitHub Actions"] },
  ],
};

export const experience = {
  role: profile.role,
  duration: profile.experience,
  organization: "",
  dates: "",
  responsibilities: "",
  contributions: "",
};

export type Project = {
  slug: string;
  title: string;
  sample: boolean;
  preview: "assistant" | "board" | "automation";
  stack: string[];
  problem: string;
  contribution: string;
  overview: string;
  users: string;
  architecture: string[];
  decisions: string;
  ai: string;
  challenge: string;
  testing: string;
  lessons: string;
  source?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-knowledge-assistant",
    title: "AI Knowledge Assistant",
    sample: true,
    preview: "assistant",
    stack: ["Next.js", "Python", "PostgreSQL", "pgvector"],
    problem: "Finding a single policy in a long handbook can take more time than reading the answer.",
    contribution: "Design a search flow that shows the evidence beside each answer.",
    overview: "A question starts a search across approved documents. The reader gets a short answer with links to the exact passages, or a clear message when the sources are insufficient.",
    users: "New team members looking for guidance and the people who maintain internal handbooks.",
    architecture: ["Question", "Access filter", "Passage search", "Answer + citations"],
    decisions: "Keep document permissions and embeddings in one database so the search can filter by access before selecting passages. Store a page reference with every chunk.",
    ai: "An embedding model finds passages with similar meaning. A language model drafts an answer using those passages. The reader can open each source to verify the wording.",
    challenge: "Two handbook editions could disagree. Preserve the version with each citation and flag conflicts instead of quietly merging the text.",
    testing: "Use a small handbook with known answers. Check citations, unanswered questions, stale versions, and attempts to retrieve a restricted page.",
    lessons: "Compare long and short passages to see when added context helps readers verify an answer and when it hides the relevant sentence.",
  },
  {
    slug: "task-management-platform",
    title: "Full-Stack Task Management Platform",
    sample: true,
    preview: "board",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    problem: "Two teammates can update the same task and accidentally overwrite each other’s changes.",
    contribution: "Plan the task board, update API, and conflict recovery experience.",
    overview: "A shared board lets a team assign work and move tasks between columns. When two edits collide, the person making the second edit can compare versions and decide what to keep.",
    users: "Small project teams coordinating handoffs between design, development, and review.",
    architecture: ["Task board", "Update API", "Version check", "Task history"],
    decisions: "Send the task version with each update. A database transaction checks it before changing the task and recording the edit. The client keeps the draft if that check fails.",
    ai: "Task updates follow deterministic rules. During development, AI could suggest concurrency test cases for a human reviewer to assess.",
    challenge: "An optimistic drag can make a failed update look complete. Return the card to its saved column, keep the draft, and offer a retry.",
    testing: "Open the same task in two sessions and change the owner in both. Verify that the first update survives and the second editor can recover their draft. Repeat using only the keyboard.",
    lessons: "Explore how much information an editor needs to resolve a conflict without losing the context of the task.",
  },
  {
    slug: "developer-workflow-automation",
    title: "Developer Workflow Automation Tool",
    sample: true,
    preview: "automation",
    stack: ["TypeScript", "Node.js", "GitHub Actions"],
    problem: "Running the same release checks by hand makes it easy to miss a step.",
    contribution: "Define a repeatable check runner and a report that explains each failure.",
    overview: "A command-line tool runs a repository’s configured checks locally and in continuous integration. A compact report shows the failed command and where to start investigating.",
    users: "Developers who want the same feedback before opening a pull request and during review.",
    architecture: ["CLI or CI", "Read config", "Run checks", "Exit + report"],
    decisions: "Use one configuration for both environments. Run independent checks in parallel and keep output grouped by command so messages remain readable.",
    ai: "No model is needed to decide whether a check passed. The process exit status is the source of truth.",
    challenge: "A stalled command can block every later step. Give each job a timeout and distinguish cancellation from a test failure in the report.",
    testing: "Use fixture repositories with passing checks, invalid configuration, a failing command, and a timeout. Compare exit codes and report content across local and CI runs.",
    lessons: "Investigate which error details help a developer reproduce a CI failure locally while keeping the report short.",
  },
];
