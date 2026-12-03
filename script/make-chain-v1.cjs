// Builds chain-v1.json for the Bisleri script. Every *_quote is an exact substring of SCRIPT-v1.md.
const fs = require("fs");
const c = JSON.parse(fs.readFileSync(__dirname + "/chain-v1.base.json", "utf8"));
const Q = {
  q: "So how does the brand a country buys without thinking, in a record year, end up in court over a single batch",
  proverb: "when a brand is the whole category, one doubt becomes everyone's doubt"
};

c.title = "The Troubles of Bisleri";
c.cdl = {
  packaging_question: "Why is India's default water brand in court over a single batch?",
  question: "How does the brand a country buys without thinking, in a record year, end up in court over a single batch?",
  viewer_prior: "Either your Bisleri bottle is poison, or Ambani's Reliance is behind it, or Bisleri is finished.",
  destination_hint: "one batch, two labs and a regulator",
  destination_quote: "over a single batch",
  question_quote: Q.q,
  first_payoff_quote: "the vendor calls out, \"Bisleri paani,\" and you hand over twenty rupees",
  withheld: [],
  closed_in: "B9",
  candidates: [
    { question: "How does the brand a country buys without thinking, in a record year, end up in court over a single batch? One paradox, two lazy guesses killed, a chain of loops.", scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 1, scalable: 1 }, chosen: true },
    { question: "Is Reliance behind the FSSAI cases against Bisleri? A suspect story; no source supports it.", scores: { specific: 1, breaks_prior: 1, lands_on_viewer: 1, shape_hintable: 0, unspoiled: 1, deliverable: 0, scalable: 0 } },
    { question: "Is your Bisleri bottle safe? A consumer-advice story that the evidence cannot answer for any bottle.", scores: { specific: 1, breaks_prior: 0, lands_on_viewer: 1, shape_hintable: 0, unspoiled: 1, deliverable: 0, scalable: 0 } },
    { question: "How did Bisleri fall? A fall story; the company has published no result showing a fall.", scores: { specific: 1, breaks_prior: 0, lands_on_viewer: 1, shape_hintable: 1, unspoiled: 1, deliverable: 0, scalable: 1 } }
  ]
};
c.round11 = true; c.round13 = true; c.round14 = true; c.round15 = true; c.round16 = true;

const hookOpp = "groundwater|tap|regulator|FSSAI|sample";
c.conflict.core = {
  intent: "Bisleri became the default brand for water, which made it the first name anyone checks; in a year when the rules had lost a guard and the price of a bottle was squeezed, two disputed lab results on two batches became a national story.",
  proverb: "When a brand is the whole category, one doubt becomes everyone's doubt.",
  proverb_quote: Q.proverb,
  archetype: "A",
  said_before: { beat: "B7", quote: Q.proverb },
  climax_beat: "B7",
  picture_words: ["xerox", "platform", "vendor"],
  strength: {
    trait: "default",
    rise_quote: "That made Bisleri the default, the bottle you buy without thinking",
    break_quote: "The strength that made Bisleri the default is the same thing that turned one doubt into everyone's"
  }
};
c.conflict.macro = {
  status_quo: { beat: "B1", quote: "That made Bisleri the default, the bottle you buy without thinking" },
  disruption: { beat: "B3", quote: "But when the BIS mark went, one regulator was left holding all of it" },
  gears: { beat: "B5", quote: "The reason for \"unsafe\" had changed" },
  upgraded: { beat: "B9", quote: "When a brand is the whole category, one doubt becomes everyone's doubt" }
};
c.conflict.hook = {
  subject: "Bisleri",
  proxy: "you|buyer",
  vector: "you|Bisleri",
  opposes: hookOpp,
  contrast_terms: ["without thinking", "record", "court"],
  anchor_quote: "the vendor calls out, \"Bisleri paani,\" and you hand over twenty rupees",
  motive_quote: "A clear bottle proves nothing, so India's food regulator tests samples in a lab",
  obstacle_quote: "so you can't trust the tap",
  reason_quote: "Its pitch is the one thing you can't check for yourself: that the bottle is safe",
  desire_quote: "Bisleri became the answer",
  expected_quote: "its profit was a record 317 crore rupees",
  rug_quote: "But on 22 November 2026, it said it would take Bisleri to court over one water sample",
  lazy_quote: "I found no source that says so",
  proof_quote: "Reuters says the same checks now cover Reliance's water too",
  credibility_quote: "The regulator says one batch from Goa is involved",
  handoff_quote: Q.q
};
c.conflict.not_loops = [];
c.conflict.physical_extra = ["bottle", "bottles", "jar", "plant", "plants", "lab", "labs", "carton", "cap", "plastic", "platform", "vendor", "magazine", "samples", "sample", "batch", "shelf", "phone", "paperwork", "water", "notice", "website"];

const loop = (id, beat, vector, opposes, q, anchors, hinge, extra = {}) => Object.assign({
  id, beat, vector, opposes,
  baseline_quote: q[0], commit_quote: q[1], collision_quote: q[2], action_quote: q[3], backfire_quote: q[4], payoff_quote: q[5], handoff_quote: q[6],
  anchors, serves: extra.serves || "builds", serves_why: extra.why, hinge
}, extra.more || {});

c.conflict.loops = [
  loop("K1", "B1", "Ramesh Chauhan|Chauhan|Bisleri", "Coca-Cola|PepsiCo|Kinley|Aquafina",
    ["In 1993, Coca-Cola came back to India",
      "the obvious move was to push water harder",
      "But around 2000, Kinley and Aquafina arrived, owned by Coca-Cola and PepsiCo, with big money behind them",
      "So Bisleri built plants, and pushed the big packs the giants barely sold",
      "But winning like that has a side effect",
      "That made Bisleri the default, the bottle you buy without thinking",
      "But the magazine's headline said it plainly: your bottled water is contaminated by pesticides"],
    [{ kind: "object", quote: "the 20-litre jar for homes and offices" }, { kind: "unit", quote: "for about four lakh rupees" }, { kind: "schema", quote: "Think of Xerox" }],
    { kind: "constraint", s1_quote: "But in February 2003, a Delhi lab tested 17 brands of bottled water, and Bisleri was third from the bottom", s2_quote: "But the magazine's headline said it plainly: your bottled water is contaminated by pesticides" },
    { why: "makes the strength: the default name that everyone has to trust", more: { high_quote: "Business Today says Bisleri is the biggest by far in those big packs, with about 90 percent of the organised market" } }),
  loop("K2", "B2", "you|parent|Bisleri", "Centre for Science and Environment|lab|standard|pesticide",
    ["If you were a Delhi parent in 2003, you bought Bisleri for your children",
      "The obvious move was to point at the Indian standard",
      "But India's standard had no number in it",
      "So the lab chose the European limit instead",
      "But the same lab then tested Mumbai, and Bisleri and Kinley did better there",
      "So in 2003, if you asked what \"safe\" meant, there was no number to give you",
      "In October 2024, India dropped the rule that packaged water must carry the BIS mark, a check every bottle had to show until then"],
    [{ kind: "object", quote: "you opened that magazine" }, { kind: "unit", quote: "79 times the European limit" }],
    { kind: "constraint", s1_quote: "In October 2024, India dropped the rule that packaged water must carry the BIS mark, a check every bottle had to show until then", s2_quote: "A month later, the food regulator named packaged water a high-risk food" },
    { why: "the first time a Bisleri number made headlines: it shows that 'safe' depends on who sets the number", more: { ends_low_why: "A pesticide scare has no height to fall from; this loop ends on the gap in the rules because the next loop is a regulator, not a rival." } }),
  loop("K3", "B3", "owner|plant|industry", "BIS|FSSAI|regulator|rules",
    ["Picture the owner of a bottling plant in 2024",
      "That was the obvious move, and the government agreed",
      "But when the BIS mark went, one regulator was left holding all of it",
      "On 29 November 2024, FSSAI ordered packaged water onto its high-risk list",
      "But there's no second guard beside it any more",
      "But it's my reading of why one regulator's lab now carries so much weight",
      "In September 2025, three things hit Bisleri in one week"],
    [{ kind: "object", quote: "Two sets of paperwork" }, { kind: "unit", quote: "an inspection every year, and a third-party audit every year" }],
    { kind: "constraint", s1_quote: "In September 2025, three things hit Bisleri in one week", s2_quote: "On 22 September, the tax on packaged water was cut to 5 percent" },
    { why: "the rules lost a guard: the regulator that inspects also tests and prosecutes", more: { ends_low_why: "A rule change has no height to fall from; this loop ends on its cost because the next loop opens on a tax cut and a price war." } }),
  loop("K4", "B4", "you|Bisleri", "Reliance|Campa Sure",
    ["At the shop, you saw the price of water fall",
      "The obvious move for Bisleri was to do the same and sell more",
      "But that same month, Reliance launched Campa Sure: one litre for 15 rupees, when rivals charged about 20",
      "On the 27th, in Goa, Bisleri made a batch of water numbered GO 270",
      "But on the 30th, FSSAI took six samples from the plant",
      "They land in the same week, and that's all the dates show",
      "But the sample was going to a second lab"],
    [{ kind: "object", quote: "FSSAI took six samples from the plant" }, { kind: "unit", quote: "one litre for 15 rupees, when rivals charged about 20" }, { kind: "schema", quote: "Jio's free data forced rivals to merge, exit or cut prices" }],
    { kind: "decision", s1_quote: "After the first result, Bisleri appealed, on 22 November 2025", s2_quote: "But the sample was going to a second lab" },
    { why: "kills the Reliance guess on the dates and shows the price squeeze that sits under the trust claim" }),
  loop("K5", "B5", "Bisleri", "FSSAI|referral lab|lab",
    ["Five of Bisleri's six sample bottles had passed",
      "So Bisleri did the obvious thing and appealed, because under the law a company can ask for a referral lab",
      "But the referral lab, the National Food Laboratory in Navi Mumbai, found the bromate within the limit",
      "So Bisleri went to its own FSSAI-approved lab, which also found bromate within the limit",
      "But then, Bisleri says, nothing came back",
      "The reason for \"unsafe\" had changed: it was PAHs now, not bromate",
      "Bisleri says it never received a notice, and couldn't find one on FSSAI's website"],
    [{ kind: "object", quote: "Five of Bisleri's six sample bottles had passed" }, { kind: "unit", quote: "at 12 micrograms a litre, against a limit of 10" }],
    { kind: "constraint", s1_quote: "Bisleri says it never received a notice, and couldn't find one on FSSAI's website", s2_quote: "But in March 2026, a war made its bottles cost more" },
    { why: "the first collision proper: two labs, two reasons, one verdict", more: { ends_low_why: "The Goa dispute ends on a silence with no height to fall from; the next loop opens on a war that raised costs." } }),
  loop("K6", "B6", "Bisleri|Angelo George", "Campa Sure|Reliance|costs",
    ["In March 2026, Bisleri's costs jumped",
      "Raising the price was the obvious move, and Bisleri raised it by 11 percent",
      "But that wiped out the tax cut, and it came while Campa Sure sold a litre for 15",
      "Smaller makers raised prices too",
      "But the head of one premium brand told Reuters most manufacturers were absorbing much of the cost",
      "So Bisleri can't win on price: a litre at 20 rupees against 15",
      "The batch it named had been made 14 months earlier, in Goa"],
    [{ kind: "object", quote: "A carton of 12 one-litre bottles went from 216 rupees to 240" }, { kind: "unit", quote: "a litre at 20 rupees against 15" }],
    { kind: "constraint", s1_quote: "But on Sunday 22 November 2026, FSSAI announced it had sanctioned a prosecution", s2_quote: "The batch it named had been made 14 months earlier, in Goa" },
    { why: "the price squeeze leaves trust as the extra five rupees", more: { high_quote: "Reuters says Bisleri still holds about a third of the market" } }),
  loop("K7", "B7", "you|Bisleri", "FSSAI|regulator|labs",
    ["On Sunday, you opened your phone and saw that India's food regulator would prosecute Bisleri",
      "Anyone would read that as: your bottle isn't safe",
      "But on Monday, FSSAI itself said only one sample from one batch, GO 270, was non-compliant",
      "On Tuesday, Bisleri said it makes more than 50,000 batches a year",
      "But then came the second case",
      "And that's the pattern: when a brand is the whole category, one doubt becomes everyone's doubt",
      "Then FSSAI widened the test to the whole country"],
    [{ kind: "object", quote: "coliform bacteria in batch PB201, from the Telipara plant in Jalpaiguri, West Bengal" }, { kind: "unit", quote: "more than 50,000 batches a year" }],
    { kind: "constraint", s1_quote: "Then FSSAI widened the test to the whole country", s2_quote: "On Wednesday 25 November, FSSAI's chief executive, Rajit Punhani, said testing of packaged water had started all over the country" },
    { why: "the climax: the brand is the whole category, so one doubt becomes everyone's", more: { ends_low_why: "This is the climax: the loop ends on the cost to the name and there is no height left to show before the aisle is widened." } }),
  loop("K8", "B8", "Rajit Punhani|FSSAI", "PepsiCo|Tata Consumer|Coca-Cola|Reliance|brands",
    ["On Wednesday 25 November, FSSAI's chief executive, Rajit Punhani, said testing of packaged water had started all over the country",
      "Anyone would read that as: the regulator is after Bisleri",
      "But the net is wider",
      "FSSAI has also asked states to step up inspections and sampling",
      "But a failed sample isn't rare",
      "What's rare is a failed sample from the name everyone buys",
      "Any claim about the damage is a guess"],
    [{ kind: "object", quote: "testing of packaged water had started all over the country" }, { kind: "unit", quote: "roughly one in six samples the regulator tested from 2022 to 2025 failed key standards" }],
    { kind: "decision", s1_quote: "Nobody has published sales, distributor or switching figures since 22 November", s2_quote: "Any claim about the damage is a guess" },
    { why: "widens the case to the category and says what nobody knows yet" })
];

c.ladder = [
  { rung: 1, promise: "Whether there is a Reliance link", payoff_beat: "B4", payoff_quote: "Two things in the same week isn't a cause" },
  { rung: 2, promise: "What exactly the Goa lab found", seed_quote: "In one, your bottle is poison", payoff_beat: "B5", payoff_quote: "The reason for \"unsafe\" had changed" },
  { rung: 3, promise: "What is known and what is not", seed_quote: "The regulator says one batch from Goa is involved", payoff_beat: "B9", payoff_quote: "Here is what is not known" }
];
c.bonuses = [{ what: "The BIS mark dropped and packaged water made a high-risk food (Oct and Nov 2024)", beat: "B3", quote: "On 29 November 2024, FSSAI ordered packaged water onto its high-risk list" }];
c.peak_reveal = { beat: "B5", quote: "The reason for \"unsafe\" had changed" };
c.hero_numbers = [
  { id: "N1", beat: "B5", value: "12 micrograms", stake_quote: "Five of Bisleri's six sample bottles had passed", comparator_quote: "against a limit of 10", landing_quote: "At the shop, you'd never see the difference" },
  { id: "N2", beat: "B7", value: "50,000 batches", stake_quote: "On Tuesday, Bisleri said it makes more than 50,000 batches a year", comparator_quote: "only one sample from one batch, GO 270, was non-compliant", landing_quote: "From your phone, you couldn't tell which batch it was" },
  { id: "N3", beat: "B6", value: "20 rupees", stake_quote: "Raising the price was the obvious move, and Bisleri raised it by 11 percent", comparator_quote: "while Campa Sure sold a litre for 15", landing_quote: "Back on the platform, what you pay extra for is trust" }
];
c.humans = [
  { id: "H1", name: "Ramesh Chauhan", role: "protagonist", aliases: ["Chauhan"], tags: ["A cola maker named Ramesh Chauhan", "Chauhan's family company"], want_quote: "chose to sell the brands he had built", detail_quote: "Thums Up, Limca, Gold Spot and Maaza went to Coca-Cola", stake_quote: "He kept the water" },
  { id: "H2", name: "Angelo George", role: "counterpart", aliases: ["George"], tags: ["Bisleri's chief executive"], want_quote: "packaging costs had jumped by over 70 percent in a fortnight", detail_quote: "told Reuters packaging costs had jumped", stake_quote: "Bisleri raised it by 11 percent" },
  { id: "H3", name: "Rajit Punhani", role: "counterpart", aliases: ["Punhani"], tags: ["FSSAI's chief executive"], want_quote: "so I think it will take at least a month, or two", detail_quote: "said testing of packaged water had started all over the country", stake_quote: "all of them now sit under the same checks" },
  { id: "H4", name: "Delhi parent", role: "witness", aliases: ["parent"], tags: ["a Delhi parent in 2003"], want_quote: "you bought Bisleri for your children", detail_quote: "you opened that magazine", stake_quote: "79 times the European limit", cost_quote: "even in the bottle you trusted" }
];
c.audience = { known_terms: ["crore", "lakh", "Reuters", "FSSAI", "Reliance", "Jio", "Coca-Cola", "PepsiCo", "Tata Consumer", "IIM Ahmedabad", "Business Today", "Kinley", "Aquafina", "PTI", "Goa", "Mumbai", "Delhi"], note: "never glossed (K7)" };
c.not_cast = ["Bisleri", "Thums Up", "Limca", "Gold Spot", "Maaza", "Kinley", "Aquafina", "Aquaplus", "Campa Sure", "Campa", "Jio", "Mukesh Ambani", "Ambani", "Reliance", "FSSAI", "BIS", "PAHs", "PAH", "GO 270", "PB201", "Xerox", "Telipara", "Jalpaiguri", "West Bengal", "Navi Mumbai", "National Food Laboratory", "Centre for Science and Environment", "European", "Indian", "India", "Delhi", "Mumbai", "Goa", "Sunday", "Monday", "Tuesday", "Wednesday", "Saturday", "Business Today", "Coca-Cola", "PepsiCo", "Tata Consumer", "IIM Ahmedabad", "Reuters", "Open", "March", "September", "October", "November", "February", "August", "Picture", "Think", "Researchers", "Many", "Raising", "Smaller", "Five", "Both", "Nobody", "Analysts", "Water"];
c.one_off_names = [
  { name: "Mukesh Ambani", why: "the suspect the online stories name; said once in the hook so the guess can be put down" },
  { name: "Angelo George", why: "Bisleri's chief executive, the one named voice on the price rise" },
  { name: "Rajit Punhani", why: "FSSAI's chief executive, the one named voice on the nationwide test" }
];
c.concepts = [];
c.counted_sets = [
  { claim_quote: "three things hit Bisleri in one week", kind: "forward", items: ["the tax on packaged water was cut", "Reliance launched Campa Sure", "FSSAI took six samples"] },
  { claim_quote: "Two things in the same week", kind: "backward", items: ["Reliance launched Campa Sure", "FSSAI took six samples"] }
];
c.viewer_stakes = [
  { beat: "B0", kind: "mirror", quote: "You open the bottle without thinking" },
  { beat: "B4", kind: "mirror", quote: "At the shop, you saw the price of water fall" },
  { beat: "B7", kind: "you-do-this-too", quote: "you opened your phone and saw that India's food regulator would prosecute Bisleri" },
  { beat: "B9", kind: "learning", quote: "Next time the vendor calls out \"Bisleri paani,\" you'll probably still hand over twenty rupees" }
];
c.persona = {
  stance: "earnest about facts and people, aloof about verdicts and heroes",
  earnest: [
    { beat: "B2", quote: "If you were a Delhi parent in 2003, you bought Bisleri for your children" },
    { beat: "B5", quote: "Bisleri says it never received a notice" },
    { beat: "B8", quote: "Any claim about the damage is a guess" },
    { beat: "B9", quote: "A sanction is not a conviction" }
  ],
  aloof: [
    { beat: "B2", quote: "I won't call that a scandal" },
    { beat: "B4", quote: "Two things in the same week isn't a cause" },
    { beat: "B6", quote: "That's my reading" },
    { beat: "B9", quote: "My reading, and it's only that" }
  ],
  sides: [
    { subject: "the Goa sample", beat: "B5", for_quote: "FSSAI says that when a company appeals, the referral lab's report is final", against_quote: "Bisleri says it never received a notice" },
    { subject: "the Bengal batch", beat: "B7", for_quote: "The primary lab and the referral lab both found it", against_quote: "two independent labs found the same batch compliant" }
  ]
};
c.figures = [
  { id: "F1", kind: "governing", beat: "B0", source: "a railway platform, a vendor and a twenty-rupee bottle", target: "trust in a default brand", quote: "On a railway platform, the vendor calls out", maps: "the moment you buy without thinking", touches: [{ beat: "B1", quote: "the bottle you buy without thinking" }, { beat: "B6", quote: "Back on the platform" }, { beat: "B8", quote: "the name everyone buys" }], breaks: { beat: "B9", quote: "you'll probably still hand over twenty rupees" } },
  { id: "F2", kind: "gloss", term: "bromate", beat: "B5", source: "a by-product of one way of disinfecting water", quote: "bromate, a by-product of one way of disinfecting water" },
  { id: "F3", kind: "gloss", term: "PAHs", beat: "B5", source: "chemicals from burning and pollution", quote: "PAHs, chemicals from burning and pollution" },
  { id: "F4", kind: "gloss", term: "referral lab", beat: "B5", source: "a second government lab a company can ask for", quote: "because under the law a company can ask for a referral lab" },
  { id: "F5", kind: "parable", beat: "B8", source: "a shop owner with several brands on the shelf", quote: "Say you run a shop with several brands of water on the shelf", end_quote: "You can't know which the regulator will test next" }
];
c.jargon = [
  { term: "bromate", gloss_quote: "bromate, a by-product of one way of disinfecting water" },
  { term: "PAHs", gloss_quote: "PAHs, chemicals from burning and pollution" },
  { term: "referral lab", gloss_quote: "because under the law a company can ask for a referral lab" }
];
c.pulls = [
  { id: "P1", type: "motif", beat: "B0", signal_quote: "You open the bottle without thinking", touches: [{ beat: "B1", quote: "the bottle you buy without thinking" }, { beat: "B8", quote: "the name everyone buys" }], resolve: { beat: "B9", quote: "you'll probably still hand over twenty rupees" } },
  { id: "P2", type: "gap", beat: "B0", signal_quote: "I found no source that says so", touches: [{ beat: "B4", quote: "Many videos say the sample and Campa Sure are linked" }, { beat: "B6", quote: "while Campa Sure sold a litre for 15" }], resolve: { beat: "B8", quote: "Reuters says all of them now sit under the same checks" } },
  { id: "P3", type: "irony", beat: "B1", signal_quote: "And a default has one weakness: everyone has to trust it, every time", touches: [{ beat: "B7", quote: "when a brand is the whole category, one doubt becomes everyone's doubt" }, { beat: "B8", quote: "What's rare is a failed sample from the name everyone buys" }], resolve: { beat: "B9", quote: "The strength that made Bisleri the default is the same thing that turned one doubt into everyone's" } },
  { id: "P4", type: "prediction", beat: "B2", signal_quote: "So in 2003, if you asked what \"safe\" meant, there was no number to give you", touches: [{ beat: "B3", quote: "one regulator was left holding all of it" }, { beat: "B5", quote: "The reason for \"unsafe\" had changed" }], resolve: { beat: "B9", quote: "Here is what is not known" } }
];
c.loops = [
  { id: "L0", kind: "spine", question: "How does the brand a country buys without thinking, in a record year, end up in court over a single batch?", opened_in: "B0", open_quote: Q.q, closed_in: "B9", close_quote: "The strength that made Bisleri the default is the same thing that turned one doubt into everyone's" },
  { id: "L1", kind: "beat", question: "What made Bisleri the name for water?", opened_in: "B0", open_quote: "Bisleri became the answer", closed_in: "B1", close_quote: "That made Bisleri the default, the bottle you buy without thinking" },
  { id: "L2", kind: "beat", question: "Is there a Reliance link?", opened_in: "B3", open_quote: "In September 2025, three things hit Bisleri in one week", closed_in: "B4", close_quote: "Two things in the same week isn't a cause" },
  { id: "L3", kind: "beat", question: "What did the Goa labs actually find?", opened_in: "B4", open_quote: "But the sample was going to a second lab", closed_in: "B5", close_quote: "The reason for \"unsafe\" had changed" }
];
c.promises = [
  { id: "PR1", kind: "title", made: { beat: "TITLE", quote: "The Troubles of Bisleri" }, paid: { beat: "B9", quote: "Here is what is known" }, size: "equal" },
  { id: "PR2", kind: "question", made: { beat: "B0", quote: Q.q }, paid: { beat: "B9", quote: "The strength that made Bisleri the default is the same thing that turned one doubt into everyone's" }, size: "equal" },
  { id: "PR3", kind: "tease", made: { beat: "B0", quote: "Mukesh Ambani's cheaper water is behind it" }, paid: { beat: "B4", quote: "Two things in the same week isn't a cause" }, size: "equal" },
  { id: "PR4", kind: "tease", made: { beat: "B0", quote: "In one, your bottle is poison" }, paid: { beat: "B7", quote: "only one sample from one batch, GO 270, was non-compliant" }, size: "equal" }
];
c.rhetorical = [{ beat: "B9", quote: "The question for the next two months is whether every bottle on that shelf passes the same test" }];
c.rewards = [
  { id: "W0a", beat: "B0", kind: "answer", quote: "Many Indians ask for Bisleri when they mean any bottled water" },
  { id: "W0", beat: "B0", kind: "surprise", quote: "The regulator says one batch from Goa is involved", prior_quote: "In one, your bottle is poison" },
  { id: "W1", beat: "B1", kind: "feeling", quote: "A professor at IIM Ahmedabad compares Bisleri to it: the name for the thing" },
  { id: "W2", beat: "B2", kind: "surprise", quote: "But India's standard had no number in it", prior_quote: "The obvious move was to point at the Indian standard" },
  { id: "W3", beat: "B3", kind: "insight", quote: "So the regulator that inspects is also the regulator that tests, and the one that prosecutes" },
  { id: "W4", beat: "B4", kind: "surprise", quote: "Two things in the same week isn't a cause", prior_quote: "Many videos say the sample and Campa Sure are linked" },
  { id: "W5", beat: "B5", kind: "surprise", quote: "The reason for \"unsafe\" had changed", prior_quote: "So Bisleri did the obvious thing and appealed" },
  { id: "W6", beat: "B6", kind: "insight", quote: "what you pay extra for is trust" },
  { id: "W7", beat: "B7", kind: "answer", quote: "only one sample from one batch, GO 270, was non-compliant" },
  { id: "W8", beat: "B8", kind: "insight", quote: "What's rare is a failed sample from the name everyone buys" },
  { id: "W9", beat: "B9", kind: "feeling", quote: "Next time the vendor calls out \"Bisleri paani,\" you'll probably still hand over twenty rupees" }
];
c.story = {
  shape: "mystery",
  chosen_because: "The first true signal row is the suspect list: rival videos name Reliance, a bad bottle, the regulator and the BIS change.",
  override_reason: "In the loop method a suspect is a lazy guess to kill inside a loop, not a verdict at the end: the Reliance guess is put down on the dates (B4), the poison guess on FSSAI's own clarification (B7). The spine is a chain of rule changes and disputes, each making the next headline possible.",
  alternatives: [
    { shape: "character", why_not: "no single person drove it: Chauhan is a witness to the brand's rise, not the cause of the cases" },
    { shape: "rise-fall", why_not: "the company has not fallen: FY24 was a record and no later result or sales figure is published; a fall story would claim what no source shows" }
  ],
  signals: {
    suspect_list: { is: true, evidence: "rival videos name Reliance (is Ambani behind it), the regulator, a bad bottle and the BIS change; most end with no proof" },
    single_driver: { is: false, evidence: "no one person made the decisive decisions" },
    external_force: { is: true, evidence: "regulator: two guards (BIS and FSSAI) before Oct 2024, one after; rival price: about 20 rupees before Sep 2025, 15 after" },
    decision_chain: { is: true, evidence: "sample, appeal, referral lab, Bisleri's own lab, silence, prosecution sanction: each made the next one necessary" }
  },
  insight: { claim: "the default brand is the first one checked", status: "reading", rival_count: 1, rival_total: 12, source: "rival-gap.md", note: "no sales or switching data; the claim is flagged as my reading aloud" },
  main_arcs: [
    { arc: "rise", beats: ["B1"], stages: { start: { beat: "B1", quote: "In 1993, Coca-Cola came back to India" }, struggle: { beat: "B1", quote: "But around 2000, Kinley and Aquafina arrived, owned by Coca-Cola and PepsiCo, with big money behind them" }, break: { beat: "B1", quote: "So Bisleri built plants, and pushed the big packs the giants barely sold" }, climb: [{ beat: "B1", quote: "People stopped asking for bottled water" }, { beat: "B1", quote: "They asked for Bisleri" }], height: { beat: "B1", quote: "Business Today says Bisleri is the biggest by far in those big packs, with about 90 percent of the organised market" } } },
    { arc: "turn", beats: ["B2", "B3", "B4", "B5", "B6"], stages: { before: { beat: "B2", quote: "So in 2003, if you asked what \"safe\" meant, there was no number to give you" }, arrival: { beat: "B3", quote: "But when the BIS mark went, one regulator was left holding all of it" }, effect: { beat: "B5", quote: "But the referral lab, the National Food Laboratory in Navi Mumbai, found the bromate within the limit" }, response: { beat: "B5", quote: "So Bisleri went to its own FSSAI-approved lab, which also found bromate within the limit" }, after: { beat: "B6", quote: "Back on the platform, what you pay extra for is trust" } }, contrast: { before_quote: "one litre for 15 rupees, when rivals charged about 20", after_quote: "A carton of 12 one-litre bottles went from 216 rupees to 240" } },
    { arc: "fall", beats: ["B7", "B8"], stages: { crack: { beat: "B7", quote: "But on Monday, FSSAI itself said only one sample from one batch, GO 270, was non-compliant" }, spiral: [{ beat: "B7", quote: "But then came the second case" }, { beat: "B8", quote: "But the net is wider" }], floor: { beat: "B8", quote: "Any claim about the damage is a guess" } } }
  ]
};
c.colour = [
  { id: "C1", beat: "B1", kind: "quote", status: "V", quote: "A professor at IIM Ahmedabad compares Bisleri to it: the name for the thing", source: "Business Today, 28 Sep 2023", fact: "C-02" },
  { id: "C2", beat: "B1", kind: "detail", status: "REPORTED", quote: "The name is Italian: a Milan chemist, Felice Bisleri, started it, according to one account", source: "Free Press Journal 2023", fact: "C-03" },
  { id: "C3", beat: "B1", kind: "scene", status: "V", quote: "The magazine's headline said it plainly: your bottled water is contaminated by pesticides", source: "Centre for Science and Environment / Down To Earth, Feb 2003", fact: "C-06" },
  { id: "C4", beat: "B6", kind: "quote", status: "V", quote: "most manufacturers were absorbing much of the cost", source: "Reuters 19 Mar 2026 (Aava's chief executive)", fact: "C-05" },
  { id: "C5", beat: "B7", kind: "quote", status: "V", quote: "false and misleading propaganda", source: "Bisleri statement 24 Nov 2026", fact: "C-08" },
  { id: "C7", beat: "B2", kind: "detail", status: "V", quote: "Aquaplus, the brand the railways favoured, was 104 times over", source: "CSE / Down To Earth, Feb 2003", fact: "C-06" },
  { id: "C8", beat: "B3", kind: "detail", status: "V", quote: "Two sets of rules. Two sets of paperwork", source: "Business Standard / Deccan Herald Dec 2024 (industry sought to end dual certification)", fact: "BIS and FSSAI" },
  { id: "C9", beat: "B4", kind: "detail", status: "V", quote: "In telecom, Jio's free data forced rivals to merge, exit or cut prices", source: "BestMediaInfo, ShareIndia (Sep 2025)", fact: "Reliance playbook" },
  { id: "C10", beat: "B5", kind: "object", status: "V", quote: "the National Food Laboratory in Navi Mumbai", source: "Trak.in / ThePrint (PTI) 24 Nov 2026", fact: "referral lab" },
  { id: "C6", beat: "B8", kind: "quote", status: "V", quote: "so I think it will take at least a month, or two", source: "PTI via Khaleej Times, 25 Nov 2026", fact: "FSSAI CEO" }
];
c.close = {
  thesis_quote: "My reading, and it's only that: when a brand is the whole category, one doubt becomes everyone's doubt",
  stated_before: { beat: "B7", quote: Q.proverb },
  use_quote: "The question for the next two months is whether every bottle on that shelf passes the same test",
  return_quote: "the vendor calls out \"Bisleri paani,\" you'll probably still hand over twenty rupees and open the bottle without thinking",
  recall: [
    { ask: "Is there a Reliance link?", said_in: "B4", answer_quote: "Two things in the same week isn't a cause", restated_in: "B9", restated_quote: "Which PAHs were found" },
    { ask: "Is the whole brand unsafe?", said_in: "B7", answer_quote: "only one sample from one batch, GO 270, was non-compliant", restated_in: "B9", restated_quote: "FSSAI itself says one batch is affected" },
    { ask: "Is it a conviction?", said_in: "B7", answer_quote: "A court has to decide whose result stands", restated_in: "B9", restated_quote: "A sanction is not a conviction" },
    { ask: "What is still unknown?", said_in: "B8", answer_quote: "Any claim about the damage is a guess", restated_in: "B9", restated_quote: "What the cases did to sales" }
  ]
};
c.experience = undefined;
delete c.experience;

const beat = (id, title, arc, o) => Object.assign({ id, title, arc }, o);
c.beats = [
  beat("B0", "Hook", ["hook"], { compel: "how did the brand a country buys without thinking end up in court over a single batch?", compel_quote: Q.q, compel_kind: "question", link_to_next: "THEREFORE", link_why: "to see how a default brand ends up in court we start with how it became the default", next_opens_with: "In 1993, Coca-Cola came back to India" }),
  beat("B1", "The name", ["origin", "rise"], { understand: "Bisleri won the big packs and became the word for bottled water.", care: "a man with the colas gone and one business left", care_type: "person", care_quote: "In 1993, Coca-Cola came back to India", change: "a brand -> the default everyone has to trust", compel: "But in February 2003, a Delhi lab tested 17 brands of bottled water, and Bisleri was third from the bottom", compel_quote: "But in February 2003, a Delhi lab tested 17 brands of bottled water, and Bisleri was third from the bottom", compel_kind: "reversal", link_to_next: "BUT", link_why: "the default was trusted by everyone; a lab then tested it", plant_quote: "And a default has one weakness: everyone has to trust it, every time", break_quote: "But in February 2003, a Delhi lab tested 17 brands of bottled water, and Bisleri was third from the bottom", next_opens_with: "If you were a Delhi parent in 2003" }),
  beat("B2", "The first scare", ["turn"], { understand: "In 2003 a lab used a European limit because India's standard had no number.", care: "a Delhi parent who bought Bisleri for the children", care_type: "person", care_quote: "If you were a Delhi parent in 2003, you bought Bisleri for your children", change: "'safe' is a number -> 'safe' depends on who sets the number", compel: "In October 2024, India dropped the rule that packaged water must carry the BIS mark", compel_quote: "In October 2024, India dropped the rule that packaged water must carry the BIS mark", compel_kind: "reversal", link_to_next: "THEREFORE", link_why: "a gap in the rules in 2003 is followed by a change in who holds the rules in 2024", next_opens_with: "Picture the owner of a bottling plant in 2024" }),
  beat("B3", "Two guards, then one", ["turn"], { understand: "When the BIS mark went, FSSAI was left as the one regulator that inspects, tests and prosecutes.", care: "a plant owner with two sets of paperwork", care_type: "viewer", care_quote: "Picture the owner of a bottling plant in 2024", change: "fewer rules -> all the weight on one regulator", compel: "On 22 September, the tax on packaged water was cut to 5 percent", compel_quote: "On 22 September, the tax on packaged water was cut to 5 percent", compel_kind: "question", link_to_next: "THEREFORE", link_why: "with one guard in place the next sample in September 2025 carries the weight", next_opens_with: "At the shop, you saw the price of water fall" }),
  beat("B4", "Three things in one week", ["turn"], { understand: "A tax cut, Campa Sure and the Goa sample landed in the same week; no source ties them.", care: "you at the shop watching the price of water fall", care_type: "viewer", care_quote: "At the shop, you saw the price of water fall", change: "'it must be Reliance' -> 'the dates show a same week, not a cause'", compel: "But the sample was going to a second lab", compel_quote: "But the sample was going to a second lab", compel_kind: "question", link_to_next: "THEREFORE", link_why: "after the first result Bisleri appealed, so the sample went to a second lab", plant_quote: "The obvious move for Bisleri was to do the same and sell more", break_quote: "But that same month, Reliance launched Campa Sure", next_opens_with: "Five of Bisleri's six sample bottles had passed" }),
  beat("B5", "The second lab", ["response"], { understand: "The referral lab cleared the bromate and found PAHs; the verdict stood.", care: "a brand whose own lab disagreed with the regulator's", care_type: "person", care_quote: "Five of Bisleri's six sample bottles had passed", change: "'retest means a second chance' -> 'the reason changed and the verdict stood'", compel: "But in March 2026, a war made its bottles cost more", compel_quote: "But in March 2026, a war made its bottles cost more", compel_kind: "reversal", link_to_next: "BUT", link_why: "the Goa dispute went quiet, and Bisleri believed it closed, until a war raised the cost of every bottle", plant_quote: "It believed the matter was closed", break_quote: "But in March 2026, a war made its bottles cost more", next_opens_with: "In March 2026, Bisleri's costs jumped" }),
  beat("B6", "Twenty rupees", ["turn"], { understand: "A cost shock raised the price to 20 rupees while a rival sold at 15: the extra five is a bet on trust.", care: "a brand squeezed between its costs and a cheaper rival", care_type: "person", care_quote: "In March 2026, Bisleri's costs jumped", change: "'the leader can charge more' -> 'the extra five rupees is a bet on trust'", compel: "But on Sunday 22 November 2026, FSSAI announced it had sanctioned a prosecution", compel_quote: "But on Sunday 22 November 2026, FSSAI announced it had sanctioned a prosecution", compel_kind: "reversal", link_to_next: "BUT", link_why: "the bet on trust was then tested by a prosecution notice", plant_quote: "Even so, Reuters says Bisleri still holds about a third of the market", break_quote: "But on Sunday 22 November 2026, FSSAI announced it had sanctioned a prosecution", next_opens_with: "On Sunday, you opened your phone" }),
  beat("B7", "The week", ["fall", "blame"], { understand: "One batch from Goa and one from Bengal, both disputed; the proverb.", care: "you opening your phone on a Sunday", care_type: "viewer", care_quote: "On Sunday, you opened your phone and saw that India's food regulator would prosecute Bisleri", change: "'my bottle isn't safe' -> 'one batch, disputed, to be decided in court'", compel: "Then FSSAI widened the test to the whole country", compel_quote: "Then FSSAI widened the test to the whole country", compel_kind: "reversal", link_to_next: "THEREFORE", link_why: "one doubt about the name led the regulator to test every brand", plant_quote: "Anyone would read that as: your bottle isn't safe", break_quote: "But on Monday, FSSAI itself said only one sample from one batch, GO 270, was non-compliant", next_opens_with: "On Wednesday 25 November, FSSAI's chief executive" }),
  beat("B8", "The whole aisle", ["people"], { understand: "The test covers every brand, and a failed sample is not rare across food; the damage is unknown.", care: "the other brands on the shelf", care_type: "person", care_quote: "PepsiCo, Tata Consumer, Coca-Cola and Reliance all sell water", change: "'the regulator is after Bisleri' -> 'the regulator is testing the aisle'", compel: "Nobody has published sales, distributor or switching figures since 22 November", compel_quote: "Nobody has published sales, distributor or switching figures since 22 November", compel_kind: "question", link_to_next: "THEREFORE", link_why: "with the damage unknown we can only say what is and is not known", plant_quote: "Anyone would read that as: the regulator is after Bisleri", break_quote: "But the net is wider", next_opens_with: "So back to the platform" }),
  beat("B9", "What is known, and what is not", ["lesson"], { closes_spine: true, understand: "What is known, what is not, and one reading.", care: "you back at the platform", care_type: "viewer", care_quote: "So back to the platform", change: "a headline -> the facts and the gaps", compel: "The question for the next two months is whether every bottle on that shelf passes the same test", compel_quote: "The question for the next two months is whether every bottle on that shelf passes the same test", compel_kind: "question", link_to_next: "END", link_why: "the close", next_opens_with: "" })
];
fs.writeFileSync(__dirname + "/chain-v1.json", JSON.stringify(c, null, 2));
console.log("chain-v1.json written");
