// Practice quiz questions: Social Influence & Persuasion
// Revised set per instructor feedback:
//   - Q5 (Asch) reworded to foreground the "people conform to obviously wrong answers" takeaway
//   - Removed the "3 reasons consumers are influenced by others" question
//   - The two compliance-research questions are now framed generally (no researcher named)
//   - Added a new question on correspondence bias
//
// Each question: { id, category, stem, options: [...], correctIndex, explanation }
// categories: "situational_influence" (Part 1) or "persuasion_attitudes" (Part 2)

const category2Questions = [
  // ---------- Part 1: The Power of the Situation & Principles of Influence ----------
  {
    id: 1,
    category: "situational_influence",
    stem: "When explaining other people's behavior, people most often:",
    options: [
      "Overestimate the power of the situation and underestimate personality/disposition",
      "Underestimate the power of the situation and overestimate personality/disposition",
      "Weigh the situation and disposition about equally",
      "Only consider disposition when the behavior is negative",
    ],
    correctIndex: 1,
    explanation:
      "This is the classic finding behind 'the power of the situation': observers tend to over attribute others' behavior to who they are rather than to the circumstances they're in.",
  },
  {
    id: 2,
    category: "situational_influence",
    stem:
      "Research on compliance with direct requests (such as asking a stranger for a small favor or to sign something) has found that people generally:",
    options: [
      "Overestimate how likely someone is to say yes",
      "Underestimate how likely someone is to say yes, meaning they actually have more social influence over others than they realize",
      "Accurately predict compliance rates in advance",
      "Underestimate compliance for small requests but overestimate it for large requests",
    ],
    correctIndex: 1,
    explanation:
      "People tend to lowball their own powers of persuasion: for example, predicting far fewer strangers will agree to a simple in-person favor than actually do.",
  },
  {
    id: 3,
    category: "situational_influence",
    stem:
      "Research comparing how a request is delivered (e.g., face-to-face vs. email or phone) has found that people generally:",
    options: [
      "Correctly anticipate that face-to-face requests work dramatically better than remote ones",
      "Underestimate how much the medium of a request matters, assuming a remote request (email, phone) will work nearly as well as asking in person",
      "Overestimate how much the medium of a request matters",
      "Believe remote requests are always more effective because they feel less confrontational",
    ],
    correctIndex: 1,
    explanation:
      "People tend to think the content of the request is what matters most and discount just how much more persuasive it is to ask face-to-face; another way people underestimate the power of the situation.",
  },
  {
    id: 4,
    category: "situational_influence",
    stem:
      "In the Good Samaritan experiment, seminary students were asked to walk to another building to give a talk, in some cases about the Good Samaritan parable. What factor mattered most for whether they stopped to help a person in apparent distress along the way?",
    options: [
      "Whether they were about to give the Good Samaritan talk specifically, which primed them to think about helping",
      "Whether they had been told they were running late",
      "Their individual religiosity",
      "Whether they were walking alone or with a classmate",
    ],
    correctIndex: 1,
    explanation:
      "Being in a hurry was by far the strongest predictor of helping; even students about to speak on the Good Samaritan parable itself were much less likely to stop if they thought they were late.",
  },
  {
    id: 5,
    category: "situational_influence",
    stem: "Asch's line-judgment experiments, in which participants are asked to judge the length of a line after hearing several other people answer the same question, are most famous for demonstrating that:",
    options: [
      "People almost never conform to a group's answer when the correct answer is obvious",
      "People conform to a group's answer only when the task is very difficult and ambiguous",
      "A substantial share of people will go along with a group's answer even when it is clearly, obviously wrong",
      "Conformity disappears once the task involves a simple, objective comparison like line length",
    ],
    correctIndex: 2,
    explanation:
      "The striking and somewhat alarming takeaway is that people will often publicly agree with a group's answer even on an unambiguous, objectively verifiable task, simply because of social pressure.",
  },
  {
    id: 6,
    category: "situational_influence",
    stem: "Milgram's obedience experiment is best known for showing that:",
    options: [
      "Most people refuse to harm others even under direct orders",
      "A majority of ordinary participants were willing to administer what they believed were dangerous or even lethal electric shocks when instructed by an authority figure",
      "Obedience only occurs when the authority figure is physically threatening",
      "Participants stopped as soon as the 'learner' expressed any discomfort",
    ],
    correctIndex: 1,
    explanation:
      "Milgram's results surprised even experts: a large majority of participants continued administering shocks to the maximum voltage when prompted by an experimenter in a lab coat, illustrating the power of perceived authority.",
  },
  {
    id: 7,
    category: "situational_influence",
    stem:
      "A skincare brand sends free samples to influencers with no strings attached, hoping they'll feel obligated to post about the product. This relies most directly on which principle of influence?",
    options: ["Reciprocity", "Scarcity", "Authority", "Social proof"],
    correctIndex: 0,
    explanation:
      "Reciprocity is the norm that we feel obligated to repay what others give us, even an unsolicited gift.",
  },
  {
    id: 8,
    category: "situational_influence",
    stem:
      'An ad claims "only 3 left in stock" or "offer ends tonight." This is leveraging which principle of influence?',
    options: ["Commitment and consistency", "Scarcity", "Unity", "Liking"],
    correctIndex: 1,
    explanation:
      "Scarcity increases perceived value and urgency by suggesting an item or opportunity is limited.",
  },
  {
    id: 9,
    category: "situational_influence",
    stem:
      "A salesperson gets a customer to agree to a small request (take a short survey), then later asks for a much bigger commitment (buy a subscription). This sequence is the:",
    options: [
      "Door-in-the-face technique, based on reciprocity",
      "Foot-in-the-door technique, based on commitment and consistency",
      "Lowball technique, based on authority",
      "That's-not-all technique, based on social proof",
    ],
    correctIndex: 1,
    explanation:
      "Foot-in-the-door starts small and escalates; agreeing to the first small request makes people more likely to agree to a larger, consistent follow-up request.",
  },
  {
    id: 10,
    category: "situational_influence",
    stem:
      "A charity first asks you to donate $500 to sponsor a child for a year; when you decline, they ask if you could instead just donate $20. You're now more likely to say yes than if they'd led with the $20 ask alone. This is the:",
    options: [
      "Foot-in-the-door technique, based on commitment and consistency",
      "Door-in-the-face technique, based on reciprocity",
      "Lowball technique, based on scarcity",
      "Door-in-the-face technique, based on commitment and consistency",
    ],
    correctIndex: 1,
    explanation:
      "Door-in-the-face opens with a large request expected to be refused, then 'concedes' to a smaller one; the requester's concession triggers a felt obligation to reciprocate by agreeing.",
  },
  {
    id: 11,
    category: "situational_influence",
    stem:
      'A car dealer gets a buyer to agree to a great price, has them wait while "finalizing paperwork," then comes back saying the manager wouldn\'t approve that price, raising it slightly, and the buyer still goes through with the purchase. This is the:',
    options: [
      "Door-in-the-face technique",
      "Lowball technique, based on commitment and consistency",
      "That's-not-all technique, based on reciprocity",
      "Foot-in-the-door technique",
    ],
    correctIndex: 1,
    explanation:
      "Lowball gets someone to agree to a deal, then changes the terms unfavorably; because the person has already mentally committed, they often go through with it anyway.",
  },
  {
    id: 12,
    category: "situational_influence",
    stem:
      'A TV infomercial says "but wait, there\'s more, we\'ll also throw in a second set of knives, free," before the viewer has even had a chance to respond to the original offer. This is the:',
    options: [
      "Lowball technique, based on scarcity",
      "That's-not-all technique, based on reciprocity",
      "Door-in-the-face technique, based on authority",
      "Foot-in-the-door technique, based on commitment and consistency",
    ],
    correctIndex: 1,
    explanation:
      "Adding a bonus before the person responds functions like a small unsolicited gift, triggering reciprocity and making a 'yes' more likely.",
  },
  {
    id: 13,
    category: "situational_influence",
    stem:
      "A salesperson mentions they grew up in the same hometown as the customer and compliments their taste before making a pitch. This illustrates:",
    options: [
      "Authority principle",
      "Reciprocity principle",
      "Similarity and ingratiation, based on the liking principle",
      "The foot-in-the-door technique",
    ],
    correctIndex: 2,
    explanation:
      "We're more easily persuaded by people we like, and similarity plus flattery (ingratiation) are two well-documented ways to increase liking.",
  },

  // ---------- Part 2: Persuasion & Attitude Change ----------
  {
    id: 14,
    category: "persuasion_attitudes",
    stem: 'Which of the following best describes a "strong" attitude?',
    options: [
      "It is held by a large percentage of the population",
      "It comes to mind quickly and automatically, and is more resistant to change",
      "It is always a positive (rather than negative) evaluation",
      "It was formed only through the central route",
    ],
    correctIndex: 1,
    explanation:
      "Attitude strength is about accessibility and stability, not about the specific valence (positive/negative) or how popular the view is.",
  },
  {
    id: 15,
    category: "persuasion_attitudes",
    stem:
      "According to the Elaboration Likelihood Model (ELM), consumers are more likely to use the central route to persuasion (carefully evaluating argument quality) when they have:",
    options: [
      "Low motivation and low opportunity/attention",
      "High motivation and high opportunity/attention to process the message",
      "A peripheral cue like an attractive spokesperson",
      "Low involvement with the product category",
    ],
    correctIndex: 1,
    explanation:
      "The central route requires both wanting to think about the message (motivation) and being able to (opportunity/attention); without both, consumers default to the peripheral route.",
  },
  {
    id: 16,
    category: "persuasion_attitudes",
    stem:
      "A detailed ad comparing a laptop's battery life, processor speed, and price to competitors is an example of a:",
    options: ["Central route argument", "Peripheral route cue", "Descriptive belief", "Correspondence bias"],
    correctIndex: 0,
    explanation:
      "Specific, substantive product information that requires evaluation is a central route argument, aimed at consumers with the motivation and ability to think it through.",
  },
  {
    id: 17,
    category: "persuasion_attitudes",
    stem:
      "An ad featuring an attractive celebrity, upbeat music, and a large number of (unexamined) claims, with no real detail about the product itself, is relying on the:",
    options: ["Central route", "Peripheral route", "Theory of planned behavior", "Correspondence bias"],
    correctIndex: 1,
    explanation:
      "Peripheral cues (attractiveness, authority, mere number of claims) let consumers form a quick judgment without deeply processing the message content, typically when motivation or ability is low.",
  },
  {
    id: 18,
    category: "persuasion_attitudes",
    stem:
      "In an impression-formation study, one group heard a person described with positive traits first and negative traits last; another group heard the identical traits in reverse order (negative first, positive last). The result was:",
    options: [
      "Both groups rated the person identically, since the same traits were presented either way",
      "The group that heard negative traits first formed a more negative overall impression",
      "The group that heard negative traits first formed a more positive overall impression",
      "Order had no effect once both groups heard all the traits",
    ],
    correctIndex: 1,
    explanation:
      "This demonstrates a primacy effect: first impressions carry disproportionate weight in shaping an overall evaluation, even when the full set of information is the same.",
  },
  {
    id: 19,
    category: "persuasion_attitudes",
    stem:
      "If you see someone give one rude reply or stumble over one sentence, and you conclude that the person simply 'is a rude person' or 'is a clumsy person' by nature rather than considering the situation (a bad day, nervousness, etc.), you've likely committed:",
    options: [
      "The elaboration likelihood bias",
      "Correspondence bias",
      "The foot-in-the-door technique",
      "Implicit attitude bias",
    ],
    correctIndex: 1,
    explanation:
      "Correspondence bias is the tendency to infer that someone's behavior reflects a stable underlying trait, even from just one action, rather than considering situational factors that might explain it.",
  },
  {
    id: 20,
    category: "persuasion_attitudes",
    stem:
      'The Theory of Planned Behavior argues that attitudes alone (e.g., "I like that upscale restaurant best") often fail to predict actual behavior because behavior is also shaped by:',
    options: [
      "Subjective norms and perceived behavioral control, along with attitude and behavioral intention",
      "Descriptive beliefs and inferential beliefs only",
      "The elaboration likelihood model",
      "Correspondence bias alone",
    ],
    correctIndex: 0,
    explanation:
      "The theory's four key variables are attitude toward the behavior, subjective norms (e.g., friends want to go somewhere else), perceived behavioral control (e.g., it's too far, no car, too expensive), and behavioral intention, which together predict behavior better than attitude by itself.",
  },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = category2Questions;
}

if (typeof window !== "undefined") {
  window.Category2QuestionBank = category2Questions;
}
