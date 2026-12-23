export const sections = ["Home", "About", "Skills", "Projects", "Experience", "Contact"] as const;

const olympiad = { title: "National-level finalist", organization: "AI Olympiad Bangladesh" };

export const profile = {
  name: "Nafij Hasan",
  portrait: "/nafij-hasan.jpg",
  achievement: olympiad.organization + " · " + olympiad.title,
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
    "I’m a full-stack web developer. I got my start building websites with HTML5, CSS, and JavaScript. For Bichitro, my online store project, I built the storefront in Next.js and connected it to a FastAPI backend and a MySQL database.",
    "I’m now learning AI engineering through projects like reflect, a PDF assistant I built to answer questions and link readers to the pages that support each answer.",
    "I’ve also built 2D games in Unity, presented an Internet of Things (IoT) project at the Dhaka divisional contest, and trained in web penetration testing at BCC.",
  ],
  contact: "Have a project in mind, a role to discuss, or an idea for a collaboration? Send me a note.",
};

export const aboutTitles = ["Software Engineer", profile.achievement, "Full Stack Web Developer"];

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
  {
    language: "C",
    file: "sum.c",
    lines: [
      "#include <stdio.h>",
      "int main(void) {",
      "  int sum = 0;",
      "  for (int n = 1; n <= 10; ++n)",
      "    sum += n;",
      '  printf("%d\\n", sum);',
      "  return 0;",
      "}",
    ],
    command: "gcc sum.c -o sum && ./sum",
    output: "55",
  },
];

export const processSteps = [
  { title: "Plan", body: "Define the user’s problem and what a good result looks like." },
  { title: "Build", body: "Implement a small change. Use AI to compare approaches when it helps." },
  { title: "Review", body: "Read the diff, question assumptions, and simplify the code." },
  { title: "Test", body: "Check the main path, edge cases, and failure states." },
  { title: "Iterate", body: "Gather feedback after release and use it to guide the next change." },
];

export const skills = [
  { title: "Languages", items: ["Python", "JavaScript", "TypeScript", "C", "C++", "C#"] },
  { title: "Computer science", items: ["Data Structures and Algorithms"] },
  { title: "Web development", items: ["HTML5", "CSS", "React.js", "Next.js", "Node.js", "FastAPI"] },
  { title: "AI & data", items: ["AI application development", "Prompt engineering", "Data annotation"] },
  { title: "Databases & retrieval", items: ["MySQL", "Qdrant", "ChromaDB", "BM25", "PDF retrieval"] },
  { title: "Tools & platforms", items: ["Unity", "DOTween", "Microsoft Excel"] },
];

export const skillOrbits = [
  ["Python", "FastAPI", "Unity", "Next.js", "MySQL", "React.js"],
  ["C++", "C#", "CSS"],
];

export const experience = [
  {
    organization: "The Data Island",
    location: "Bangladesh branch",
    role: "Software Engineering Intern, Unilever Team",
    summary: "I worked on software used by Unilever at the Bangladesh branch of The Data Island, a Singapore-based company.",
  },
  {
    organization: "Phinix Lab",
    location: "UK · Remote",
    role: "Intern",
    summary: "I built Sudoku, Arrow Escape, and Basketball Game.",
  },
  {
    organization: "Hypertech",
    location: "Remote",
    role: "Unity 2D Game Development",
    summary: "I built Sliding Puzzle: Tiles Merge, Chrome Dino, House Drop, Parking Car, Ball Shooter Basket, and Ramp Car.",
  },
];

export const achievements = [
  olympiad,
  { title: "Founder and General Secretary", organization: "Computer Club, Faridpur Polytechnic Institute" },
  { title: "Campus Ambassador Team Manager", organization: "ICT Olympiad Bangladesh, Season 2" },
  { title: "Leader of the Month, three times", organization: "Bangla Innovator" },
  { title: "Intra-college debate champion", organization: "Faridpur Polytechnic Institute" },
];

export const education = [
  {
    institution: "Faridpur Polytechnic Institute",
    program: "Diploma in Computer Science and Technology",
    details: "CGPA 3.60",
  },
  {
    institution: "Phitron",
    program: "Software Development Track",
    details: "I completed the track with coursework in C, C++, data structures and algorithms, Python, FastAPI, React.js, and MySQL. I practiced problem solving on Codeforces, HackerRank, and LeetCode.",
  },
  {
    institution: "CloudControl24",
    program: "Software Development Training",
    details: "I solved problems in C and C# on Codeforces, Dimik OJ, Toph.co, and LeetCode. I also worked with Unity 2D interfaces, scripting, and DOTween.",
  },
  {
    institution: "BCC",
    program: "Cybersecurity Training in Web Penetration Testing",
    details: "BCC Certified Ethical Hacker",
  },
];

type Study = {
  users: string;
  architecture: string[];
  decisions: string;
  ai?: string;
  challenge: string;
  testing: string;
  lesson: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  preview: "reader" | "shop" | "puzzle" | "residence";
  stack: string[];
  summary: string;
  contribution: string;
  study?: Study;
  source?: string;
  playStore?: string;
};

export const projects: Project[] = [
  {
    slug: "reflect",
    title: "reflect",
    category: "AI reading assistant",
    preview: "reader",
    stack: ["Python", "Qdrant", "BM25", "AI"],
    summary: "A PDF reading assistant that answers questions and links each citation to the original page.",
    contribution: "I built a Python application that searches local PDFs, ranks passages, and uses them to answer a reader’s question. Readers can also enable web search for questions the books don’t cover.",
    study: {
      users: "Readers who want to check the wording in a book without searching through the entire PDF.",
      architecture: ["Question", "Qdrant + BM25", "Ranked passages", "Cited answer"],
      decisions: "BM25 finds exact terms, such as names and technical phrases. Qdrant also finds passages that express the same idea in different words. A ranking step selects passages for the answer.",
      ai: "The language model uses the selected passages to draft a response. Readers can follow a citation to the highlighted text in the PDF.",
      challenge: "A passage can mention the right topic without answering the question. The reader needs to see which source supports each claim, especially when web results are available.",
      testing: "Ask about a known passage using both an exact phrase and a paraphrase. Open each citation, compare it with the answer, then try a question outside the book’s scope with web search off and on.",
      lesson: "A citation is most useful when it takes the reader straight to the sentence they want to verify.",
    },
    source: profile.github + "/reflect",
  },
  {
    slug: "bichitro-ecommerce",
    title: "Bichitro Ecommerce",
    category: "Full-stack web development",
    preview: "shop",
    stack: ["Next.js", "FastAPI", "MySQL"],
    summary: "An ecommerce MVP with a product catalog, cart, customer accounts, checkout, and an admin dashboard.",
    contribution: "I built the storefront and admin dashboard, connected them to a FastAPI backend, and integrated the SSLCOMMERZ sandbox for checkout.",
    study: {
      users: "Shoppers browse products, place orders, and review their order history. Store administrators use a separate dashboard.",
      architecture: ["Next.js storefront", "FastAPI", "MySQL", "Order history"],
      decisions: "Next.js handles the shopper and admin interfaces. FastAPI connects these interfaces to MySQL. The payment sandbox lets developers try the checkout flow without charging a customer.",
      challenge: "A customer can leave the store for hosted checkout and return after a cancellation. The order history needs to reflect what happened to the payment.",
      testing: "Place a sandbox order, cancel another, and check the status of each in the dashboard. Repeat checkout as a guest and as a signed-in customer to check which orders appear in the account.",
      lesson: "Following a single order from cart to dashboard makes it easier to spot where the customer and administrator see different information.",
    },
    source: profile.github + "/bichitro_ecommerce",
  },
  {
    slug: "sliding-puzzle-tiles-merge",
    title: "Sliding Puzzle: Tiles Merge",
    category: "Unity 2D game development",
    preview: "puzzle",
    stack: ["Unity", "C#", "Android"],
    summary: "An offline Android puzzle with touch controls, number and picture modes, and a Google Play release.",
    contribution: "I built the game in Unity using C#. Players slide tiles into an empty space to put numbers in order or reassemble a picture.",
    study: {
      users: "Android players who want a puzzle they can play offline with a touch screen.",
      architecture: ["Touch input", "Check move", "Slide tile", "Check solution"],
      decisions: "Both modes use the same sliding rule. The numbered tiles show their position directly, while picture tiles give the player visual clues about which pieces belong together.",
      challenge: "A tap near the edge of a tile can be ambiguous. The board needs to move only the intended tile and keep every other tile in place.",
      testing: "Try valid and invalid moves at the corners and edges, then solve a board in each mode with the device offline. Check that the final move completes the puzzle.",
      lesson: "Using the same controls in both modes lets players focus on the picture or the number sequence as soon as they switch.",
    },
    source: profile.github + "/sliding_puzzle",
    playStore: "https://play.google.com/store/apps/details?id=com.hypertech.slidingpuzzletilesmerge",
  },
  {
    slug: "smart-residence",
    title: "Smart Residence",
    category: "Inter-college innovation",
    preview: "residence",
    stack: ["IoT"],
    summary: "An Internet of Things project that placed in the top three at the inter-college ASSET innovation competition.",
    contribution: "I presented Smart Residence at the Dhaka divisional contest.",
  },
];
