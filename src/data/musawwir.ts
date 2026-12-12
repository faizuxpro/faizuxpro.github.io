/** Content for the Musawwir AI case study (route /projects/urducanvas, also /projects/musawwir-ai). */

const m = (file: string) => `/images/musawwir/${file}`;

export const MW = {
  year: "2023–26",
  lead:
    "Musawwir turns one sentence into an Arabic social post, or a whole campaign, that you can still edit layer by layer. It's my third go at better design tools for right-to-left languages, after an Urdu editor with thousands of users and a fine-tuning experiment that failed usefully.",
  meta: [
    { label: "Role", value: "Solo founder: product, AI pipeline, UX, build" },
    { label: "For", value: "Small businesses in the Gulf posting in Arabic" },
    { label: "Built with", value: "Next.js, FastAPI, PydanticAI, FLUX, Supabase" },
    { label: "Status", value: "Free public beta, plus a Claude connector" },
  ],
  links: [
    { href: "https://musawwir.app", label: "Try musawwir.app" },
    { href: "https://musawwir.app/claude", label: "Musawwir for Claude" },
  ],

  stats: [
    { value: "2,500–3K", text: "UrduCanvas sign-ups in year one, all from search, and almost no buyers." },
    { value: "13 / 75", text: "Test runs a fine-tuned 3B model completed in my capstone. The lesson: invest in the system, not the model." },
    { value: "6 → 8", text: "Critic score on a real run after the AI saw its own render and fixed it." },
    { value: "50+", text: "Ready-made designs, plus 18 Arabic type systems and 12 tools for Claude." },
  ],

  urducanvas: {
    image: m("urducanvas-home.webp"),
    alt: "UrduCanvas homepage: the Urdu poster editor shown with a Nastaliq couplet on a sunset photo",
  },

  /** Web screens for the wide drag row. All 16:10. */
  screens: [
    { src: m("landing.jpg"), title: "Describe it, AI designs it", caption: "The home page leads with the brief box and real examples, not a feature list.", alt: "Musawwir home page with example Arabic posts" },
    { src: m("studio-brief.jpg"), title: "One brief, in any of three languages", caption: "Write in Arabic, English or Roman Urdu, pick a brand kit and format. A prompt coach fills gaps in vague briefs.", alt: "Musawwir studio brief screen" },
    { src: m("editor-inspector.jpg"), title: "A real editor, not a flat image", caption: "Every word is live Arabic text. Change the price, swap the photo, keep the layout.", alt: "Editor with an Arabic headline selected" },
    { src: m("editor-rtl.jpg"), title: "Right-to-left all the way through", caption: "The whole interface flips for Arabic speakers, not just the canvas.", alt: "Editor interface in Arabic, right to left" },
  ],

  agents: [
    { title: "Copywriter", text: "Writes the Arabic headline and body in the brand's voice." },
    { title: "Art director", text: "Picks an idea, a type system and a layout from professional building blocks." },
    { title: "Image agent", text: "FLUX makes the photos. A vision model throws out off-brief shots and fake text." },
    { title: "Critic", text: "Scores the rendered post, lists what to fix, and keeps the best of three." },
  ],

  templates: [
    { src: m("tpl-desert-perfume.webp"), alt: "Desert perfume launch post" },
    { src: m("tpl-kids-dentist.webp"), alt: "Kids' dentist first-visit-free post" },
    { src: m("tpl-founding-day.webp"), alt: "Founding Day greeting with an illustrated mud-brick town" },
    { src: m("tpl-music-night.webp"), alt: "Music night poster with a sunburst arch" },
    { src: m("tpl-running-shoes.webp"), alt: "Running shoes product post with sizes" },
    { src: m("tpl-coding-bootcamp.webp"), alt: "Coding bootcamp enrolment post" },
    { src: m("tpl-eid-kidswear.webp"), alt: "Eid kidswear sale post" },
    { src: m("tpl-desert-safari.webp"), alt: "Desert safari trip offer" },
    { src: m("tpl-cafe-afternoon.webp"), alt: "Afternoon coffee offer with an illustrated cup" },
    { src: m("tpl-orange-juice.webp"), alt: "Fresh orange juice post" },
  ],

  formats: [
    { src: m("juice-story.webp"), label: "Story 9:16", alt: "Orange juice post as a 9:16 story" },
    { src: m("tpl-orange-juice.webp"), label: "Post 4:5", alt: "Orange juice post at 4:5" },
    { src: m("juice-square.webp"), label: "Square 1:1", alt: "Orange juice post as a square" },
    { src: m("juice-post2.webp"), label: "Campaign, post 2", alt: "Second post in the orange juice campaign: buy two, get the third free" },
  ],

  outputs: [
    { src: m("out-coffee.jpg"), alt: "Coffee launch post" },
    { src: m("out-ramadan.jpg"), alt: "Ramadan greeting" },
    { src: m("out-fintech.jpg"), alt: "Fintech app post" },
    { src: m("out-resort.jpg"), alt: "Resort offer" },
    { src: m("out-burger.jpg"), alt: "Burger delivery post" },
    { src: m("out-national-day.jpg"), alt: "National day post" },
    { src: m("out-oud.jpg"), alt: "Oud perfume launch" },
    { src: m("out-honey.jpg"), alt: "Sidr honey post" },
  ],

  decisions: [
    { title: "Hosted models, no fine-tuning", text: "The capstone showed a small fine-tuned model wasn't reliable. Hosted open models keep getting better, so my time went into the pipeline around them." },
    { title: "Code sets every word", text: "Image models can't spell Arabic. Setting type in code fixes that and makes every post editable." },
    { title: "Building blocks, not templates", text: "Fixed templates all looked alike and free-form layouts looked messy. After about ten rounds, the AI composes from a set of professional blocks." },
    { title: "Check every render", text: "Models make layout mistakes they can see but can't predict, so every design is rendered and reviewed before anyone sees it." },
  ],

  lessons: [
    { title: "Usage isn't demand", text: "UrduCanvas had thousands of users and almost no buyers. Musawwir is free in beta, but I'm testing what people would pay for much earlier." },
    { title: "Show the model its work", text: "The biggest quality jump came from giving the model its own render plus measured notes, not from a bigger model." },
    { title: "Measure quality", text: "“Looks better” isn't a metric. Next is a scorer for contrast, spacing and hierarchy to rank designs automatically." },
  ],
};
