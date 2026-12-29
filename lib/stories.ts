import type { SceneItem } from "@/components/story/Figure";

/**
 * Short picture stories shown at the top of some lessons. They are extra: the lecture notes in lib/content.ts are
 * separate and unchanged. Most follow Rohan, the juice seller from the lectures (he wears the cap).
 * To add one, use the lesson's id as the key and draw each panel with the people and props in components/story/Figure.tsx.
 * A panel is 220 wide; x is where someone stands.
 */
export type Panel = { scene: SceneItem[]; alt: string; say?: string; text: string };
export type Story = { title: string; panels: Panel[] };

export const stories: Record<string, Story> = {
  "economics-intro": {
    title: "Rohan wants everything",
    panels: [
      { say: "A big shop! Five helpers! Every fruit!", scene: [{ who: "rohan", x: 70, pose: "cheer" }, { prop: "stall", x: 158, text: "JUICE" }], alt: "Rohan cheering beside a juice stall", text: "Rohan has ₹50,000 and is about to open a juice stall. His list of wants never ends." },
      { say: "One stall. One pair of hands.", scene: [{ who: "rohan", x: 84, pose: "shrug", face: "flat" }, { prop: "coins", x: 140, n: 4 }, { prop: "crate", x: 180 }], alt: "Rohan shrugging beside a small pile of coins and one crate of fruit", text: "His money, his hours and his fruit all run out. There is only so much of each." },
      { say: "Mango and orange. Just those.", scene: [{ who: "rohan", x: 60, pose: "point" }, { prop: "crate", x: 124 }, { prop: "juicer", x: 176 }], alt: "Rohan pointing at a crate of fruit and a juicer", text: "So he chooses. Picking the best use of limited things is what economics studies." },
    ],
  },
  "needs-wants": {
    title: "Three people at the stall",
    panels: [
      { say: "Water, please. I feel faint.", scene: [{ who: "other", x: 70, pose: "give", face: "sad" }, { prop: "stall", x: 156, text: "WATER" }], alt: "A tired person reaching towards a stall", text: "The first needs water. Without it, they can't carry on." },
      { say: "One mango juice!", scene: [{ who: "other", x: 72, pose: "give", hold: "coin" }, { prop: "stall", x: 156, text: "₹40" }], alt: "A person holding out a coin at the stall", text: "The second wants juice and has ₹40 in hand. Rohan can count on this sale: it is demand." },
      { say: "Imported berry juice… one day.", scene: [{ who: "other", x: 72, pose: "think", face: "flat" }, { prop: "sign", x: 158, text: "₹900" }], alt: "A person looking at a 900 rupee price sign", text: "The third dreams of the ₹900 bottle but can't pay for it. That is a desire, and it is not demand." },
    ],
  },
  scarcity: {
    title: "Three days without enough juice",
    panels: [
      { say: "So many people today!", scene: [{ prop: "stall", x: 44, text: "JUICE" }, { who: "other", x: 100, flip: true }, { who: "other", x: 128, flip: true }, { who: "other", x: 156, flip: true, face: "flat" }, { who: "other", x: 184, flip: true, face: "sad" }], alt: "Four people queuing at the stall", text: "A heat wave doubles the queue. The fruit is the same, demand jumped: demand-induced." },
      { say: "The mango crop is gone.", scene: [{ who: "rohan", x: 62, pose: "shrug", face: "sad" }, { prop: "rain", x: 154, y: 4 }, { prop: "crate", x: 154 }], alt: "Rohan shrugging next to rain falling on a crate", text: "Heavy rain ruins the crop. The queue is the same, supply fell: supply-induced." },
      { say: "The nearest stall is 20 km away.", scene: [{ prop: "hill", x: 128 }, { who: "other", x: 40, face: "sad" }, { prop: "stall", x: 184, text: "JUICE" }], alt: "A person on one side of a hill with the stall on the other", text: "A village over the hill never gets any juice at all. Unequal access: structural." },
    ],
  },
  utility: {
    title: "Three glasses in a row",
    panels: [
      { say: "Best thing I ever drank!", scene: [{ who: "other", x: 92, pose: "cheer" }, { prop: "glass", x: 146 }], alt: "A person cheering beside a glass of juice", text: "On a hot afternoon the first glass is wonderful. It adds a lot of utility." },
      { say: "Nice, thanks.", scene: [{ who: "other", x: 92, pose: "give", hold: "glass" }], alt: "A person calmly holding a glass", text: "The second is still good, but it adds less than the first did." },
      { say: "No. Please. No more.", scene: [{ who: "other", x: 92, pose: "shrug", face: "sad" }, { prop: "glass", x: 146 }], alt: "An unhappy person turning down a third glass", text: "The third adds nothing. Each extra glass gave less: diminishing marginal utility." },
    ],
  },
  rationality: {
    title: "Two offers, one evening",
    panels: [
      { say: "Cricket match or wedding?", scene: [{ who: "rohan", x: 110, pose: "think", face: "flat" }, { prop: "sign", x: 44, text: "MATCH" }, { prop: "sign", x: 180, text: "WEDDING" }], alt: "Rohan thinking between two signs", text: "Rohan can sell juice outside the match, or serve it at a wedding. He can't do both." },
      { say: "₹2,200 there, ₹3,000 here.", scene: [{ prop: "coins", x: 48, n: 4, text: "₹2,200" }, { who: "rohan", x: 110 }, { prop: "coins", x: 172, n: 6, text: "₹3,000" }], alt: "Rohan between a smaller and a larger pile of coins", text: "He compares what each evening would earn him. That is thinking at the margin." },
      { say: "Wedding it is.", scene: [{ who: "rohan", x: 66, pose: "walk" }, { prop: "door", x: 160, text: "WEDDING" }], alt: "Rohan walking to the wedding", text: "He earns ₹3,000. The ₹2,200 he gave up at the match is the opportunity cost." },
    ],
  },
  specialization: {
    title: "One person, three jobs",
    panels: [
      { say: "Peel, squeeze, sell, repeat…", scene: [{ prop: "crate", x: 44 }, { who: "rohan", x: 100, pose: "shrug", face: "sad" }, { prop: "juicer", x: 160 }], alt: "Rohan alone between a crate and a juicer", text: "Alone, Rohan does everything and loses time switching from job to job." },
      { say: "I'll peel. You squeeze.", scene: [{ prop: "crate", x: 34 }, { who: "other", x: 76 }, { who: "rohan", x: 136, pose: "give" }, { prop: "juicer", x: 184 }], alt: "A helper peels while Rohan runs the juicer", text: "With a helper, each person keeps to one job and gets faster at it." },
      { say: "Look at that counter!", scene: [{ who: "rohan", x: 48, pose: "cheer" }, { prop: "glass", x: 100 }, { prop: "glass", x: 126 }, { prop: "glass", x: 152 }, { prop: "glass", x: 178 }], alt: "Rohan cheering at four glasses of juice", text: "The same hours now fill many more glasses. That is what specialisation buys." },
    ],
  },
  "demand-supply-laws": {
    title: "Same juice, two prices",
    panels: [
      { say: "₹20? I'll take one!", scene: [{ prop: "stall", x: 44, text: "₹20" }, { who: "other", x: 98, flip: true }, { who: "other", x: 124, flip: true }, { who: "other", x: 150, flip: true }, { who: "other", x: 176, flip: true }], alt: "Four people queuing at a stall selling at 20 rupees", text: "At a low price, many people want a glass." },
      { say: "₹60? Hmm, no.", scene: [{ prop: "stall", x: 44, text: "₹60" }, { who: "other", x: 100, flip: true }, { who: "other", x: 170, pose: "walk", face: "flat" }], alt: "One buyer at the 60 rupee stall and another walking away", text: "Price goes up, quantity demanded goes down. That is the law of demand." },
      { say: "At ₹60 I'd squeeze all night!", scene: [{ who: "rohan", x: 48, pose: "cheer" }, { prop: "crate", x: 102 }, { prop: "crate", x: 144 }, { prop: "crate", x: 186 }], alt: "Rohan cheering beside three crates of fruit", text: "Rohan sees it the other way. A higher price makes him want to sell more: the law of supply." },
    ],
  },
  equilibrium: {
    title: "Finding the price that fits",
    panels: [
      { say: "Sold out again!", scene: [{ prop: "stall", x: 44, text: "₹20" }, { who: "other", x: 104, flip: true, pose: "shrug", face: "sad" }, { who: "other", x: 144, flip: true, pose: "shrug", face: "sad" }, { who: "other", x: 184, flip: true, pose: "shrug", face: "sad" }], alt: "Three unhappy people at a sold out stall", text: "Too cheap: more buyers than glasses. The shortage pushes the price up." },
      { say: "Anyone? Hello?", scene: [{ who: "rohan", x: 44, face: "sad" }, { prop: "sign", x: 92, text: "₹60" }, { prop: "glass", x: 134 }, { prop: "glass", x: 160 }, { prop: "glass", x: 186 }], alt: "Rohan alone with unsold glasses", text: "Too dear: glasses sit unsold. The surplus pulls the price down." },
      { say: "Last glass, last customer.", scene: [{ prop: "stall", x: 60, text: "₹35" }, { who: "other", x: 124, flip: true, pose: "give" }, { who: "rohan", x: 180, pose: "cheer" }], alt: "The last customer buys the last glass while Rohan cheers", text: "At one price in between, every glass finds a buyer. That is equilibrium." },
    ],
  },
  "demand-elasticity": {
    title: "Two shops raise their price",
    panels: [
      { say: "₹44 now? Next stall, then.", scene: [{ prop: "stall", x: 44, text: "₹44" }, { who: "other", x: 118, pose: "walk", face: "flat" }, { who: "other", x: 166, pose: "walk", face: "flat" }], alt: "Two people walking away from the stall", text: "Rohan's juice goes up by 10% and a crowd leaves, because there is another stall next door. Elastic." },
      { say: "I need it. Here you go.", scene: [{ prop: "door", x: 48, text: "CHEMIST" }, { who: "other", x: 104, flip: true, pose: "give", hold: "coin", face: "flat" }, { who: "other", x: 160, flip: true, face: "flat" }], alt: "People still paying at a chemist", text: "The chemist's medicine goes up by 10% and almost everyone still buys. Inelastic." },
      { say: "So who can raise prices?", scene: [{ who: "rohan", x: 74, pose: "think", face: "flat" }, { prop: "up", x: 156 }], alt: "Rohan thinking beside an upward arrow", text: "Before changing a price, ask how strongly people will react. Elasticity puts a number on it." },
    ],
  },
  "b2c-b2b": {
    title: "One glass, or two hundred a day",
    panels: [
      { say: "Mango, please!", scene: [{ prop: "stall", x: 60, text: "JUICE" }, { who: "other", x: 134, flip: true, pose: "give", hold: "coin" }], alt: "One customer paying at the stall", text: "A passer-by feels thirsty, pays ₹40 and leaves. The whole purchase takes a minute. B2C." },
      { say: "We need 200 glasses a day.", scene: [{ who: "rohan", x: 40, pose: "stand" }, { who: "other", x: 98, flip: true, hold: "paper", pose: "give" }, { who: "other", x: 140, flip: true, face: "flat" }, { who: "other", x: 180, flip: true, face: "flat" }], alt: "Three office people talking to Rohan with a document", text: "An office wants juice for its canteen. Now there are quotes, samples, a contract and several people to convince. B2B." },
      { say: "Four months for one customer!", scene: [{ who: "rohan", x: 66, pose: "cheer" }, { prop: "truck", x: 150, text: "x200" }], alt: "Rohan cheering beside a delivery truck", text: "It is slow, but one signature is worth thousands of glasses, and the relationship can last for years." },
    ],
  },
  services: {
    title: "Rohan's juicer breaks down",
    panels: [
      { say: "Will the repair be any good?", scene: [{ who: "rohan", x: 70, pose: "think", face: "sad" }, { prop: "juicer", x: 144 }], alt: "Rohan worried beside a juicer", text: "He can't see or touch a repair before he buys it. Services are intangible." },
      { say: "Hold this, please.", scene: [{ who: "other", x: 64, pose: "give" }, { prop: "juicer", x: 110 }, { who: "rohan", x: 158, flip: true, pose: "give" }], alt: "A repairer and Rohan working on the juicer together", text: "The repair happens while he is there, and he is part of it. Making and using can't be separated." },
      { say: "Last time was much quicker.", scene: [{ who: "rohan", x: 70, pose: "shrug", face: "flat" }, { who: "other", x: 146, face: "flat" }], alt: "Rohan shrugging at a different repairer", text: "A different repairer, a different day, a different result. Services vary." },
      { say: "Nobody booked this morning.", scene: [{ who: "other", x: 74, face: "sad" }, { prop: "sign", x: 150, text: "9 TO 11" }], alt: "A repairer standing beside an empty time slot sign", text: "The repairer's empty hours can't be stored and sold tomorrow. Services perish." },
    ],
  },
  "buying-dmu": {
    title: "Who says yes to Rohan?",
    panels: [
      { say: "The canteen juice is awful.", scene: [{ who: "other", x: 100, pose: "give", hold: "glass", face: "sad" }], alt: "An office worker unhappy with a glass of juice", text: "Users notice the problem. They drink it every day." },
      { say: "Let's find a new supplier.", scene: [{ who: "other", x: 100, pose: "point" }], alt: "A manager pointing ahead", text: "Their manager takes it further: the initiator." },
      { say: "Nothing above ₹30 a glass.", scene: [{ who: "other", x: 74, face: "flat", pose: "stand" }, { prop: "door", x: 144, text: "ENTRY" }], alt: "A person standing guard at a door", text: "Finance keeps most sellers out: the gatekeeper." },
      { say: "I'd rank Rohan first.", scene: [{ who: "other", x: 96, pose: "give", hold: "paper" }], alt: "A person presenting a paper", text: "The head of department recommends a top three: the influencer." },
      { say: "Approved.", scene: [{ who: "other", x: 74, pose: "give", hold: "paper" }, { who: "rohan", x: 152, pose: "cheer" }], alt: "A decision maker signing while Rohan cheers", text: "One person signs: the decision maker. Rohan had to win over all five roles." },
    ],
  },
  "accounting-intro": {
    title: "The till is full. Is Rohan rich?",
    panels: [
      { say: "Look at all this cash!", scene: [{ who: "rohan", x: 74, pose: "cheer" }, { prop: "coins", x: 144, n: 8 }], alt: "Rohan cheering at a tall stack of coins", text: "It has been a busy month and the till is full." },
      { say: "You still owe me for the fruit.", scene: [{ who: "rohan", x: 62, pose: "shrug", face: "sad" }, { who: "other", x: 150, flip: true, pose: "point", face: "flat" }], alt: "A supplier reminding Rohan about a debt", text: "Then the fruit seller comes by, and the helper asks about wages. How much of that cash is really his?" },
      { say: "Write everything down.", scene: [{ who: "rohan", x: 72, pose: "give" }, { prop: "ledger", x: 144 }], alt: "Rohan writing in a red ledger", text: "He buys a red account book. Recording, sorting and summarising what happened: that is accounting." },
    ],
  },
  "accounting-equation": {
    title: "Whose money is in the stall?",
    panels: [
      { say: "₹50,000 from my savings.", scene: [{ who: "rohan", x: 64, pose: "give", hold: "coin" }, { prop: "stall", x: 156, text: "JUICE" }], alt: "Rohan putting money into the stall", text: "The owner puts in money. The stall now owes that much to its owner: equity." },
      { say: "And ₹10,000 from us.", scene: [{ prop: "bank", x: 50, text: "SBI" }, { who: "other", x: 106, pose: "give", hold: "coin" }, { prop: "stall", x: 178, text: "JUICE" }], alt: "A bank lending money to the stall", text: "The bank lends some more. The stall owes that to an outsider: a liability." },
      { say: "₹60,000 here, ₹60,000 owed.", scene: [{ prop: "coins", x: 60, n: 7, text: "OWNS" }, { who: "rohan", x: 112 }, { prop: "coins", x: 164, n: 7, text: "OWES" }], alt: "Rohan between two equal stacks of coins", text: "Everything the stall owns came from one of the two. So assets always equal liabilities plus equity." },
    ],
  },
  "timing-dividends": {
    title: "Ravi and the weekly rent",
    panels: [
      { say: "Here's the whole week.", scene: [{ who: "other", x: 72, pose: "give", hold: "coin" }, { prop: "sign", x: 152, text: "₹2,100" }], alt: "Ravi paying rent for the week", text: "Ravi pays ₹2,100 on Monday for seven days at his lemonade stall." },
      { say: "Only one day used so far.", scene: [{ who: "other", x: 64, pose: "think" }, { prop: "sign", x: 126, text: "₹300" }, { prop: "sign", x: 182, text: "₹1,800" }], alt: "Ravi looking at two signs, 300 and 1,800 rupees", text: "By evening, ₹300 is spent. The other ₹1,800 still belongs to him as days to come: prepaid, an asset." },
      { say: "I'll pay you Thursday!", scene: [{ who: "other", x: 72, pose: "shrug", face: "flat" }, { prop: "sign", x: 152, text: "₹900 DUE" }], alt: "Ravi shrugging beside a 900 rupees due sign", text: "Another week he pays nothing for three days. He has used ₹900 of rent he owes: outstanding, a liability." },
    ],
  },
  "double-entry": {
    title: "Every deal has two sides",
    panels: [
      { say: "One juicer, please.", scene: [{ who: "rohan", x: 66, pose: "give", hold: "coin" }, { who: "other", x: 150, flip: true }, { prop: "juicer", x: 188 }], alt: "Rohan buying a juicer", text: "Rohan pays ₹15,000 for a juicer." },
      { say: "Cash went out…", scene: [{ who: "rohan", x: 76, pose: "point", face: "flat" }, { prop: "down", x: 146 }, { prop: "coins", x: 184, n: 3 }], alt: "A downward arrow beside coins", text: "Cash fell by ₹15,000. Credit what goes out." },
      { say: "…and a machine came in.", scene: [{ who: "rohan", x: 76, pose: "point" }, { prop: "up", x: 146 }, { prop: "juicer", x: 184 }], alt: "An upward arrow beside a juicer", text: "Equipment rose by ₹15,000. Debit what comes in. One event, two entries, same amount." },
    ],
  },
  "inventory-valuation": {
    title: "Which mangoes did he sell?",
    panels: [
      { say: "₹5 each in April.", scene: [{ who: "rohan", x: 64 }, { prop: "crate", x: 142, text: "₹5" }], alt: "Rohan beside a crate marked 5 rupees", text: "The first crate was cheap." },
      { say: "₹7 each in May!", scene: [{ who: "rohan", x: 52, face: "flat" }, { prop: "crate", x: 116, text: "₹5" }, { prop: "crate", x: 172, text: "₹7" }], alt: "Rohan beside two crates marked 5 and 7 rupees", text: "The next one cost more. The fruit looks the same." },
      { say: "So what did today's juice cost me?", scene: [{ who: "rohan", x: 88, pose: "think", face: "flat" }, { prop: "glass", x: 154 }], alt: "Rohan thinking beside a glass of juice", text: "Say the old ones went first and today's profit looks bigger. Say the new ones did and it looks smaller. He must pick a rule and stick to it." },
    ],
  },
  depreciation: {
    title: "The juicer gets old",
    panels: [
      { say: "Brand new!", scene: [{ who: "rohan", x: 68, pose: "cheer" }, { prop: "juicer", x: 146, text: "₹11,000" }], alt: "Rohan cheering at a new juicer worth 11,000 rupees", text: "Rohan pays ₹11,000 once, on the first day." },
      { say: "Still working for me.", scene: [{ who: "rohan", x: 68 }, { prop: "juicer", x: 146, text: "₹5,000" }], alt: "Rohan beside an older juicer worth 5,000 rupees", text: "It earns money for five years, so each year carries a slice of its cost: ₹2,000." },
      { say: "Goodbye, old friend.", scene: [{ who: "rohan", x: 68, pose: "wave", face: "sad" }, { prop: "juicer", x: 146, text: "₹1,000" }], alt: "Rohan waving goodbye to an old juicer worth 1,000 rupees", text: "After five years only the scrap value is left. No cash moved in those years, but the cost was real." },
    ],
  },
  "financial-statements": {
    title: "Three questions at the year's end",
    panels: [
      { say: "Did I make money?", scene: [{ who: "rohan", x: 74, pose: "think", face: "flat" }, { prop: "sign", x: 154, text: "PROFIT" }], alt: "Rohan looking at a sign that says profit", text: "The income statement adds up the whole year: revenue minus expenses." },
      { say: "What do I own and owe today?", scene: [{ prop: "coins", x: 44, n: 5 }, { who: "rohan", x: 104, pose: "shrug", face: "flat" }, { prop: "bank", x: 172 }], alt: "Rohan between coins and a bank", text: "The balance sheet is a photo of one day: assets on one side, liabilities and equity on the other." },
      { say: "Then where did the cash go?", scene: [{ who: "rohan", x: 74, pose: "think", face: "sad" }, { prop: "door", x: 154, text: "CASH" }], alt: "Rohan looking at an exit marked cash", text: "The cash flow statement follows the money itself, in and out." },
    ],
  },
  "liquidity-ratios": {
    title: "The supplier is at the door",
    panels: [
      { say: "₹250 is due today.", scene: [{ prop: "door", x: 46 }, { who: "other", x: 96, pose: "give", hold: "paper", face: "flat" }, { who: "rohan", x: 174, flip: true, face: "flat" }], alt: "A supplier at the door with a bill", text: "A bill has to be paid now. What can Rohan pay it with?" },
      { say: "I have ₹400 of things!", scene: [{ who: "rohan", x: 52, pose: "point" }, { prop: "coins", x: 120, n: 5, text: "₹250" }, { prop: "crate", x: 176, text: "₹150" }], alt: "Rohan pointing at coins and a crate of fruit", text: "Cash, money due soon and fruit come to ₹400. That is the current ratio: 400 / 250 = 1.6." },
      { say: "I can't pay in mangoes.", scene: [{ who: "rohan", x: 68, pose: "shrug", face: "sad" }, { prop: "crate", x: 146, text: "₹150" }], alt: "Rohan shrugging beside a crate of mangoes", text: "Leave out the fruit he still has to sell and ₹250 is left. That is the quick ratio: 250 / 250 = 1." },
    ],
  },
  "solvency-ratios": {
    title: "How much borrowing is too much?",
    panels: [
      { say: "₹1 mine, ₹2 borrowed.", scene: [{ prop: "coins", x: 48, n: 2 }, { who: "rohan", x: 106 }, { prop: "coins", x: 166, n: 4, text: "SBI" }], alt: "Rohan between his small stack and a larger borrowed stack", text: "Two rupees of debt for each of his own. The usual limit, and he sleeps fine." },
      { say: "₹1 mine, ₹5 borrowed…", scene: [{ prop: "coins", x: 48, n: 2 }, { who: "rohan", x: 106, pose: "shrug", face: "sad" }, { prop: "coins", x: 166, n: 10, text: "SBI" }], alt: "Rohan worried beside a very tall borrowed stack", text: "Now nearly everything belongs to the bank. One slow month and he is in trouble." },
      { say: "Can I cover the interest?", scene: [{ who: "rohan", x: 74, pose: "think", face: "flat" }, { prop: "bank", x: 154, text: "SBI" }], alt: "Rohan thinking beside a bank", text: "So lenders check two things: how much he has borrowed, and how many times over his earnings cover the interest." },
    ],
  },
  "efficiency-ratios": {
    title: "“I'll pay you later”",
    panels: [
      { say: "Put it on my account!", scene: [{ prop: "stall", x: 50, text: "JUICE" }, { who: "other", x: 128, pose: "wave" }], alt: "A customer leaving the stall waving", text: "Regulars drink now and pay later. Rohan has sold the juice, but has no cash yet." },
      { say: "Paid in 36 days.", scene: [{ who: "rohan", x: 64, pose: "cheer" }, { who: "other", x: 142, flip: true, pose: "give", hold: "coin" }], alt: "A customer paying a happy Rohan", text: "One crowd pays back ten times a year. The money soon buys more fruit." },
      { say: "Day 73. Still waiting.", scene: [{ who: "rohan", x: 70, pose: "shrug", face: "sad" }, { prop: "door", x: 154, text: "CLOSED" }], alt: "Rohan waiting by a closed door", text: "Another pays back five times a year. Same sales, twice the wait. Turnover ratios show the difference." },
    ],
  },
  "profitability-ratios": {
    title: "The bigger stall isn't the better one",
    panels: [
      { say: "₹10 lakh sales!", scene: [{ prop: "stall", x: 62, text: "X" }, { who: "rohan", x: 130 }], alt: "Rohan beside stall X", text: "Stall X sells ₹10 lakh a year and keeps ₹1.5 lakh." },
      { say: "Ha! ₹20 lakh here.", scene: [{ prop: "stall", x: 62, text: "Y" }, { who: "other", x: 130, pose: "cheer" }], alt: "A rival cheering beside stall Y", text: "Stall Y sells twice as much and keeps ₹2 lakh. That sounds better." },
      { say: "15 paise against 10.", scene: [{ prop: "coins", x: 46, n: 6, text: "X 15%" }, { who: "rohan", x: 108, pose: "point" }, { prop: "coins", x: 172, n: 4, text: "Y 10%" }], alt: "Rohan comparing two stacks of coins", text: "But out of every rupee sold, X keeps 15 paise and Y only 10. Ratios let you compare stalls of any size." },
    ],
  },
  "market-valuation-ratios": {
    title: "What would you pay for a share?",
    panels: [
      { say: "₹50 a share.", scene: [{ who: "other", x: 78, pose: "give", hold: "paper" }, { prop: "sign", x: 154, text: "₹50" }], alt: "A seller offering a share for 50 rupees", text: "Someone offers you a share in a juice company for ₹50." },
      { say: "What does it earn?", scene: [{ who: "rohan", x: 74, pose: "think", face: "flat" }, { prop: "coins", x: 152, n: 2, text: "₹5" }], alt: "Rohan thinking beside a small stack of coins", text: "It earned ₹5 for each share last year. That is the EPS." },
      { say: "₹10 for every ₹1 earned.", scene: [{ prop: "coins", x: 56, n: 10 }, { who: "rohan", x: 112, face: "flat" }, { prop: "coins", x: 168, n: 1 }], alt: "Ten coins on one side of Rohan and one on the other", text: "So the P/E is 10. Whether that is cheap depends on what similar companies cost." },
    ],
  },
  "ashok-leyland-case": {
    title: "Reading a truck maker like a detective",
    panels: [
      { say: "Profit margin is up to 8.52%.", scene: [{ prop: "truck", x: 62 }, { prop: "up", x: 124 }, { who: "other", x: 172, flip: true, hold: "paper", pose: "give" }], alt: "An analyst with a report beside a truck and an upward arrow", text: "The ratio tells you that something changed." },
      { say: "But why?", scene: [{ who: "other", x: 74, pose: "think", face: "flat" }, { prop: "ledger", x: 150, text: "REPORT" }], alt: "An analyst thinking beside an annual report", text: "So you open the annual report and read what management says." },
      { say: "Steel got cheaper!", scene: [{ who: "other", x: 66, pose: "cheer" }, { prop: "down", x: 126 }, { prop: "truck", x: 178 }], alt: "An analyst cheering beside a downward arrow and a truck", text: "Softer steel prices, better bargaining and a better product mix. Now the number has a story." },
    ],
  },
};
