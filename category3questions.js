// Practice quiz questions: New Forms of Marketing and Consumer Well-Being
// Each question: { id, category, stem, options, correctIndex, explanation }
// Categories are used to balance questions across subtopics in the Survivor challenge.

const category3Questions = [
  {
    id: 1,
    category: "consumer_generated_content",
    stem: "Which set is made up of consumer-generated content?",
    options: [
      "Reviews, customer photos, videos, and hashtag posts",
      "Company ads, product pages, and press releases",
      "Retailer descriptions, price tags, and emails",
      "A brand FAQ, ad, and official product video"
    ],
    correctIndex: 0,
    explanation: "Consumer-generated content is created and shared by consumers, including reviews, photos, videos, social posts, and hashtag contributions."
  },
  {
    id: 2,
    category: "consumer_generated_content",
    stem: "What is a common tradeoff between consumer- and brand-generated content?",
    options: [
      "Consumer content can feel authentic but is less controlled; brand content is more controlled but less independent.",
      "Consumer content is always accurate; brand content is always persuasive.",
      "Only consumer content can reach new customers.",
      "Brands cannot review or edit their own content."
    ],
    correctIndex: 0,
    explanation: "Consumer content can provide diverse, relatable perspectives, but brands have less control over quality and message. Brand-created content is easier to shape and standardize, but audiences may see it as less independent."
  },
  {
    id: 3,
    category: "consumer_generated_content",
    stem: "A restaurant's guest photos look less polished than its official photos. What is a likely advantage of the guest photos?",
    options: [
      "They can feel more authentic and show real customer visits.",
      "They guarantee every visit will be the same.",
      "They give the restaurant more control over the image.",
      "They prove the photos represent every customer's experience."
    ],
    correctIndex: 0,
    explanation: "Consumer photos can look more genuine and varied than polished brand images, as in restaurant and GoPro-style examples. The tradeoff is less control over quality, consistency, and which experiences get shared."
  },
  {
    id: 4,
    category: "online_reviews",
    stem: "How can online reviews encourage better products or service?",
    options: [
      "Reviews reveal problems and can affect demand, encouraging improvement.",
      "A high rating proves a product is best for everyone.",
      "Reviews make product quality unimportant.",
      "Low ratings always force a business to close."
    ],
    correctIndex: 0,
    explanation: "Reviews can surface quality problems and influence sales, which creates incentives to improve. They are useful signals, not guarantees of quality or a substitute for considering fit and context."
  },
  {
    id: 5,
    category: "online_reviews",
    stem: "Why might the reviews on a product page fail to represent all customers' experiences?",
    options: [
      "Reviewers self-select, and fake or incentivized posts can skew ratings.",
      "Review sites randomly choose every reviewer.",
      "Everyone who reads a review must post one.",
      "Verified purchases guarantee unbiased reviews."
    ],
    correctIndex: 0,
    explanation: "Reviewers are a self-selected group, not necessarily a representative sample. Incentives, fake reviews, and differences in what customers value can further distort the picture. FTC rules targeting fake reviews aim to discourage deceptive review practices, but reviews still need to be evaluated critically."
  },
  {
    id: 6,
    category: "influencer_marketing",
    stem: "Why may followers find an influencer recommendation more persuasive than a typical celebrity TV ad?",
    options: [
      "Influencers may seem relatable, knowledgeable, and trustworthy.",
      "Followers know influencer posts are never sponsored.",
      "Followers assume every product was scientifically tested.",
      "A large following proves a product is high quality."
    ],
    correctIndex: 0,
    explanation: "Influencers may be perceived as more similar to their audience and as having relevant expertise or trustworthiness. Sponsorship can still affect credibility, so influence is not automatic."
  },
  {
    id: 7,
    category: "influencer_marketing",
    stem: "Which statement best explains why word-of-mouth is often trusted more than influencer posts or celebrity ads?",
    options: [
      "It often comes from someone known and seems less commercially motivated.",
      "It always represents more users than online reviews.",
      "It cannot reflect personal taste or unusual experiences.",
      "It is always independent of the seller."
    ],
    correctIndex: 0,
    explanation: "A recommendation from someone you know can feel personally relevant and less commercially motivated. Word-of-mouth is still one person's perspective, not a guarantee of accuracy."
  },
  {
    id: 8,
    category: "digital_advertising",
    stem: "A sponsored article is designed to look and read like the surrounding site's editorial content. What is this format called?",
    options: ["A native ad", "A hashtag campaign", "A fake discount", "A retargeting ad"],
    correctIndex: 0,
    explanation: "Native ads match the form or style of the surrounding content. Their paid nature should be clearly disclosed so people can recognize the advertising."
  },
  {
    id: 9,
    category: "digital_advertising",
    stem: "A brand invites customers to post photos using a campaign hashtag. What is this tactic mainly designed to encourage?",
    options: [
      "Customer-created posts shared under one tag",
      "Hiding the brand from search engines",
      "Making an ad look like an article",
      "Keeping reviews private"
    ],
    correctIndex: 0,
    explanation: "Hashtag campaigns invite people to create, find, and share posts associated with a brand or topic. They can extend reach while giving the brand less control over what participants post."
  },
  {
    id: 10,
    category: "digital_advertising",
    stem: "What is answer engine optimization (AEO), also called generative engine optimization (GEO)?",
    options: [
      "Making useful content easier for AI answer tools to find and cite",
      "Buying the top spot in every AI answer",
      "Replacing company information with influencer posts",
      "Repeating a brand name in ads"
    ],
    correctIndex: 0,
    explanation: "AEO/GEO focuses on making information useful and accessible to systems that generate answers. It does not guarantee inclusion or placement in an answer."
  },
  {
    id: 12,
    category: "consumer_happiness",
    stem: "Which income increase would generally have a bigger effect on happiness?",
    options: [
      "From $10k to $30k per year",
      "From $110k to $130k per year",
      "Both equally, because each increase is $20k",
      "Neither; income is unrelated to happiness"
    ],
    correctIndex: 0,
    explanation: "The same income increase generally matters more at a lower income. Income is related to well-being, but the benefit of each additional dollar tends to diminish as income rises."
  },
  {
    id: 13,
    category: "consumer_happiness",
    stem: "Which set best matches research-based suggestions for getting more happiness from spending?",
    options: [
      "Buy experiences, treats, time, anticipation, and gifts for others.",
      "Buy status goods and avoid sharing.",
      "Choose objects and compare them often.",
      "Spend more because more always feels better."
    ],
    correctIndex: 0,
    explanation: "Common recommendations include buying experiences, making consumption a treat, buying time, paying before consumption, and investing in others. These are useful principles, not guarantees that every purchase will make someone happier."
  },
  {
    id: 14,
    category: "consumer_happiness",
    stem: "Why can experiential purchases create more lasting happiness than some material purchases?",
    options: [
      "Experiences create memories and shared stories; people may adapt to possessions.",
      "Experiences never become routine.",
      "Experiences are always cheaper.",
      "Objects never create happy memories."
    ],
    correctIndex: 0,
    explanation: "Experiences can support identity, relationships, and positive memories. Material purchases can also bring pleasure, but people may adapt to them or compare them with alternatives."
  },
  {
    id: 15,
    category: "consumer_happiness",
    stem: "People predict that Californians must be happier than people in Michigan or Ohio because of the weather. What concept explains why they may overestimate this difference?",
    options: ["The focusing illusion", "Hedonic adaptation", "Scope neglect", "The endowment effect"],
    correctIndex: 0,
    explanation: "The focusing illusion occurs when attention to one difference, such as weather or an expensive car, makes people overestimate how much it affects overall life satisfaction. People also adapt to many changes over time."
  },
  {
    id: 16,
    category: "deceptive_design",
    stem: "A cancellation button says, 'No, I don't care about saving money,' to make customers feel bad about leaving. What tactic is this?",
    options: [
      "Confirmshaming",
      "Native advertising",
      "Fake scarcity",
      "A hashtag campaign"
    ],
    correctIndex: 0,
    explanation: "Confirmshaming uses judgmental language to pressure a choice. Conversion rate optimization (CRO) tests ways to increase desired actions; a design that improves short-term signups or discourages cancellations can still damage trust, reputation, and retention over time."
  },
  {
    id: 17,
    category: "deceptive_design",
    stem: "The FTC's Amazon Prime lawsuit alleged that customers faced obstacles when enrolling or cancelling. Which design concern does this illustrate?",
    options: [
      "Making cancellation harder than signup",
      "Showing a native ad",
      "Using a reference price",
      "Inviting customer reviews"
    ],
    correctIndex: 0,
    explanation: "The FTC alleged that Amazon used confusing enrollment flows and made Prime cancellation difficult. Click-to-cancel policies aim to make stopping a subscription straightforward; specific legal requirements and litigation outcomes depend on current rules."
  },
  {
    id: 18,
    category: "deceptive_design",
    stem: "A store claims 'only 3 left' when it knows hundreds are available, or displays a made-up original price beside a sale price. What is the central concern?",
    options: [
      "Fake scarcity and false prices can mislead shoppers.",
      "These claims are fine if the product is popular.",
      "Shoppers always ignore urgency claims.",
      "These are examples of customer-created content."
    ],
    correctIndex: 0,
    explanation: "Fake urgency and false reference prices can create a misleading impression about scarcity, time limits, or savings. Whether a specific practice violates a law depends on the facts and applicable rules."
  },
  {
    id: 19,
    category: "charitable_giving",
    stem: "A charity's story about one identifiable child attracts more donations than statistics about thousands of children. This is the:",
    options: [
      "Identifiable victim effect",
      "Scope neglect",
      "Overhead aversion",
      "Hedonic adaptation"
    ],
    correctIndex: 0,
    explanation: "A vivid, identifiable person can evoke more emotion and giving than statistics about a larger group."
  },
  {
    id: 20,
    category: "charitable_giving",
    stem: "A donor chooses a familiar local charity without comparing how much different charities help per dollar. Which conclusion best fits research on charitable giving?",
    options: [
      "Donors often rely on emotion or familiarity and may overlook impact differences.",
      "Most donors compare charity outcomes before giving.",
      "Familiar charities always help the most per dollar.",
      "Overhead alone measures a charity's impact."
    ],
    correctIndex: 0,
    explanation: "Giving is often shaped by emotion, familiarity, and personal connection rather than systematic impact comparison. Donors may underestimate large differences in cost-effectiveness, and overhead by itself does not show how much good a charity accomplishes."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = category3Questions;
}

if (typeof window !== "undefined") {
  window.Category3QuestionBank = category3Questions.map((question) => {
    const options = question.options.map((text, index) => ({ text, correct: index === question.correctIndex }));
    for (let index = options.length - 1; index > 0; index -= 1) {
      const target = Math.floor(Math.random() * (index + 1));
      [options[index], options[target]] = [options[target], options[index]];
    }
    return Object.assign({}, question, {
      options: options.map((option) => option.text),
      correctIndex: options.findIndex((option) => option.correct)
    });
  });
}
