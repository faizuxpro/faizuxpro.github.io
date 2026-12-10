/**
 * XitPlan case-study content, rewritten from the original 2022 case study (src/data/pre-ai-content.json).
 * Research figures are the secondary-research cards in that case study (source: Think with Google).
 */

const IMG = "/images/xitplan";

export const XP = {
  year: "2022",
  lead: "A savings app that makes money goals social: an accountability partner, small daily goals, and rewards for keeping at it.",
  nda: "A scaled-down, altered version of a real client project, with some features and screens left out. Shared after the NDA expired.",
  meta: [
    { label: "My role", value: "Lead product & UI/UX designer for a fintech startup" },
    { label: "Scope", value: "Research, information architecture, flows, wireframes, visual design, prototype, handover" },
    { label: "Platform", value: "Mobile app, iOS and Android" },
    { label: "Delivered", value: "47 screens, a style guide and an interactive Figma prototype" },
  ],
  hmw: "How might we create a sense of community and support around financial goals, and make it effective, fun and rewarding?",
  problem: [
    "Most people have a money goal: a house, retirement, a dream trip. Every January they set new ones.",
    "Within a few months most give up. Not because they don't know saving matters, but because they don't know where to start, or lose the discipline to follow through alone.",
  ],
  pillars: [
    {
      title: "Accountability",
      text: "Connect friends or family as accountability partners who see your progress and keep you going.",
    },
    {
      title: "Gamification",
      text: "XP points for staying active and finishing goals on time, which unlock features, badges and rewards.",
    },
    {
      title: "Recommendations",
      text: "Personal suggestions based on spending habits, income and goals, to save more and reach goals faster.",
    },
    {
      title: "All-in-one finances",
      text: "Budgets, bill pay, linked bank accounts, balances and transactions in one place.",
    },
  ],
  stats: [
    { value: "6 in 10", text: "smartphone users prefer a finance app over a mobile site." },
    { value: "45%", text: "of finance-app users abandoned an app once it was no longer needed or useful." },
    { value: "58%", text: "say personalised help is a key motivator to consolidate their finances." },
    { value: "81%", text: "of financial consumers want more digital features and would find them useful." },
  ],
  statsSource: "Secondary research. Figures from Think with Google, as cited in the original case study.",
  insights: [
    { title: "Mobile first", text: "People clearly prefer apps to mobile sites for money, so the product was designed for the phone." },
    { title: "Design for staying", text: "Users drop finance apps once they stop feeling useful, so engagement had to be built in, not added later." },
    { title: "Make it personal", text: "Personalisation keeps people coming back, so onboarding starts with a short money-personality quiz." },
  ],
  principles: [
    "Accountability",
    "Self-control",
    "Anchoring bias",
    "Gamification",
    "The Hook Model",
    "Nudge theory",
    "Personalisation",
    "Social proof",
    "Framing effect",
  ],
  images: {
    cover: `${IMG}/cover.webp`,
    personas: `${IMG}/personas.webp`,
    hook: `${IMG}/hook-model.webp`,
    functionality: `${IMG}/functionality.webp`,
    ia: `${IMG}/ia.webp`,
    userflow: `${IMG}/userflow.webp`,
    wireframes: `${IMG}/wireframes.webp`,
    colors: `${IMG}/colors.webp`,
    typography: `${IMG}/typography.webp`,
    components: `${IMG}/components.webp`,
    reward: `${IMG}/reward.webp`,
  },
  prototype:
    "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F4DMfnj3L6dAvA5pGr1BMQg%2FXitPlan-App%3Fpage-id%3D242%253A4205%26node-id%3D242%253A4251%26viewport%3D1072%252C5604%252C2%26scaling%3Dscale-down%26starting-point-node-id%3D242%253A4251%26hide-ui%3D1",
};

export const xpScreen = (n: number) => `${IMG}/screens/${n}.webp`;

export const XP_FLOWS: { title: string; text: string; screens: number[] }[] = [
  {
    title: "Onboarding",
    text: "Five short promises before sign-up: goals, accountability, rewards, personal recommendations and all-in-one finances.",
    screens: [1, 2, 3, 4, 5, 6],
  },
  {
    title: "Money personality",
    text: "Five quick questions decide the tone and the first suggestions, instead of a blank dashboard.",
    screens: [10, 11, 12, 13, 15, 16],
  },
  {
    title: "Goals and an accountability partner",
    text: "Pick what to save for, set the details, then choose a partner, how progress is proven and how often it's reported.",
    screens: [18, 19, 20, 21, 22, 23],
  },
  {
    title: "Everyday use",
    text: "Today's small goals up front, a feed of partners' progress, and rewards that make keeping at it visible.",
    screens: [26, 27, 28, 29, 30, 31],
  },
  {
    title: "Money tools",
    text: "Pay, send, cards, accounts, budgets and analytics behind one simple grid.",
    screens: [32, 33, 35, 36, 43, 44],
  },
  {
    title: "Proof of progress",
    text: "A short video to a partner turns a private milestone into a shared one.",
    screens: [45, 46, 47],
  },
];

export const XP_PROCESS = [
  {
    step: "Research",
    title: "Secondary research",
    text: "Google and fintech data, forums, social media groups and informal talks with potential users.",
  },
  {
    step: "People",
    title: "Personas and empathy maps",
    text: "Built from user research and stakeholder interviews, to design for someone specific rather than everyone.",
  },
  {
    step: "Behaviour",
    title: "Literature review",
    text: "Nine cognitive principles, from accountability to the framing effect, that shaped the features.",
  },
  {
    step: "Scope",
    title: "Prioritisation with the client",
    text: "A feature-priority matrix that showed the client why to start simple and test first.",
  },
  {
    step: "Structure",
    title: "Information architecture",
    text: "Closed card sorting to group a feature-heavy app into navigation people understood.",
  },
  {
    step: "Shape",
    title: "Flows and wireframes",
    text: "User journey, user flow and several rounds of mid-fidelity wireframes, tested and refined.",
  },
  {
    step: "Polish",
    title: "Style guide and prototype",
    text: "Colours, type and components, then a clickable Figma prototype and developer handover.",
  },
];
