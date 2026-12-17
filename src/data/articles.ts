export const writingIntro =
  "I’ve always loved asking questions, especially ones that don’t have straightforward answers. Writing about technology gives me a chance to combine my background in computer science with my love for philosophy, creativity, and human curiosity. Here, I share my thoughts on the things I’m learning, the questions I’m still exploring, and what excites (and sometimes scares) me about the future of technology.";

export const articleTopics = [
  "All",
  "Philosophy & Tech",
  "AI & Future",
  "Engineering",
  "Curiosity",
] as const;

export type ArticleTopic = (typeof articleTopics)[number];
export type ArticleTopicFilter = Exclude<ArticleTopic, "All">;

/**
 * Published writing. Add a new object when a Substack post is live.
 * `url` must be the real post. Do not add invented essays.
 */
export type Article = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  topics: ArticleTopicFilter[];
  pullQuote: string;
  url: string;
};

export const articles: Article[] = [
  {
    id: "appreciate-being-human",
    title: "I work with artificial intelligence, and it makes me appreciate being human",
    excerpt:
      "Some thoughts on God, artificial intelligence, and being human in an increasingly artificial world.",
    date: "Dec 9, 2026",
    readTime: "5 min read",
    topics: ["AI & Future", "Philosophy & Tech", "Curiosity"],
    pullQuote:
      "I want to build technology that gives people more room to be human, rather than technology that makes being human feel like an inconvenience.",
    url: "https://anabindiu.substack.com/p/i-work-with-artificial-intelligence",
  },
];

export type OpenQuestion = {
  id: string;
  topic: ArticleTopicFilter;
  prompt: string;
};

export const openQuestions: OpenQuestion[] = [
  {
    id: "tests-and-trust",
    topic: "Engineering",
    prompt: "When does a test suite start protecting people, and when does it only protect the build?",
  },
  {
    id: "model-reasoning",
    topic: "AI & Future",
    prompt: "What should we ask of a model that writes code, besides a fluent answer?",
  },
  {
    id: "calm-and-honest",
    topic: "Philosophy & Tech",
    prompt: "Can an interface feel calm without hiding the complexity that keeps it honest?",
  },
  {
    id: "workshop-monday",
    topic: "Curiosity",
    prompt: "What should a hands-on AI workshop leave someone able to do on Monday?",
  },
  {
    id: "room-to-be-human",
    topic: "Philosophy & Tech",
    prompt: "Where does a tool give someone more room to be human, and where does it make being human feel inconvenient?",
  },
];
