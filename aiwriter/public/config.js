// ====== SETTINGS: yahan sirf brand name / domain badlo ======
window.SITE = {
  name: "WriteFlow",            // <-- final brand name yahan likho
  domain: "",                    // Empty = use the deployed Vercel hostname automatically
  tagline: "Free AI writing tools. No signup.",
  dailyLimit: 15,                // server-enforced daily requests per IP
  maxChars: 5000,
  indexable: true,               // Public production deployment: allow indexing
  contactEmail: ""              // Optional public contact email; set before launch
};

window.TOOLS = [
  { slug: "ai-rewriter", name: "AI Rewriter", icon: "pen", live: true, mode: "rewrite",
    desc: "Rewrite any text so it reads clearer and better.",
    seo: "Free AI Rewriter – Rewrite Text Online",
    tones: true, example: "Our team has been working very hard to make the product better for all the customers who use it every day.",
    tips: ["Paste 1–5 paragraphs for best results.", "Turn on Meaning Lock to ask AI to preserve key facts.", "Pick a tone before you click Rewrite."] },
  { slug: "natural-tone", name: "Natural Tone", icon: "leaf", live: true, mode: "natural",
    desc: "Make stiff or robotic text sound natural and human.",
    seo: "Natural Tone Tool – Make Text Sound Human",
    tones: false, example: "It is of utmost importance that all employees comply with the aforementioned guidelines at all times.",
    tips: ["Great for emails, captions and blog intros.", "Designed to preserve your meaning while improving flow; review the result before using it."] },
  { slug: "grammar-checker", name: "Grammar Checker", icon: "check", live: true, mode: "grammar",
    desc: "Fix grammar, spelling and punctuation errors.",
    seo: "Free Grammar Checker – Fix Errors Online",
    tones: false, example: "Me and him goes to the market yesterday and buyed some vegetable.",
    tips: ["Use 'Explain My Changes' to learn from each fix.", "Works for emails, essays and posts."] },
  { slug: "paraphraser", name: "Paraphraser", icon: "repeat", live: true, mode: "paraphrase",
    desc: "Say the same thing in different words.",
    seo: "Free Paraphrasing Tool – Paraphrase Text Online",
    tones: true, example: "Regular exercise improves heart health, boosts mood and helps people sleep better at night.",
    tips: ["Choose a tone for a different feel.", "Keep Meaning Lock on to help preserve factual details."] },
  { slug: "email-writer", name: "Email Writer", icon: "mail", live: false, desc: "Write clear professional emails fast." },
  { slug: "essay-assistant", name: "Essay Assistant", icon: "cap", live: false, desc: "Outline and improve essays." },
  { slug: "readability-checker", name: "Readability Checker", icon: "gauge", live: false, desc: "Score how easy your text is to read." },
  { slug: "writing-analyzer", name: "Writing Analyzer", icon: "chart", live: false, desc: "Deep stats on style and structure." },
  { slug: "ai-content-review", name: "AI Content Review", icon: "search", live: false, desc: "Review content quality and tone." },
  { slug: "multilingual-tools", name: "Multilingual Tools", icon: "globe", live: false, desc: "Write and improve in many languages." }
];

window.TONES = ["Neutral", "Professional", "Casual", "Friendly", "Formal", "Confident", "Simple", "Creative"];
window.LANGS = ["English", "Urdu", "Hindi", "Arabic", "Spanish", "French", "German"];
