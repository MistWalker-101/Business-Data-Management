export type Question =
  | { kind: "mcq"; q: string; options: string[]; answer: number; why: string }
  | { kind: "num"; q: string; answer: number; tolerance?: number; why: string };

export type Topic = {
  id: string;
  title: string;
  lecture: string; // transcript lecture id, e.g. L1.2
  summary: string;
  oneLiner?: { love: string; cafe: string };
  analogy?: string;
  takeaway?: string; // one memorable line that consolidates the lesson
  points?: string[];
  lists?: { title: string; items: string[] }[]; // titled sub-lists shown after the points
  table?: { title: string; head: string[]; rows: string[][] }; // comparison table
  worked?: { problem: string; steps: string[] };
  checks?: Question[];
  sandbox?: "supply-demand" | "elasticity" | "utility" | "scarcity" | "opportunity-cost" | "specialisation"; // interactive widget shown before the checks
  ready: boolean; // false = outline only, content still to be written
};

export type Module = { id: string; title: string; blurb: string; topics: Topic[] };

export const modules: Module[] = [
  {
    id: "1",
    title: "Economics foundations",
    blurb: "Scarcity, utility, opportunity cost: the engineer's constraint-optimisation view of life.",
    topics: [
      {
        id: "economics-intro",
        title: "What economics is (and isn't)",
        lecture: "L1.1",
        summary: "Unlimited wants, limited resources. Economics is the science of choosing under that limit.",
        oneLiner: {
          love: "You'd love to spend every evening together, see all your friends and still sleep 8 hours. You can't, so you choose.",
          cafe: "A cafe would love to serve every drink to every customer all day. Beans, staff and opening hours say no.",
        },
        takeaway: "Economics is the science of constrained choices.",
        points: [
          "Human wants are ==infinite (insatiable)==: once we have something, we want more. Everyone believes this, but it is an assertion, not a tested law.",
          "That doesn't make people selfish. We also care about others and want them to have more too.",
          "Wants are the goods and services people desire, plus anything that improves their quality of life.",
          "Goods and services need resources, and resources are ==scarce (short in supply)==. That limits what can be produced and which wants get satisfied.",
          "Definition 1: economics is the ==science of constrained choices==. **Definition 2:** economics is the ==allocation of scarce resources== to meet ==unlimited human wants==.",
          "The economic problem: we can't have everything we want, so ==scarce resources must be allocated carefully==. Economics exists to tackle this. If wants were finite and resources unlimited, there would be no economics.",
          "Production = ==any activity that satisfies a human want==. In everyday terms: turning raw materials into finished goods and supplying them.",
        ],
        lists: [
          {
            title: "Two kinds of goods",
            items: [
              "Economic goods: ==scarce==. Most things are made from scarce resources.",
              "Free goods: ==enough supply to meet every want==. Example: air.",
              "==Not paying does NOT make it a free good.== Free hospitalisation for the poor is an economic good, because scarce resources (money, doctors, beds) are still used.",
            ],
          },
          {
            title: "Four factors of production (Earth's scarce resources)",
            items: [
              "Land: natural resources such as oil and the sea.",
              "Labour: people available to work, with knowledge and skill.",
              "Capital: ==goods used to make other goods==, such as buildings and machinery.",
              "Enterprise: entrepreneurs who ==combine land, labour and capital== to produce goods and services.",
              "Land + labour + capital + enterprise = production of the goods and services that meet human wants.",
            ],
          },
          {
            title: "Two myths about economics",
            items: [
              "Myth: economics is about money. Money is studied only because it helps solve the economic problem.",
              "Myth: knowing economics guarantees business success. It won't make you rich or poor, but it helps you read business situations and decide better (and makes you a better salesperson).",
            ],
          },
        ],
        worked: {
          problem:
            "Sort each one: (a) the air you breathe, (b) free hospital treatment under a government scheme, (c) a cafe's espresso machine, (d) the owner who rents the shop, hires baristas and buys the machine.",
          steps: [
            "(a) Free good: there is enough for every want.",
            "(b) Economic good: the patient doesn't pay, but scarce resources are still used.",
            "(c) Capital: a good used to make other goods (coffee).",
            "(d) Enterprise: the person combining land (the shop), labour (baristas) and capital (the machine).",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Which is the best short definition of economics?",
            options: ["The study of money", "The science of constrained choices", "A guide to getting rich", "The study of free goods"],
            answer: 1,
            why: "Economics is about choosing under limits: allocating scarce resources to unlimited wants.",
          },
          {
            kind: "mcq",
            q: "Air is a free good because...",
            options: ["It costs nothing to buy", "Supply is enough to meet every want", "The government provides it", "It is a need"],
            answer: 1,
            why: "A free good is defined by sufficient supply, not by whether people pay.",
          },
          {
            kind: "mcq",
            q: "Free hospitalisation for the poor is...",
            options: ["A free good, since patients don't pay", "An economic good, since scarce resources are used", "Not a good at all", "A desire"],
            answer: 1,
            why: "Someone's scarce money, doctors and beds are allocated to it, so it is an economic good.",
          },
          {
            kind: "mcq",
            q: "Buildings and machinery belong to which factor of production?",
            options: ["Land", "Labour", "Capital", "Enterprise"],
            answer: 2,
            why: "Capital is goods used to produce other goods.",
          },
          {
            kind: "mcq",
            q: "Which statement is a myth?",
            options: [
              "Economics deals with scarcity",
              "Economics has micro and macro branches",
              "Knowing economics guarantees business success",
              "Economics studies how we choose",
            ],
            answer: 2,
            why: "Economics helps you decide better, but it guarantees neither riches nor business success.",
          },
        ],
        ready: true,
      },
      {
        id: "needs-wants",
        title: "Needs, wants, desire and demand",
        lecture: "L1.1 / L1.2",
        summary: "Three levels of 'I want that', and only one of them is demand.",
        oneLiner: {
          love: "Need: someone to talk to. Want: someone who gets your jokes. Desire: the one you can't afford to take on a Paris trip.",
          cafe: "Need: water. Want: a latte. Desire: the Rs 900 premium blend you can't pay for.",
        },
        takeaway: "A need keeps you alive, a want makes life nicer, and demand is a want with money behind it.",
        points: [
          "Need = essential for ==survival and well-being==: food, clothing, shelter, healthcare.",
          "Want = what we aspire to once needs are met; it improves ==quality of life==: entertainment, travel, a latte.",
          "Desire = driven by **emotion**. The only difference between a want and a desire is ==affordability==: you'd like it but don't have the funds.",
          "Demand = **desire** backed by the ==ability AND willingness to pay==. Anyone without ==purchasing power== cannot demand a good or service.",
          "Example from the lecture: a low-income person who wants a luxury car is not demand for the car company. They lack the ability to pay.",
        ],
        worked: {
          problem: "Asha is hungry (rice), likes cafe lattes, and craves a Rs 900 blend but has Rs 200 spare. Label each.",
          steps: [
            "Rice = need.",
            "Latte (Rs 150, she can pay) = want, and real demand.",
            "Rs 900 blend = desire. She can't pay, so it's not demand.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "A student wants a luxury car but has no money. In economics this is...",
            options: ["A need", "Demand", "A desire, not demand", "Scarcity-free"],
            answer: 2,
            why: "Demand needs the ability and willingness to pay. Without money it is just a desire.",
          },
          {
            kind: "mcq",
            q: "What separates a want from a desire?",
            options: ["Survival", "Affordability", "Quality of life", "Time"],
            answer: 1,
            why: "A desire is a want you can't currently afford.",
          },
        ],
        ready: true,
      },
      {
        id: "scarcity",
        sandbox: "scarcity",
        title: "Scarcity and its three causes",
        lecture: "L1.2",
        summary: "We want more than there is. Why the gap appears, and the three kinds of scarcity.",
        oneLiner: {
          love: "You can't date everyone: you only have so much time and heart.",
          cafe: "Two baristas and a long queue: someone has to wait.",
        },
        takeaway: "Wants never end, stuff does, so every choice costs something.",
        points: [
          "Scarcity = ==short supply==. **Unlimited wants** against **scarce resources** creates an ==imbalance==.",
          "Scarce resources include land, labour, capital, technology, knowledge and time.",
          "Scarcity never goes away. If wants were finite and resources unlimited, there would be no economic problem.",
        ],
        lists: [
          {
            title: "Three causes of scarcity",
            items: [
              "Demand-induced: ==supply stays the same, demand rises==. Examples: a growing population, or demand for one product suddenly jumping.",
              "Supply-induced: ==demand stays the same, supply falls==. Examples: crop failure after heavy rain, force majeure (an 'act of God' such as a natural calamity), geopolitical tension disrupting fuel supply chains.",
              "Structural: ==some people have less access to resources than others==. Example: villages have fewer amenities than tier-1 cities (healthcare, banking, passport offices).",
            ],
          },
        ],
        worked: {
          problem:
            "A cafe has 2 baristas, 6 hours each, 20 coffees an hour. Customers want 300 coffees. How many go unserved? Then a nearby cafe shuts and its customers come here. What kind of scarcity is that?",
          steps: [
            "Coffees we can make: 2 x 6 x 20 = 240.",
            "Coffees wanted: 300. Unserved: 300 - 240 = 60. That gap is scarcity.",
            "The other cafe closing raises demand while our supply stays the same: demand-induced scarcity.",
          ],
        },
        checks: [
          { kind: "num", q: "2 baristas x 6 hours x 20 coffees/hour. How many coffees can be made?", answer: 240, why: "2 x 6 x 20 = 240." },
          {
            kind: "mcq",
            q: "Heavy rains destroy the wheat crop, but people want as much wheat as before. This is...",
            options: ["Demand-induced scarcity", "Supply-induced scarcity", "Structural scarcity", "Not scarcity"],
            answer: 1,
            why: "Demand is unchanged and supply fell.",
          },
          {
            kind: "mcq",
            q: "A town's population doubles but its water supply doesn't change. This is...",
            options: ["Demand-induced scarcity", "Supply-induced scarcity", "Structural scarcity", "A free good"],
            answer: 0,
            why: "Supply is unchanged and demand rose.",
          },
          {
            kind: "mcq",
            q: "Villagers travel hours to a hospital that city residents can walk to. This is...",
            options: ["Demand-induced scarcity", "Supply-induced scarcity", "Structural scarcity", "Opportunity cost"],
            answer: 2,
            why: "Some people have less access to the same resource than others.",
          },
        ],
        ready: true,
      },
      {
        id: "micro-macro",
        title: "Micro vs macro",
        lecture: "L1.1 / L1.2",
        summary: "Zoom in on one person or business, or zoom out on the whole country.",
        oneLiner: {
          love: "Micro: how one couple splits the bill. Macro: why a whole city is getting married later.",
          cafe: "Micro: should one cafe raise its latte price? Macro: why is everyone's coffee getting dearer?",
        },
        takeaway: "Micro is one tree, macro is the whole forest.",
        points: [
          "Micro (Greek for small) = ==smaller parts of the economy==: individual consumers, businesses, and the financial decisions they make. Looks at society ==bottom-up==.",
          "Macro (Greek for large) = ==the economy as a whole==: GDP, inflation, employment. Looks at society ==top-down==.",
          "Households sell their labour to firms and earn money. Firms depend on those people to produce what they sell.",
          "They are ==connected, not separate subjects==. **Constrained choice** (constrained optimisation) appears in both, and the decision maker picks the best option within the limits.",
        ],
        lists: [
          {
            title: "Micro examples from the lecture",
            items: [
              "Every IPL franchise wants the best batters, bowlers and captain, but squad size and budget caps limit them.",
              "A person who spends more time working has less time for leisure.",
              "How tariffs or geopolitical supply disruptions affect individual consumers, workers and businesses.",
            ],
          },
          {
            title: "Macro examples from the lecture",
            items: [
              "A government that gives more budget to education has less for infrastructure.",
              "How tariffs or geopolitical tension affect India's inflation, GDP and employment rate.",
              "How the government steers the economy by raising or cutting taxes.",
            ],
          },
        ],
        worked: {
          problem: "Label each as micro or macro: (a) a family cuts its phone bill, (b) the country's inflation rises, (c) a cafe hires one more barista.",
          steps: ["(a) micro: one household.", "(b) macro: whole economy.", "(c) micro: one business."],
        },
        checks: [
          {
            kind: "mcq",
            q: "Which is a macroeconomic question?",
            options: [
              "Should my shop raise prices?",
              "How many hours should I work this week?",
              "Why is national unemployment rising?",
              "Which phone should I buy?",
            ],
            answer: 2,
            why: "Unemployment across the country is about the whole economy, so it is macro.",
          },
          {
            kind: "mcq",
            q: "An IPL team can't sign every star player because of its budget cap. This is...",
            options: ["Microeconomics", "Macroeconomics", "Structural scarcity", "A free good"],
            answer: 0,
            why: "One organisation choosing under its own constraints is micro.",
          },
          {
            kind: "mcq",
            q: "Micro looks at society ___, macro looks at it ___.",
            options: ["top-down, bottom-up", "bottom-up, top-down", "bottom-up, bottom-up", "top-down, top-down"],
            answer: 1,
            why: "Micro builds up from individuals; macro starts from the whole economy.",
          },
        ],
        ready: true,
      },
      {
        id: "utility",
        sandbox: "utility",
        title: "Utility and diminishing marginal utility",
        lecture: "L1.2",
        summary: "The more you have of something, the less the next one is worth to you.",
        oneLiner: {
          love: "The first date is butterflies; the fifth identical dinner is just dinner.",
          cafe: "The first latte is bliss, the third is jitters.",
        },
        takeaway: "The first bite is the best bite.",
        points: [
          "Utility = the ==satisfaction== a consumer gets from consuming a good or service. It drives economic decisions.",
          "Same item, different utility: a coat gives more utility to someone in a cold place who wears it daily than to someone in a warm place who rarely does.",
          "Marginality: people make economic decisions ==bit by bit==, not all in one go.",
          "Marginal utility (MU) = the ==extra satisfaction from one more unit==.",
          "Law of diminishing MU: as consumption rises, ==each extra unit adds less==. The first ice cream (or pizza slice) gives the most pleasure; keep going and you get tired of it or full. Overconsume and MU turns ==negative==.",
          "You stop where ==marginal utility = marginal cost==: MU falls with each unit while the marginal cost rises.",
        ],
        lists: [
          {
            title: "Assumptions of the law",
            items: [
              "The units are identical (same ice cream every time).",
              "They are consumed quickly, with few breaks.",
              "The consumer is rational.",
              "Utility can be measured.",
              "The consumer's taste stays constant.",
              "Units are neither too big nor too small.",
            ],
          },
          {
            title: "How shops use it: backpack pricing",
            items: [
              "1 backpack Rs 300, 2 for Rs 550, 3 for Rs 750. The best price per bag is in the last option.",
              "Most people only need one, so the ==first backpack is priced highest==.",
              "Because each extra bag gives you less utility, the shop ==lowers the price per unit== to persuade you to buy more.",
            ],
          },
        ],
        worked: {
          problem: "Your total happiness from 1, 2, 3, 4 lattes is 10, 18, 22, 22. How much extra does each latte add?",
          steps: [
            "Latte 1 adds 10.",
            "Latte 2 adds 18 - 10 = 8.",
            "Latte 3 adds 22 - 18 = 4.",
            "Latte 4 adds 22 - 22 = 0. Time to stop.",
          ],
        },
        checks: [
          { kind: "num", q: "Total utility is 18 for 2 units and 22 for 3 units. What is MU of the 3rd unit?", answer: 4, why: "MU = change in TU = 22 - 18 = 4." },
          {
            kind: "mcq",
            q: "Which is NOT an assumption of diminishing MU?",
            options: ["Identical units", "Constant tastes", "Rational consumer", "Prices change every unit"],
            answer: 3,
            why: "Price changes are not an assumption of the law.",
          },
          { kind: "num", q: "A shop sells 3 backpacks for Rs 750. What is the price per backpack?", answer: 250, why: "750 / 3 = 250, cheaper than Rs 300 for one. That nudges you past diminishing MU." },
          {
            kind: "mcq",
            q: "Two friends buy the same coat. One lives in a cold hill town, the other in a hot coastal city. Who probably gets more utility?",
            options: ["The hill-town friend", "The coastal friend", "Both the same", "Neither"],
            answer: 0,
            why: "Utility depends on the person and situation: the hill-town friend wears it far more.",
          },
        ],
        ready: true,
      },
      {
        id: "rationality",
        sandbox: "opportunity-cost",
        title: "Rationality, cost-benefit and opportunity cost",
        lecture: "L1.2",
        summary: "We think before we choose, and every yes is also a no to something else.",
        oneLiner: {
          love: "Choosing one date means giving up the other evening you could have had.",
          cafe: "Spending Rs 500 on a fancy machine means Rs 500 less for fresh beans.",
        },
        takeaway: "The real price of a choice is the best thing you gave up.",
        points: [
          "Humans are rational: most decisions follow a thought process (though impulse buying still happens).",
          "Cost-benefit analysis: people and businesses choose when ==benefits outweigh costs==, and hold back when costs outweigh benefits. The assessment is subjective and varies by person and company.",
          "It doesn't always hold. When ==alternatives are few== (for example a **monopoly**), people may buy even when costs exceed benefits.",
          "Switching cost: in **B2C** there are many brands, so switching is ==cheap and easy==. In **B2B** there are few suppliers, so switching costs are ==high==.",
          "Companies are rational buyers too: they weight and rate suppliers on key success factors (see Organisational buying behaviour).",
          "Opportunity cost = the ==cost of the opportunities you give up== when you choose. In the economist Dan Ariely's words: money spent on one thing can't be spent on another.",
        ],
        lists: [
          {
            title: "Opportunity cost examples from the lecture",
            items: [
              "Groceries: the shop near home charges MRP, so you lose the extra money. The supermarket 15 to 20 minutes away (D-Mart, Reliance Fresh) is cheaper, but you lose that time. Which you pick depends on your own cost-benefit view.",
              "150 hours spent preparing and recording lectures could have gone to something else.",
              "Rs 1,000 on a movie is Rs 1,000 you can't use for anything else.",
              "Produce vs outsource: producing in-house ties up ==time and resources==; outsourcing ties up ==money==. Firms model both against their objective (maximise utility, minimise cost, increase savings).",
            ],
          },
        ],
        worked: {
          problem: "You have Rs 1,000. A movie costs Rs 1,000. Your next best use is a dinner worth Rs 1,000 to you. What is the opportunity cost of the movie?",
          steps: ["Movie costs Rs 1,000 in cash.", "But you also give up the dinner.", "Opportunity cost = the dinner (the best alternative you lost)."],
        },
        checks: [
          {
            kind: "mcq",
            q: "You spend 2 hours studying instead of working a paid shift. The opportunity cost is...",
            options: ["The books", "The pay you gave up", "Nothing, studying is free", "Your tuition"],
            answer: 1,
            why: "Opportunity cost is the best alternative given up: the paid shift.",
          },
          {
            kind: "mcq",
            q: "When is the 'buy only if benefits beat costs' rule most likely to break?",
            options: ["When there are many brands", "When alternatives are few, as in a monopoly", "When the buyer is rational", "Never"],
            answer: 1,
            why: "With no real alternative, people may buy even when the cost is higher than the benefit.",
          },
          {
            kind: "mcq",
            q: "A firm makes a part in-house instead of outsourcing it. Its opportunity cost is...",
            options: [
              "Nothing, it saved the supplier's fee",
              "The time and resources it could have used for something else",
              "The supplier's profit",
              "The tax on the part",
            ],
            answer: 1,
            why: "Producing in-house uses time and resources that had other possible uses.",
          },
          {
            kind: "mcq",
            q: "Why are switching costs usually higher in B2B than in B2C?",
            options: ["B2B buyers are less rational", "There are fewer alternative suppliers", "B2C has longer contracts", "Prices are fixed in B2B"],
            answer: 1,
            why: "Fewer alternatives make it harder and costlier to switch.",
          },
        ],
        ready: true,
      },
      {
        id: "specialization",
        sandbox: "specialisation",
        title: "Specialisation and the four sectors",
        lecture: "L1.2",
        summary: "Everyone does one thing well, and the economy splits into four kinds of work.",
        oneLiner: {
          love: "In a good partnership one cooks and one cleans, so nobody does everything badly.",
          cafe: "One person brews, one runs the till, one bakes.",
        },
        takeaway: "Do what you do best, trade for the rest.",
        points: [
          "Specialisation, also called division of labour: in most countries people earn money by ==specialising in one task==, such as farming, nursing or making furniture.",
          "Primary sector: ==extract raw materials from nature== (farming, fishing, mining, forestry).",
          "Secondary sector: ==convert raw materials into finished products==. Also vital utilities such as electricity and fuel.",
          "Tertiary sector: ==services== (finance, IT, retail, entertainment, travel, hospitality).",
          "Quaternary sector: ==scientific R&D, education and the public sector==.",
        ],
        worked: {
          problem: "Sort these: coffee farm, roasting factory, neighbourhood cafe, university coffee research lab.",
          steps: ["Coffee farm = primary.", "Roasting factory = secondary.", "Cafe = tertiary (service).", "Research lab = quaternary."],
        },
        checks: [
          {
            kind: "mcq",
            q: "A software company belongs to which sector?",
            options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
            answer: 2,
            why: "IT is a service, so it is tertiary.",
          },
          {
            kind: "mcq",
            q: "Mining iron ore is...",
            options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
            answer: 0,
            why: "Taking raw material from the earth is the primary sector.",
          },
          {
            kind: "mcq",
            q: "A power plant generating electricity is in which sector?",
            options: ["Primary", "Secondary", "Tertiary", "Quaternary"],
            answer: 1,
            why: "Vital utilities like electricity and fuel are grouped with the secondary sector.",
          },
        ],
        ready: true,
      },
    ],
  },
  {
    id: "2",
    title: "Demand and supply",
    blurb: "How markets set prices, and how sensitive buyers and sellers are to them.",
    topics: [
      {
        id: "markets",
        title: "Markets and market forms",
        lecture: "L2.1 / L2.2",
        summary: "A market is where buyers meet sellers. Who has the power depends on how many sellers there are.",
        oneLiner: {
          love: "One person at the party and everyone chases them: that person sets the terms.",
          cafe: "If there is only one cafe in town, it sets the price. With ten cafes on the street, the market sets it.",
        },
        takeaway: "More sellers means the market sets the price; fewer sellers means the seller does.",
        points: [
          "Why it matters: demand and supply drive ==operational decisions== (how much to produce, what price to charge, how much inventory to hold) and ==strategic ones== (entering a new market, launching a product).",
          "Data analysts use demand and supply data to forecast sales, predict customer behaviour, optimise pricing, plan production and reduce risk, instead of relying on fixed assumptions.",
          "Market = ==buyers and sellers meeting== at a given time, in a place or on a platform. Today it is physical and virtual.",
        ],
        lists: [
          {
            title: "Forms of market",
            items: [
              "Organised: buyers and sellers meet at a ==set time and place== (mandis, farmers' markets).",
              "Unorganised: sellers ==scattered across places and times== (ice cream vendors spread around a town).",
              "Competitive / perfect competition: many buyers and sellers, and ==market forces set the price==. **Two conditions:** ==the goods are the same or very similar==, and ==no single buyer or seller can influence the price==.",
              "Monopoly: ==one seller== with very high bargaining power. Examples: IRCTC for railway tickets; earlier, Indian Oil as the sole distributor.",
              "Oligopoly: ==a few sellers== dominate. Example: Indian telecom, fewer than 10 players (Airtel, Vodafone Idea).",
              "With one or a few sellers, price is set by ==bargaining power==, not free market forces.",
            ],
          },
        ],
        worked: {
          problem: "Sort these: (a) wheat sold by thousands of farmers, (b) the only railway ticket booker, (c) 3 big phone networks, (d) a mandi open every Tuesday morning.",
          steps: ["(a) perfect competition.", "(b) monopoly.", "(c) oligopoly.", "(d) organised market: fixed time and place."],
        },
        checks: [
          {
            kind: "mcq",
            q: "Only 4 companies sell most of the country's tyres. This is a...",
            options: ["Perfect competition", "Monopoly", "Oligopoly", "Free good"],
            answer: 2,
            why: "A few dominant sellers is an oligopoly.",
          },
          {
            kind: "mcq",
            q: "Which is a condition for perfect competition?",
            options: [
              "One seller controls the price",
              "Goods are highly differentiated",
              "No single buyer or seller can influence the price",
              "Buyers meet only online",
            ],
            answer: 2,
            why: "Perfect competition needs similar goods and no one able to move the price alone.",
          },
          {
            kind: "mcq",
            q: "Ice cream vendors scattered around a town, each at different times, form a...",
            options: ["Organised market", "Unorganised market", "Monopoly", "Oligopoly"],
            answer: 1,
            why: "There is no common time or place, so it is unorganised.",
          },
        ],
        ready: true,
      },
      {
        id: "demand-supply-laws",
        title: "Law of demand and law of supply",
        lecture: "L2.2",
        summary: "Higher price: buyers buy less, sellers sell more.",
        oneLiner: {
          love: "The more it costs you in time and effort, the less you chase. The more it pays you back, the more you offer.",
          cafe: "Latte at Rs 100: 8 sold. Latte at Rs 200: 4 sold. Higher price, fewer takers.",
        },
        takeaway: "Buyers love low prices, sellers love high prices.",
        points: [
          "Demand = the quantity buyers are ==willing AND able== to buy at ==different prices== over a ==given period==. Willingness alone isn't enough: it needs ==purchasing power==. Wanting a BMW you can't afford is a desire, not demand.",
          "Law of demand: **ceteris paribus** (other things the same), ==price up means quantity demanded down==, and price down means quantity demanded up. A mug at Rs 50 might get 5 bought; at Rs 100, fewer.",
          "Demand schedule = the ==table== of price vs quantity. **Demand curve** = that table drawn as a ==graph==, with price on the Y axis and quantity on the X axis. It ==slopes DOWN==.",
          "Ice cream demand schedule from the lecture: price 0.5 gives 10 cones, 1 gives 8, 1.5 gives 6, 2 gives 4, 3 gives 0.",
          "Market demand = the ==sum of every buyer's demand== at each price.",
          "Supply = the quantity sellers are ==willing AND able== to sell at different prices over a period. Ability means ==capacity==: a plant that can make 10,000 units can't sell more than that.",
          "Law of supply: ceteris paribus, ==price up means quantity supplied up==, because selling becomes more profitable. At a very low price sellers may not sell at all (they'd make a loss).",
          "Supply curve ==slopes UP==. From the lecture: price 1.5 gives 2 cones supplied, price 3 gives 5.",
          "Market supply = the ==sum of all sellers' supply==.",
        ],
        worked: {
          problem: "At price Rs 2, Asha wants 4 cones and Ravi wants 3. What is market demand at Rs 2?",
          steps: ["Add the buyers: 4 + 3 = 7 cones."],
        },
        checks: [
          { kind: "num", q: "At a price of 2, person A demands 4 cones and person B demands 3. Market demand?", answer: 7, why: "4 + 3 = 7." },
          {
            kind: "mcq",
            q: "When the price of a good rises, other things the same, the quantity supplied...",
            options: ["Falls", "Rises", "Stays zero", "Cannot be known"],
            answer: 1,
            why: "Higher price means higher profit, so sellers supply more.",
          },
          { kind: "num", q: "In the lecture's demand schedule, how many cones are demanded at a price of 1?", answer: 8, why: "Price 1 gives 8 cones; price 2 gives 4." },
          {
            kind: "mcq",
            q: "'Ceteris paribus' means...",
            options: ["Prices always rise", "Other things remaining the same", "Supply equals demand", "Buyers are rational"],
            answer: 1,
            why: "The laws hold only when every other factor is held constant.",
          },
        ],
        ready: true,
      },
      {
        id: "equilibrium",
        sandbox: "supply-demand",
        title: "Equilibrium and shifts",
        lecture: "L2.3",
        summary: "Where buyers and sellers agree, and what pushes that point around.",
        oneLiner: {
          love: "A relationship works when what one gives matches what the other wants. Too much one way and someone adjusts.",
          cafe: "Too many muffins left at closing? Cut the price. Muffins gone by 9 am? Raise it.",
        },
        takeaway: "Price keeps moving until the amount people want equals the amount sellers offer.",
        points: [
          "Equilibrium = the price where ==quantity demanded equals quantity supplied== (where the two curves cross). It gives the equilibrium price and the equilibrium quantity.",
          "Price above equilibrium: ==surplus== (excess supply). Sellers ==cut prices== until it clears.",
          "Price below equilibrium: ==shortage==. Sellers ==raise prices== back to equilibrium.",
          "In a free market, price naturally adjusts to balance quantity supplied and quantity demanded.",
          "Change in the good's own PRICE = ==movement along the same curve==. **Change in anything else** = ==the whole curve shifts== (right for an increase, left for a decrease).",
          "Example: summer pushes ice cream demand from D1 to D2 with supply unchanged. Price rises from 2 to 2.5 and quantity from 7 to 10. Both rise.",
        ],
        lists: [
          {
            title: "What shifts demand",
            items: [
              "**Income.** **Normal goods:** demand ==rises with income== (salaries up, car sales up). **Inferior goods:** demand ==rises when income falls== (people take the bus instead of buying a car).",
              "Substitutes (ice cream and frozen yogurt): a fall in the price of one ==reduces== demand for the other.",
              "Complements (ice cream and hot fudge): a fall in the price of one ==increases== demand for the other.",
              "Tastes and preferences: a fitness trend raises demand for protein shakes.",
              "Expectations: if people expect a fuel price hike, they buy more petrol now.",
              "Number of buyers: a new factory employing 2,000 people raises local demand for consumer goods.",
            ],
          },
          {
            title: "What shifts supply",
            items: [
              "Input prices: costlier inputs squeeze profit, so supply ==shifts left==.",
              "Technology: mechanisation cuts labour costs and enables economies of scale, so supply ==shifts right==.",
              "Expectations: if firms expect higher prices later, they store goods now, so ==today's supply falls==.",
              "Number of sellers: sellers leaving the business reduces capacity, so supply ==shifts left==.",
              "These lists aren't exhaustive. Think about what drives your own product.",
            ],
          },
          {
            title: "Case: discouraging smoking (shift vs movement)",
            items: [
              "Public ads about the harm of smoking: price unchanged, but fewer cigarettes are bought. The demand curve ==shifts left== (point A to point B).",
              "A tax that raises the price from 2 to 4: quantity demanded falls from 20 to 12 on the SAME curve. That is a ==movement along the demand curve==.",
            ],
          },
        ],
        worked: {
          problem: "Summer comes. Ice cream demand shifts right. Equilibrium moves from price 2, quantity 7 to price 2.5, quantity 10. What changed?",
          steps: ["Price rose by 0.5 (2 to 2.5).", "Quantity rose by 3 (7 to 10).", "Demand rose, supply stayed the same, so both rose."],
        },
        checks: [
          {
            kind: "mcq",
            q: "The market price is above the equilibrium price. What happens?",
            options: ["Shortage, prices rise", "Surplus, prices fall", "Nothing", "Demand shifts left"],
            answer: 1,
            why: "Buyers want less than sellers offer: a surplus. Sellers cut prices until it balances.",
          },
          {
            kind: "mcq",
            q: "A tax raises the price of cigarettes and people buy fewer. This is...",
            options: ["A shift of the demand curve", "A movement along the demand curve", "A shift of the supply curve to the right", "Equilibrium"],
            answer: 1,
            why: "A change in the good's own price moves you along the same demand curve.",
          },
          {
            kind: "mcq",
            q: "Incomes fall and more people take the bus. For these people, the bus ride is...",
            options: ["A normal good", "An inferior good", "A complement", "A free good"],
            answer: 1,
            why: "Demand rising when income falls is the mark of an inferior good.",
          },
          {
            kind: "mcq",
            q: "The price of hot fudge falls. Demand for ice cream...",
            options: ["Falls", "Rises", "Is unaffected", "Becomes zero"],
            answer: 1,
            why: "They are complements, consumed together.",
          },
          {
            kind: "mcq",
            q: "New machines cut a factory's labour cost. Its supply curve...",
            options: ["Shifts left", "Shifts right", "Doesn't move", "Becomes vertical"],
            answer: 1,
            why: "Lower costs let firms supply more at every price.",
          },
        ],
        ready: true,
      },
      {
        id: "demand-elasticity",
        sandbox: "elasticity",
        title: "Demand elasticity",
        lecture: "L2.4",
        summary: "How much buyers react when the price changes.",
        oneLiner: {
          love: "Some people leave over a small slight (elastic). Others stay no matter what (inelastic).",
          cafe: "If petrol-station coffee doubles in price, people still buy it at 6 am. If the fancy latte does, they walk away.",
        },
        takeaway: "Necessities don't care about price; treats do.",
        points: [
          "Elasticity = the ==degree of responsiveness== of one variable to a change in another. Demand elasticity: how much quantity demanded reacts to a price change.",
          "Formula: ==% change in quantity demanded / % change in price==.",
          "Elastic: Netflix raises prices and ==many people cancel==. **Inelastic:** petrol prices rise and ==people keep buying==.",
          "Total revenue = ==price x quantity (P x Q)==. **Elastic:** raising price ==LOWERS revenue==. **Inelastic:** raising price ==RAISES revenue==. **Unit elastic:** revenue stays the same.",
          "As an analyst, ask where your product sits against competitors and market needs, and how a price change (from input costs or competition) will move demand and revenue.",
        ],
        lists: [
          {
            title: "What makes demand more elastic",
            items: [
              "Close substitutes: butter has substitutes, so it is ==more elastic==; eggs have few, so they are ==less elastic==.",
              "Luxury rather than necessity: branded clothes are ==elastic==; a doctor's visit is ==inelastic==.",
              "Narrowly defined market: vanilla ice cream is ==more elastic== than 'food' in general, because close substitutes are easier to find.",
              "Longer time horizon: petrol demand barely moves at first, but ==over years people shift to electric vehicles==.",
            ],
          },
        ],
        table: {
          title: "Five types of demand elasticity",
          head: ["Type", "Ratio", "What happens", "Example"],
          rows: [
            ["Elastic", "**More than 1**", "Small price change, ==big change in quantity==", "Restaurants, branded clothes"],
            ["Inelastic", "**Less than 1**", "Quantity ==barely moves==", "Medicines, petrol"],
            ["Unit elastic", "**Exactly 1**", "==Same % change== (10% price fall, 10% more demand)", "Mostly theoretical"],
            ["Perfectly elastic", "**Infinite**", "Any price rise drops demand ==to zero==", "Commodity markets with many substitutes"],
            ["Perfectly inelastic", "**0**", "Demand ==doesn't change at all==", "Insulin for diabetics"],
          ],
        },
        worked: {
          problem: "Cone price goes up 10% and the quantity sold falls 20%. Elasticity?",
          steps: ["Divide: 20% / 10% = 2.", "2 is above 1, so demand is elastic.", "So raising the price would lower revenue."],
        },
        checks: [
          { kind: "num", q: "Price rises 10%, quantity demanded falls 5%. What is the elasticity?", answer: 0.5, why: "5 / 10 = 0.5. Below 1 means inelastic." },
          {
            kind: "mcq",
            q: "Which is most likely perfectly inelastic?",
            options: ["Branded clothes", "Restaurant meals", "Life-saving insulin", "A specific ice cream flavour"],
            answer: 2,
            why: "Critical necessities have almost no response to price.",
          },
          {
            kind: "mcq",
            q: "Demand is elastic and a seller raises the price. Revenue will...",
            options: ["Rise", "Fall", "Stay the same", "Double"],
            answer: 1,
            why: "Quantity falls by a bigger percentage than price rises, so price x quantity falls.",
          },
          {
            kind: "mcq",
            q: "Which demand is more elastic?",
            options: ["Demand for food in general", "Demand for one brand of vanilla ice cream", "Demand for insulin", "Demand for eggs"],
            answer: 1,
            why: "A narrowly defined product has many close substitutes.",
          },
          {
            kind: "mcq",
            q: "Compared with the next week, petrol demand over the next five years is...",
            options: ["Less elastic", "More elastic", "Exactly the same", "Perfectly inelastic"],
            answer: 1,
            why: "Given time, buyers find substitutes such as electric vehicles.",
          },
        ],
        ready: true,
      },
      {
        id: "supply-elasticity",
        title: "Supply elasticity, scale and scope",
        lecture: "L2.5",
        summary: "How quickly sellers can produce more when the price rises.",
        oneLiner: {
          love: "A flexible person adjusts quickly when things change; someone stretched to the limit can't.",
          cafe: "A half-empty cafe can serve more fast. A packed one can't add a single table.",
        },
        takeaway: "Spare capacity and time make supply bend; a full factory can't.",
        points: [
          "Price elasticity of supply = ==% change in quantity supplied / % change in price==. Above 1 is elastic, below 1 is inelastic.",
          "Supply is **elastic** when firms can ==respond quickly==: they have enough resources and can adjust production.",
          "Supply is **inelastic** when sellers are ==constrained==: running at 95 to 98% capacity, production takes a long time, or inputs are hard to get.",
          "Elasticity varies along the supply curve: ==high at low output== (spare capacity), ==low near full capacity==.",
        ],
        lists: [
          {
            title: "What makes supply more elastic",
            items: [
              "Time: a car maker can raise output more easily over a long period than a short one.",
              "Spare capacity: a factory at 40 to 60% capacity can raise output quickly.",
              "Available inputs: easy access to raw materials and skilled labour.",
              "Nature of the product: perishable or unique goods (fresh fruit, vegetables) are inelastic.",
              "Technology: automation and better yields let firms scale up faster.",
              "Light regulation: heavily regulated sectors (mining licences) are slow to expand, so supply is inelastic.",
            ],
          },
          {
            title: "Case: hybrid wheat (the farm paradox)",
            items: [
              "A new hybrid wheat lets farmers grow much more: the supply curve shifts right, demand is unchanged.",
              "Oversupply pushes the equilibrium price down and the quantity up.",
              "Wheat demand is **inelastic**, so quantity sold rises less than the price falls. ==Farmers' total revenue FALLS==.",
              "That explains a public-policy paradox: ==paying farmers NOT to plant== reduces supply, raises prices and raises their revenue. Good news for farming can be bad news for farmers.",
            ],
          },
          {
            title: "Case: OPEC in the 1970s",
            items: [
              "OPEC cut oil supply to raise prices and income.",
              "Short term: oil supply and demand are both inelastic (extraction capacity can't change overnight), so ==prices jumped== and OPEC's revenue rose.",
              "Long term: non-OPEC producers explored and built capacity, and consumers conserved energy and switched to efficient vehicles. Curves are ==far more elastic in the long run==, so prices steadily declined.",
            ],
          },
          {
            title: "Economies of scale and scope",
            items: [
              "Economies of scale: producing large quantities lowers the ==average cost per unit==, because ==fixed costs are spread out==. Margins improve, prices can drop, the supply curve shifts right and the firm gains a competitive advantage. This is why bulk discounts exist.",
              "Economies of scope: ==sharing people and equipment across several products== lowers production costs (one team serving three products instead of one).",
              "They are separate ideas but converge: both mean larger supply at lower cost, better profit and more attractive prices.",
            ],
          },
        ],
        table: {
          title: "Five types of supply elasticity",
          head: ["Type", "What happens", "Example"],
          rows: [
            ["Elastic", "Small price change, ==big change in quantity supplied==", "Clothing makers ramping up for the festive season"],
            ["Inelastic", "Quantity supplied ==barely moves==", "Farm output in the short term"],
            ["Unit elastic", "Same % change in price and quantity", "10% price change, 10% supply change"],
            ["Perfectly elastic", "==Any quantity at one fixed price==, none below it", "Commodity trading on thin margins"],
            ["Perfectly inelastic", "==Supply fixed== whatever the price", "Paintings by a deceased artist; land on an island"],
          ],
        },
        worked: {
          problem: "Milk price rises 10% and dairy farmers go from supplying 100 gallons to 120. Supply elasticity?",
          steps: ["Change in quantity: (120 - 100) / 100 = 20%.", "20% / 10% = 2.", "2 is above 1: supply is elastic."],
        },
        checks: [
          { kind: "num", q: "Price rises 10%, quantity supplied rises 5%. Elasticity of supply?", answer: 0.5, why: "5 / 10 = 0.5, so supply is inelastic." },
          {
            kind: "mcq",
            q: "Which supply is most elastic?",
            options: ["A factory at 98% capacity", "Fresh fruit", "A factory at 40% capacity", "Rare paintings"],
            answer: 2,
            why: "Plenty of spare capacity means output can rise quickly.",
          },
          { kind: "num", q: "A factory makes 1000 units with Rs 50000 fixed cost. Fixed cost per unit (Rs)?", answer: 50, why: "50000 / 1000 = 50. At 2000 units it falls to 25: that is economies of scale." },
          {
            kind: "mcq",
            q: "A bumper wheat harvest arrives. Because wheat demand is inelastic, farmers' total revenue...",
            options: ["Rises", "Falls", "Stays the same", "Doubles"],
            answer: 1,
            why: "Price falls by more than quantity rises, so P x Q falls.",
          },
          {
            kind: "mcq",
            q: "Why did OPEC's supply cut raise prices sharply at first but much less over time?",
            options: [
              "Oil became a luxury",
              "Supply and demand are more elastic in the long run",
              "OPEC raised supply again immediately",
              "Demand for oil is perfectly elastic",
            ],
            answer: 1,
            why: "Over time new producers and fuel-saving consumers responded.",
          },
        ],
        ready: true,
      },
    ],
  },
  {
    id: "3",
    title: "Business basics to DMU",
    blurb: "B2C vs B2B, services, organisational buying, and who decides inside a company.",
    topics: [
      {
        id: "business-basics",
        title: "Understanding business basics",
        lecture: "L3.1",
        summary: "Who buys, who uses, how marketing and sales differ, and how a business makes a profit.",
        oneLiner: {
          love: "Marketing is getting noticed (it costs you: new shirt, nice dinner). Sales is the yes that follows.",
          cafe: "A cafe spends on a poster (marketing, cash out) so customers walk in and pay (sales, cash in).",
        },
        takeaway: "Marketing spends cash to get noticed, sales brings cash in, and a business only survives if it sells above cost.",
        points: [
          "A customer can be a consumer; a consumer need not be a customer. ==Customer pays, consumer uses.== You buy coffee for your brother: you're the customer, he's the consumer. If your parents pay your course fee, they are customers and you are the consumer.",
          "Marketing (an older American Marketing Association definition): choose a ==target market==; ==get, keep and grow customers==; and ==create, communicate and deliver an attractive value proposition==.",
          "In simple terms, **marketing** creates ==awareness== (promotions, ads), which is a ==cash outflow==. **Sales** brings money in, a ==cash inflow==. The two teams often argue, but without awareness there are few sales.",
          "Value proposition = a simple statement of the ==benefit to the customer==. ==Price is what you pay, value is what you get.==",
          "Marketing memory aids: the **4 Ps** (product, price, promotion, place), the **5 Cs** (customer, company, context, competitor, collaborator), and **STP**.",
          "STP: **Segmentation** = groups (clusters) of customers with ==similar needs and wants==. **Targeting** = pick the segment with the ==highest frequency (the mode)==. **Positioning** = how you ==place the offer in the customer's mind==.",
        ],
        lists: [
          {
            title: "Selling",
            items: [
              "Selling needs ==at least two parties==. The seller (a supplier for products, a service provider for services) sells to the buyer (a customer for products, a client for services).",
              "What is sold are offerings: products only, services only, or both.",
              "The first objective of any selling, B2C or B2B, is to ==sell at a profit==, or the business can't survive.",
            ],
          },
          {
            title: "Profit, and the order of preference",
            items: [
              "**Selling price (SP) above cost price (CP)** = ==profit==. **Equal** = ==no profit, no loss==. **Below** = ==loss==.",
              "1st choice: sell at a profit.",
              "2nd choice: sell at cost, when competition is intense or products become obsolete (older phone models before a launch).",
              "3rd choice: sell below cost to cut the loss. An unsold pen that cost Rs 10 loses Rs 10; selling it for Rs 5 loses only Rs 5.",
            ],
          },
        ],
        worked: {
          problem:
            "A college surveys 10,000 students. 35% want South Indian food, 25% North Indian, 20% Chinese, 20% Continental. Which segment do they target, and how many students is that?",
          steps: [
            "Segmentation: the survey reveals four segments.",
            "Targeting: pick the biggest group (the mode), South Indian. 35% of 10,000 = 3,500 students. Ignoring the vote risks low patronage.",
            "Positioning: students may doubt cheap campus food, so tell them it is good quality, nutritious food at a fair price.",
          ],
        },
        checks: [
          { kind: "num", q: "A pen costs Rs 10 to make and sells for Rs 25. What is the profit (Rs)?", answer: 15, why: "25 - 10 = 15." },
          { kind: "num", q: "You hold an unsold pen that cost Rs 10. You sell it for Rs 5. What is your loss (Rs)?", answer: 5, why: "10 - 5 = 5. Not selling would lose the full 10, so selling cut the loss." },
          {
            kind: "mcq",
            q: "You buy a coffee for your brother, who drinks it. You are the...",
            options: ["Customer", "Consumer", "Both", "Neither"],
            answer: 0,
            why: "You paid, so you are the customer. He used it, so he is the consumer.",
          },
          {
            kind: "mcq",
            q: "A firm calls its buyers 'clients'. It most likely sells...",
            options: ["Products", "Services", "Raw materials", "Nothing"],
            answer: 1,
            why: "Buyers of services are called clients; buyers of products are customers.",
          },
          {
            kind: "mcq",
            q: "Which activity brings cash INTO the company?",
            options: ["Advertising", "Promotions", "Sales", "Market research"],
            answer: 2,
            why: "Marketing is a cash outflow; sales is a cash inflow.",
          },
        ],
        ready: true,
      },
      {
        id: "b2c-b2b",
        title: "B2C vs B2B",
        lecture: "L3.2",
        summary: "Selling to a person versus selling to a company.",
        oneLiner: {
          love: "B2C is a fling: quick, easy, and you can switch. B2B is a marriage: slow to decide, long-lasting, lots of paperwork.",
          cafe: "A student buying a latte is B2C. An office signing a 12-month coffee supply deal with a cafe is B2B.",
        },
        takeaway: "B2C is quick and emotional, B2B is slow, big and committee-made.",
        points: [
          "B2C = business to consumer: the seller is a business, the buyer is ==an individual==. **B2B** = business to business: ==both are businesses==. Check who the ==END customer== is.",
          "One order, two transactions: you buying a phone on Amazon is B2C. Amazon's supplier selling to Amazon is B2B. A wholesaler selling to a retailer is B2B.",
          "Long B2C chain: Bisleri sells a bottle for Rs 10 and you pay Rs 20, but Bisleri doesn't get the extra Rs 10. The distributor, wholesaler and retailer each take a share.",
          "Short B2B chain: direct selling, or one intermediary (Caterpillar sells through a distributor: indirect selling). Two entities, three at most.",
          "Compare using ==purchase VALUE, not volume==: one aeroplane is 1 unit but worth billions.",
          "B2B has ==NO impulse buying==, for one reason only: the ==very high purchase value==.",
          "Jilting impact = the ==shock when a buyer cancels after advanced negotiations==. You walking out of an Adidas store doesn't hurt Adidas; a B2B seller with few customers is hit hard.",
        ],
        table: {
          title: "The 10 key differences",
          head: ["Aspect", "B2C", "B2B"],
          rows: [
            ["End customer", "An individual", "A business"],
            ["Number of customers", "Very high (a mall on a weekend)", "Few and geographically concentrated (Airbus: Air India, Emirates, Etihad, Qatar Airways, Air Canada, United, Delta)"],
            ["Supply chain", "Long: manufacturer, distributor, wholesaler, retailer, customer", "Short: direct, or through one distributor"],
            ["Purchase duration", "Minutes to a few days (a car or home within about a month)", "3 months to 1 year"],
            ["Purchase value", "Low (a Rs 2,000 shirt)", "Millions to billions"],
            ["Relationship", "Short-term, transactional; people switch brands for variety", "Long-term, collaborative, like a marriage; boundaries blur"],
            ["Price elasticity", "Elastic", "Inelastic (conditional: firms still want to save cost)"],
            ["Ads and promotions", "High; offers act as a stimulus and drive impulse buying", "Low; no impulse buying"],
            ["Agreements and contracts", "Few", "Many, since mistakes have consequences"],
            ["Decision maker", "An individual (or friends and family in collectivist India)", "A DMU / buying center of 5 to 15 people"],
            ["Jilting impact", "Low", "High"],
          ],
        },
        worked: {
          problem: "Classify: (a) you buy a phone on Amazon, (b) a supplier sells goods to Amazon, (c) Airbus sells planes to Air India.",
          steps: ["(a) B2C: the end customer is a person.", "(b) B2B: Amazon is a business.", "(c) B2B: the buyer is an airline company."],
        },
        checks: [
          {
            kind: "mcq",
            q: "Why is there no impulse buying in B2B?",
            options: ["Few suppliers", "Very high purchase value", "Too many ads", "Short supply chain"],
            answer: 1,
            why: "The sole reason given is the very high purchase value.",
          },
          {
            kind: "mcq",
            q: "Which is typical of B2B, not B2C?",
            options: ["Many customers", "Impulse buying", "Long purchase duration", "Heavy ad promotions"],
            answer: 2,
            why: "B2B decisions take 3 months to a year.",
          },
          {
            kind: "mcq",
            q: "Why does Bisleri not earn the full Rs 20 you pay for a bottle it sells at Rs 10?",
            options: [
              "The government takes it",
              "The distributor, wholesaler and retailer in the long B2C chain each take a share",
              "Bottles are priced at a loss",
              "B2C has no profit",
            ],
            answer: 1,
            why: "A long supply chain means several intermediaries share the margin.",
          },
          {
            kind: "mcq",
            q: "Why is purchase volume a poor yardstick for comparing B2C and B2B?",
            options: ["Volumes are secret", "One unit can carry a huge value, like an aeroplane", "B2B never buys in volume", "B2C volumes are always low"],
            answer: 1,
            why: "Purchase value, not volume, shows the difference.",
          },
        ],
        ready: true,
      },
      {
        id: "services",
        title: "Introduction to services",
        lecture: "L3.3 (also L3.2)",
        summary: "You can't touch a service, so it feels riskier to buy.",
        oneLiner: {
          love: "You can't try out a relationship in a shop. You only know after you're in it.",
          cafe: "A latte can be sniffed and tasted. The barista's service can't be picked off a shelf.",
        },
        takeaway: "A service is a promise, so you judge it by the experience, not by touching it.",
        points: [
          "Exchange creates value. Buying a phone creates tangible value; a service creates economic value in an intangible way.",
          "A service is an ==economic activity performed by one party for another==, with ==no ownership of the physical elements==. A Paris-to-Delhi flight moves you but you don't own the plane; Rentomojo rents furniture to people who move often.",
          "Pure services: the business ==only provides services== (education, transport, consultancy, hospitality, medical, banking). **Add-on services:** a ==service layer on a product== (a service pack with a phone or laptop).",
          "Most services: you pay first, then consume (book the ticket, then fly). Some are consumed first and paid later.",
          "Servitization: ==adding services to products==. Rolls-Royce sells aircraft engines on 'power by the hour': airlines pay for the hours they use.",
        ],
        lists: [
          {
            title: "IHIP: four traits of services",
            items: [
              "Intangible: you ==can't touch, see, smell or feel it== (unlike a pen).",
              "Heterogeneous: ==never exactly the same twice==. A great flight doesn't guarantee the next one; a restaurant on a busy weekend isn't the same as on a weekday.",
              "Inseparable: ==produced and consumed at the same time==, so you must be there (a class, a car service, a dental filling).",
              "Perishable: ==can't be stored or inventoried==. A missed flight is gone.",
            ],
          },
          {
            title: "Why study services",
            items: [
              "About ==80% of GDP== in developed economies (US, France); about ==60% in India==.",
              "==Most jobs== are created in services.",
              "Competitive advantage: firms can't profit from products alone. Services bring ==recurring revenue== (a monthly Netflix subscription).",
            ],
          },
          {
            title: "How services are judged",
            items: [
              "Products are judged on **product quality** and are rich in ==search qualities==: a quick search lets you decide.",
              "Services are judged on **service quality**. **SERVQUAL** (Zeithaml and Parasuraman) lists 5 dimensions: ==reliability, responsiveness, assurance, empathy, tangibles==.",
              "Because of IHIP, buyers feel ==higher risk==, feel uncomfortable, and ==doubt the price and quality==. A cycle shop offered servicing at Rs 500, Rs 1,000 or Rs 2,000: is the premium one really worth it?",
              "Experience attributes: you can judge it ==during or right after== (a flight, a lecture).",
              "Credence attributes: you ==still can't judge it even afterwards== (complex surgery, dental treatment, legal services, insurance, whether a course will help your career).",
            ],
          },
        ],
        worked: {
          problem: "Label each as experience or credence: (a) a flight, (b) a complex surgery, (c) an insurance policy.",
          steps: ["(a) Experience: you know by the end of the trip.", "(b) Credence: you can't judge it even afterwards.", "(c) Credence: you only find out when you claim."],
        },
        checks: [
          {
            kind: "mcq",
            q: "A missed flight cannot be used later. Which IHIP trait is this?",
            options: ["Intangible", "Heterogeneous", "Inseparable", "Perishable"],
            answer: 3,
            why: "Services can't be stored or inventoried, so they perish.",
          },
          {
            kind: "mcq",
            q: "You cannot tell if your insurance policy was good even after buying it. This is a...",
            options: ["Search attribute", "Experience attribute", "Credence attribute", "Product feature"],
            answer: 2,
            why: "You can't judge it even after consuming it, so it is a credence attribute.",
          },
          {
            kind: "mcq",
            q: "Airlines pay Rolls-Royce only for the hours its engines run. This is an example of...",
            options: ["Impulse buying", "Servitization", "A free good", "Perfect competition"],
            answer: 1,
            why: "Adding a service model on top of a product is servitization.",
          },
          {
            kind: "mcq",
            q: "Your favourite restaurant's pizza tastes different on a busy Saturday. Which trait is this?",
            options: ["Intangible", "Heterogeneous", "Inseparable", "Perishable"],
            answer: 1,
            why: "Services vary from one delivery to the next.",
          },
          {
            kind: "mcq",
            q: "Products are usually rich in which kind of quality?",
            options: ["Credence", "Search", "Heterogeneous", "Perishable"],
            answer: 1,
            why: "You can evaluate a tangible product with a quick search before buying.",
          },
        ],
        ready: true,
      },
      {
        id: "org-buying",
        title: "Organisational buying behaviour",
        lecture: "L3.4",
        summary: "How a company buys: eight steps, and a scorecard instead of 'cheapest wins'.",
        oneLiner: {
          love: "Before getting serious you check friends, family and red flags. A company does the same before signing.",
          cafe: "A cafe won't buy a new Rs 5 lakh coffee machine on a whim: it compares quotes, asks the baristas and reviews it later.",
        },
        takeaway: "Companies don't pick the cheapest or the fanciest: they pick the best weighted score.",
        points: [
          "Organisational buying behaviour = ==how B2B firms make purchases==. B2C buying is simple (need, compare, read reviews, buy) and can be impulsive; B2B never is.",
          "The 8 steps: 1 **problem recognition**, 2 **general description of need**, 3 **product specifications**, 4 **supplier search**, 5 **analysis and acquisition of proposals**, 6 **supplier selection**, 7 **selection of order routine**, 8 **post-usage performance review**. (Some textbooks list 7 or 9.)",
          "Why so many steps: few customers, very high purchase value, many people in the decision (the DMU), and a 3-month to 1-year purchase duration.",
          "Each step ==builds on the one before==: the problem defines the need, and the need defines the specs.",
          "Post-usage review is the ==only step common to B2C and B2B==. Expectations met: ==repurchase intention rises==. Not met: the process starts again.",
        ],
        lists: [
          {
            title: "The lecture's example, step by step",
            items: [
              "1 Problem: engineers (users) complain their laptops are slow with poor battery life. Firms buy only when (a) there is a ==problem==, e.g. unhappy with the current supplier, or (b) there is a ==need==, e.g. new technology.",
              "2 Need: the engineers ask the purchase department for faster laptops with good battery life. Firms prefer one solution that meets many needs.",
              "3 Specs: e.g. Intel i7 or above, 13-inch screen for portability, 9+ hours of battery, 16 GB RAM or more. For a big order (250 laptops) they may send an **RFI (request for information)** to ==neutral people== or other companies to double-check, since the laptops must last 3 to 4 years.",
              "4 Supplier search: market research finds 15 vendors; the top 4 (HP, Lenovo, Dell, Apple) are shortlisted on ratings, reviews and image.",
              "5 Proposals: an **RFQ (request for quote)**, which some call an RFP (request for proposal), ==goes to the shortlisted 4==. DMU members from finance, HR, engineering and operations study each quote in detail. B2B prices are lower than B2C because of volume, and include service.",
              "6 Selection: score each supplier on **critical / key success factors (CSF / KSF)**. Each firm picks its own factors and ==weights (summing to 100%)==, rates suppliers ==1 (very poor) to 5 (top)==, multiplies ==weight x rating== and adds up.",
              "7 Order routine: ==the contract details==. E.g. 100 silver, 100 black and 50 rose-coloured laptops, specific software on each batch, 50% paid in cash and 50% in instalments.",
              "8 Post-usage review: do the new laptops solve the problem? If yes, keep buying from Dell.",
            ],
          },
        ],
        table: {
          title: "Quotes and final scores for 250 laptops",
          head: ["Supplier", "Price per laptop", "Weighted score"],
          rows: [
            ["HP", "Rs 65,000 (cheapest)", "4.2"],
            ["Lenovo", "Rs 69,500", "4.3"],
            ["Dell", "Rs 72,000", "==4.5 (selected)=="],
            ["Apple", "Rs 80,000 (dearest)", "4.1"],
          ],
        },
        worked: {
          problem:
            "A cash-rich firm weights price 10%, brand image 20%, service quality 30%, flexibility 10%, product quality 30%. HP is rated price 5, brand 4, service 3, flexibility 5, product 5. What is HP's score, and who wins?",
          steps: [
            "Price: 0.10 x 5 = 0.5. Brand: 0.20 x 4 = 0.8. Service: 0.30 x 3 = 0.9.",
            "Flexibility: 0.10 x 5 = 0.5. Product: 0.30 x 5 = 1.5.",
            "HP total = 0.5 + 0.8 + 0.9 + 0.5 + 1.5 = 4.2.",
            "Lenovo scores 4.3, Dell 4.5, Apple 4.1. ==Dell wins==: neither the cheapest (HP) nor the dearest (Apple).",
            "A rich firm gives price a low weight; another firm would choose different factors and weights.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Weights: Price 50%, Quality 50%. A supplier is rated 4 on price and 5 on quality. Weighted score?",
            answer: 4.5,
            why: "0.5x4 + 0.5x5 = 2.0 + 2.5 = 4.5.",
          },
          {
            kind: "num",
            q: "Weights: price 10%, brand 20%, service 30%, flexibility 10%, product 30%. A supplier is rated 1, 5, 5, 4, 5. Weighted score?",
            answer: 4.5,
            why: "0.1 + 1.0 + 1.5 + 0.4 + 1.5 = 4.5.",
          },
          {
            kind: "mcq",
            q: "Which is the first step of organisational buying?",
            options: ["Supplier search", "Problem recognition", "Order routine", "Request for quote"],
            answer: 1,
            why: "It starts when users notice a problem or need.",
          },
          {
            kind: "mcq",
            q: "Which step is common to both B2C and B2B?",
            options: ["Supplier search", "Product specifications", "Post-usage performance review", "Request for quote"],
            answer: 2,
            why: "Everyone reviews how the purchase worked out.",
          },
          {
            kind: "mcq",
            q: "An RFI is usually sent to...",
            options: ["The shortlisted suppliers, for prices", "Neutral people or other companies, to check the specs", "The CEO, for approval", "Customers, for reviews"],
            answer: 1,
            why: "RFI double-checks specifications. Prices come later through the RFQ.",
          },
          {
            kind: "mcq",
            q: "Payment terms and colour split for 250 laptops are fixed in which step?",
            options: ["Product specifications", "Supplier search", "Selection of order routine", "Post-usage review"],
            answer: 2,
            why: "The order routine holds the contract details.",
          },
        ],
        ready: true,
      },
      {
        id: "b2b-situations",
        title: "B2B buying situations",
        lecture: "L3.5",
        summary: "Not every company purchase needs all eight steps.",
        oneLiner: {
          love: "Ordering your usual at your usual place needs no deliberation. A new city and a new partner needs a lot.",
          cafe: "Reordering paper cups is a quick call. Choosing a first-ever espresso machine needs full research.",
        },
        takeaway: "The more expensive and unfamiliar the buy, the more steps you need.",
        points: [
          "All 8 steps take a lot of time, so how many you do depends on the buying situation.",
          "Straight rebuy: ==inexpensive and/or bought frequently== (pens, office supplies, consumables). Just do ==steps 7 and 8==, or 6 to 8.",
          "'Bought frequently' can include expensive items: after the 250 laptops arrive, ordering 30 more from the same vendor within 2 to 3 months is a straight rebuy.",
          "New task: ==expensive AND bought for the first time== (250 laptops from a new vendor, several photocopying machines). Do ==all 8 steps==.",
          "Modified rebuy: the ==same product with modifications== (new software, a printed logo). The existing supplier, or a third party working with it, may do it. Whether you do all 8 steps ==depends on the cost of the changes==; if it is high, you usually do.",
        ],
        table: {
          title: "Three buying situations",
          head: ["Situation", "When", "Steps"],
          rows: [
            ["Straight rebuy", "Inexpensive and/or bought frequently", "7 and 8 (or 6 to 8)"],
            ["Modified rebuy", "Same product, with changes", "Depends on the cost of the changes"],
            ["New task", "Expensive and bought for the first time", "All 8"],
          ],
        },
        worked: {
          problem:
            "IIT Madras orders Paradox hoodies at about Rs 500 each. Classify: (a) the first 10,000 hoodies, (b) 200 more of the same, (c) the same hoodies with the logo and your name printed at Rs 50 to 60 extra each.",
          steps: [
            "(a) New task: a big, first-time order. All 8 steps.",
            "(b) Straight rebuy: just place the order.",
            "(c) Modified rebuy: Rs 50 x 10,000 = Rs 5 lakh extra, and the current vendor may not be able to print. A big cost, so likely all 8 steps.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "A company reorders office pens from its usual supplier. This is a...",
            options: ["New task", "Modified rebuy", "Straight rebuy", "Impulse buy"],
            answer: 2,
            why: "Cheap and frequent: a straight rebuy, only the last steps are needed.",
          },
          {
            kind: "mcq",
            q: "An expensive purchase made for the first time requires...",
            options: ["Only step 8", "Steps 7 and 8", "All 8 steps", "No steps"],
            answer: 2,
            why: "A new task goes through all eight steps.",
          },
          {
            kind: "num",
            q: "Printing a logo costs Rs 50 extra per hoodie on 10000 hoodies. Extra cost in lakh rupees?",
            answer: 5,
            why: "50 x 10000 = 500000 = 5 lakh. A cost this size usually means doing all the steps.",
          },
          {
            kind: "mcq",
            q: "A firm adds 30 laptops to last month's order of 250 from the same vendor. This is...",
            options: ["New task", "Modified rebuy", "Straight rebuy", "Not a B2B purchase"],
            answer: 2,
            why: "Same product, same vendor, bought again soon: a straight rebuy.",
          },
        ],
        ready: true,
      },
      {
        id: "buying-dmu",
        title: "Decision Making Unit (DMU)",
        lecture: "L3.6",
        summary: "In a big purchase, a team decides, not one person. Each member plays a role.",
        oneLiner: {
          love: "Before your partner says yes, there's the friend who vets you, the parents who weigh in and the one who finally decides.",
          cafe: "In a cafe: baristas flag the problem, the manager starts the buying, the accountant caps the budget, the owner signs.",
        },
        takeaway: "Nobody buys big alone: win the team, and get past the gatekeeper.",
        points: [
          "DMU = **Decision Making Unit**, also called the ==buying center==, or the buying and usage center (BUC). Typically ==5 to 15 people== from operations, finance, HR, quality and engineering: more in big firms, fewer in small ones.",
          "Why a group? B2B purchase value runs to millions or billions, and a wrong choice has ==serious consequences==.",
          "==One person can play several roles==, especially in small firms (the purchase department can be both initiator and gatekeeper).",
          "Recommended viewing from the lecture: the 'Buying center song' by Greg Rich on YouTube.",
        ],
        lists: [
          {
            title: "The roles",
            items: [
              "Users: use the product or service, ==spot the problem== and specify needs (the engineers with slow laptops).",
              "Initiators: ==take the problem further== (the engineers' supervisor or manager, or the purchase department).",
              "Gatekeepers: ==control access to the DMU==. Sellers chase the few B2B customers, so gatekeepers keep random sellers out. Security checking ID cards at IIT Madras; finance filtering out any laptop above Rs 70,000; quality allowing only top-tier vendors.",
              "Influencers: senior people close to the decision maker (heads of department, directors, VPs). They debate: finance says anything above Rs 70,000 isn't feasible, operations says a cheaper laptop will bring the same problem back. Then they ==recommend a top 1, 2, 3==.",
              "Decision maker: the ==final authority who signs== (CEO, chief purchase officer, C-suite, or a committee where power is shared). They can decide alone but rarely do.",
            ],
          },
          {
            title: "Negative inheritance of domino effect (spillover)",
            items: [
              "B2C: a defective phone hurts you, and maybe your family.",
              "B2B: a wrong supplier hurts the business customer ==AND its clients==. A failure upstream ==spreads through the whole downstream chain==.",
              "That is why B2B decisions get so much scrutiny. (This returns in service failure and recovery.)",
            ],
          },
        ],
        worked: {
          problem:
            "Engineers say their laptops are slow. Their manager asks purchase to look into it. Finance says nothing above Rs 70,000. The director recommends Dell. The CEO signs. Name each role.",
          steps: [
            "Engineers = users.",
            "Manager / purchase department = initiator.",
            "Finance cutting the budget = gatekeeper.",
            "Director = influencer.",
            "CEO = decision maker.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Finance rejects every quote above the budget. Finance is acting as a...",
            options: ["User", "Gatekeeper", "Initiator", "Decision maker"],
            answer: 1,
            why: "It filters who stays in the process, which is the gatekeeper role.",
          },
          {
            kind: "mcq",
            q: "Who usually spots the problem first?",
            options: ["Users", "CEO", "Suppliers", "Auditors"],
            answer: 0,
            why: "Users actually use the product and notice problems.",
          },
          {
            kind: "mcq",
            q: "DMU is another name for the...",
            options: ["Supply chain", "Buying center", "Sales team", "Marketing mix"],
            answer: 1,
            why: "The decision making unit is the buying center.",
          },
          {
            kind: "mcq",
            q: "A bad component supplier causes a car maker's cars to fail, upsetting its dealers and drivers. This is...",
            options: ["Jilting impact", "Negative inheritance of domino effect", "Impulse buying", "Economies of scope"],
            answer: 1,
            why: "An upstream failure spills over to everyone downstream.",
          },
          {
            kind: "mcq",
            q: "Heads of department who debate the options and recommend a shortlist are...",
            options: ["Users", "Gatekeepers", "Influencers", "Initiators"],
            answer: 2,
            why: "Influencers are senior people who discuss, assess and recommend.",
          },
        ],
        ready: true,
      },
    ],
  },
  {
    id: "5",
    title: "Finance and accounting basics",
    blurb: "Assets, liabilities, equity and the income statement: the numbers behind most business data.",
    topics: [
      {
        id: "accounting-intro",
        title: "What accounting is and why it matters",
        lecture: "L5.1 / L5.2 / L5.3",
        summary: "Accounting turns day-to-day business activity into structured numbers that other people can read and trust.",
        oneLiner: {
          love: "You keep a shared note of who paid for dinner and who owes whom. You both trust it because you write it the same way every time.",
          cafe: "Every sale, bill and wage at a cafe is written down in the same way, so the owner and the bank read the same story.",
        },
        takeaway: "Accounting is the language of business, and GAAP makes sure everyone speaks it the same way.",
        points: [
          "Most of what we call data or big data is ==money in disguise==: transactions, inventory, payroll. A data analyst who doesn't understand the basics can get the business into trouble.",
          "Warren Buffett: accounting is ==the language of business==. A business uses it to communicate its transactions: selling, purchasing, spending and investing.",
          "**Financial accounting** converts day-to-day activity into ==structured financial information== that users can understand. Its key goal is to ==record and report the company's financial performance==.",
          "Why a business needs it: to ==capture its activity== meaningfully, to ==track performance== (is the company making money or losing it?), and to ==build trust== by following one common set of rules.",
          "**GAAP** (generally accepted accounting principles) are standard rules every company follows when preparing its statements. Without them you couldn't compare one company with another. In India, the Accounting Standards Board draws on these principles.",
          "As a data analyst you can be an ==internal user== (on the company's own data team) or an ==external user== (a financial or credit analyst at another organisation). You could be either.",
        ],
        lists: [
          {
            title: "Four functions of financial accounting",
            items: [
              "Recording: logging every transaction. It started as bookkeeping, including the double-entry method.",
              "Classifying: grouping similar transactions together. Sales in one bucket, each kind of expense in another, investments in another.",
              "Summarising: turning the classified data into reports. The three main ones are the ==income statement== (profit and loss account), the ==balance sheet== and the ==cash flow statement==.",
              "Interpreting and communicating: users read, analyse and use the reports to make decisions.",
            ],
          },
          {
            title: "Who uses accounting information",
            items: [
              "Internal users: the company's management, employees and suppliers, and the departments inside it.",
              "External users: lenders (a bank like SBI that has loaned money), investors and shareholders, analysts who track listed companies, and government agencies.",
            ],
          },
          {
            title: "Three core principles (GAAP)",
            items: [
              "Revenue recognition: record a sale ==when the goods or services are provided== and accepted, at the amount you expect to receive, ==regardless of when the cash arrives==.",
              "Expense recognition (the matching principle): record an expense in ==the same period as the revenue it helped generate==, even if you pay later.",
              "Cost principle (the measurement principle): record an asset at its ==original historical price==, whatever its market value is today.",
            ],
          },
        ],
        table: {
          title: "Three types of accounting",
          head: ["Type", "Focus", "Who it serves"],
          rows: [
            ["Financial accounting", "Record, classify, summarise and report day-to-day transactions", "Internal and external users"],
            ["Cost and management accounting", "Controlling costs, becoming more efficient, deciding on investments such as new machinery", "Inside the organisation"],
            ["Tax accounting", "Following the tax rules set by the state or central government", "The company meeting its tax obligations"],
          ],
        },
        worked: {
          problem:
            "A company delivers headphones in October and the customer pays in December. It pays a sales commission in November for that October sale. It bought machinery in 2010 for Rs 5 lakh that would sell for more today. When is each item recorded, and at what value?",
          steps: [
            "Revenue recognition: the sale is recorded in October, when the goods were delivered and accepted. December, when the cash arrives, doesn't matter.",
            "Matching principle: the commission is an expense of October, the same period as the sale it helped generate, even though it is paid in November.",
            "Cost principle: the machinery stays on the books at its historical cost of Rs 5 lakh, not its current market value.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "A company delivers goods in October and the client pays in December. When is the revenue recognised?",
            options: ["October", "December", "When the invoice is paid in full", "At the end of the year"],
            answer: 0,
            why: "Revenue is recognised when the goods are provided to the customer, not when the cash comes in.",
          },
          {
            kind: "mcq",
            q: "Which principle says an expense belongs in the same period as the revenue it helped generate?",
            options: ["Cost principle", "Matching principle", "Revenue recognition principle", "Measurement principle"],
            answer: 1,
            why: "The expense recognition (matching) principle pairs expenses with the revenue they helped earn.",
          },
          {
            kind: "mcq",
            q: "A machine bought for Rs 5 lakh in 2010 is worth more today. How does the cost principle record it?",
            options: ["At today's market value", "At Rs 5 lakh, its original price", "At the average of both", "It isn't recorded"],
            answer: 1,
            why: "The cost principle records assets at their original historical price.",
          },
          {
            kind: "mcq",
            q: "Which type of accounting is mainly internal and helps management control costs and decide on investments?",
            options: ["Financial accounting", "Tax accounting", "Cost and management accounting", "Public accounting"],
            answer: 2,
            why: "Cost and management accounting stays inside the organisation and focuses on costs and investment decisions.",
          },
          {
            kind: "mcq",
            q: "A credit analyst at a bank reads a company's statements before approving a loan. This analyst is a(n)...",
            options: ["Internal user", "External user", "Gatekeeper", "Shareholder only"],
            answer: 1,
            why: "A lender looks at the company from outside, so it is an external user.",
          },
        ],
        ready: true,
      },
      {
        id: "assets",
        title: "Assets: the asset side of the balance sheet",
        lecture: "L5.4",
        summary: "An asset is something the business owns or controls that will help it earn money in the future.",
        oneLiner: {
          love: "Your partner's car that gets you both to work is an asset. The petrol you burn driving it is not.",
          cafe: "The cafe's espresso machine is an asset. The coffee beans it grinds today are used up today.",
        },
        takeaway: "If it will keep earning for you, it's an asset. If you hold it to sell, it's a product.",
        points: [
          "The **balance sheet** is a statement on a specific date. One side shows what the business owns (assets), the other shows what it owes and how it was funded.",
          "An asset is something the business ==owns or controls== so that it can earn revenue or profit in the future. Example: a car owned by an Uber driver.",
          "Intention matters. A car for an Uber driver or a transporter is an asset. A car for a ==car dealer who buys and sells cars is a product==, not an asset. A plot of land held by a real estate company that trades land is also a product.",
          "Three tests for an asset: ==owned or controlled by the company==, ==creates future economic value==, and gives a ==competitive advantage==.",
        ],
        lists: [
          {
            title: "Fixed assets",
            items: [
              "Used for a long time: outside 12 months, and on average about three to five years.",
              "Examples: land, the building the company works in, plant and machinery, furniture and fixtures.",
            ],
          },
          {
            title: "Current assets",
            items: [
              "Liquid or nearly liquid, used to ==run day-to-day operations==. Anything that is cash or can be turned into cash.",
              "Cash and bank balances, plus marketable securities or short-term investments.",
              "Debtors or receivables: customers who bought on credit and haven't paid yet.",
              "Inventory: raw materials, work in progress and finished goods.",
              "Short-term loans and advances given to other organisations, and prepaid expenses such as a year of insurance paid in advance.",
              "The three key types to remember: ==cash and bank, debtors, inventory==.",
            ],
          },
          {
            title: "Investments",
            items: [
              "Long-term investments from surplus cash, such as government securities and bonds.",
              "Strategic stakes in other companies. The lecture's example is Tata Motors holding a large stake in Jaguar Land Rover.",
              "Equity or non-equity investments, including investing in startups as an angel or first-time investor.",
            ],
          },
          {
            title: "Tangible and intangible assets",
            items: [
              "Tangible: you can touch and feel it (machinery, building, plant, furniture, land).",
              "Intangible: no physical form but real value, as long as the company owns it and it creates future value.",
              "Examples: a pharmaceutical company's drug patents, a software company's source code, apps and platforms, a purchased customer database.",
            ],
          },
        ],
        worked: {
          problem:
            "An electronics distributor buys and sells laptops. It also owns a delivery van, holds Rs 3 lakh in unpaid customer bills and has a patent on a charging design. Classify each.",
          steps: [
            "Laptops held for sale: a product held as inventory, which is a current asset. The distributor buys and sells them rather than using them to earn.",
            "Delivery van: a fixed, tangible asset, used for years to earn.",
            "Unpaid customer bills: debtors (receivables), a current asset.",
            "Patent: an intangible asset, because it has no physical form but creates future value.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "A dealer who buys and sells cars looks at the cars on the lot. For the dealer these are...",
            options: ["Fixed assets", "Products, not assets", "Liabilities", "Equity"],
            answer: 1,
            why: "Something held to buy and sell is a product. The same car would be an asset for an Uber driver.",
          },
          {
            kind: "mcq",
            q: "Which one is a current asset?",
            options: ["Factory building", "Debtors (receivables)", "Plant and machinery", "Land"],
            answer: 1,
            why: "Debtors will turn into cash soon, so they are current assets. The others are fixed assets.",
          },
          {
            kind: "mcq",
            q: "A drug company's patent on a new medicine is...",
            options: ["A tangible fixed asset", "An intangible asset", "A current liability", "An expense"],
            answer: 1,
            why: "A patent can't be touched but is owned and creates future value, so it is an intangible asset.",
          },
          {
            kind: "mcq",
            q: "Fixed assets are usually used over a period of...",
            options: ["Less than a week", "About a month", "More than 12 months", "Exactly one day"],
            answer: 2,
            why: "Fixed assets are long-term, beyond 12 months.",
          },
          {
            kind: "mcq",
            q: "A company pays a full year of insurance on day one. Right after paying, this is a...",
            options: ["Fixed asset", "Current asset (prepaid expense)", "Long-term liability", "Dividend"],
            answer: 1,
            why: "It is paid in advance for a benefit to come, so it counts as a current asset called a prepaid expense.",
          },
        ],
        ready: true,
      },
      {
        id: "liabilities",
        title: "Liabilities: the liability side of the balance sheet",
        lecture: "L5.5",
        summary: "A liability is something the business owes to someone else, from a past deal, to be paid in cash, goods or services.",
        oneLiner: {
          love: "You borrowed money from a friend for a phone. It is not yours to spend, because you owe it back.",
          cafe: "The cafe got milk on credit and the supplier expects payment in 30 days. That bill is a liability.",
        },
        takeaway: "What you own is an asset. What you owe is a liability. Short debts are current, long debts are not.",
        points: [
          "A liability is ==what the business owes==, where an asset is what it owns. It is an obligation to a third party: a lender, a supplier, employees or the government.",
          "Three characteristics: it ==arises from a past transaction==, it involves a ==future outflow of resources== (cash, goods or services), and it is a ==legal obligation==.",
          "Lecture example: an electronic shop buys phones worth Rs 2 lakh on credit, payable in 30 days. Past transaction, future cash outflow, legal obligation, and due soon, so it is a current liability.",
        ],
        lists: [
          {
            title: "Current liabilities",
            items: [
              "Short-term obligations, paid within about 12 months. They arise from running day-to-day operations.",
              "Creditors: suppliers who sold you raw materials on credit. Credit periods are usually 30 to 60 days, at most about 90.",
              "Accrued or outstanding expenses, such as salaries not yet paid.",
              "Income tax payable, and accounts or notes payable (promissory notes to suppliers).",
            ],
          },
          {
            title: "Non-current liabilities (long-term loans)",
            items: [
              "Paid back over more than 12 months, and meant to ==fund long-term assets== such as machinery, buildings and land.",
              "The business repays the loan and also pays ==interest==. Think of a home loan of 10 to 30 years.",
              "Lecture example: the electronic shop takes a Rs 20 lakh loan from SBI to repay over five years, a long-term liability.",
            ],
          },
          {
            title: "Secured and unsecured loans",
            items: [
              "Secured loan: backed by an asset (property, gold) called ==collateral==. It gives the lender a cushion, so the interest rate is ==lower== and terms are better.",
              "Unsecured loan: no security. The lender takes more risk, so the interest rate is ==higher==. Higher risk, higher return.",
            ],
          },
        ],
        table: {
          title: "Current vs non-current liabilities",
          head: ["", "Current", "Non-current"],
          rows: [
            ["Due in", "Within about 12 months", "Beyond 12 months"],
            ["Purpose", "Fund day-to-day operations", "Fund long-term assets"],
            ["Examples", "Creditors, outstanding salaries, tax payable", "Long-term bank loans"],
          ],
        },
        worked: {
          problem: "Classify: (a) Rs 50,000 owed to a raw-material supplier due in 45 days, (b) a 15-year loan for a new factory, (c) salaries earned this month but unpaid.",
          steps: [
            "(a) Creditors, a current liability: due within a short period and part of daily operations.",
            "(b) Non-current liability: it funds a long-term asset and is repaid over more than 12 months.",
            "(c) Outstanding expense, a current liability: employees can't wait for a long time to be paid.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Which is NOT one of the three characteristics of a liability?",
            options: ["Arises from a past transaction", "Involves a future outflow of resources", "It must be a physical object", "It is a legal obligation"],
            answer: 2,
            why: "A liability needn't be physical. It is an obligation from a past deal, to be settled in the future.",
          },
          {
            kind: "mcq",
            q: "A supplier gives a business 45 days to pay for raw materials. This is a...",
            options: ["Non-current liability", "Current liability", "Fixed asset", "Dividend"],
            answer: 1,
            why: "It is a short-term obligation from day-to-day operations, so it is a current liability (creditors).",
          },
          {
            kind: "mcq",
            q: "Why is a secured loan usually cheaper than an unsecured one?",
            options: ["The bank is less risky because collateral backs it", "The bank hates interest", "The loan is shorter", "The law caps the rate"],
            answer: 0,
            why: "Collateral gives the lender a cushion, so it takes less risk and charges less interest.",
          },
          {
            kind: "mcq",
            q: "A Rs 20 lakh bank loan repaid over five years is mainly a...",
            options: ["Current asset", "Long-term (non-current) liability", "Prepaid expense", "Intangible asset"],
            answer: 1,
            why: "It is repaid over more than 12 months, so it is a non-current liability.",
          },
          {
            kind: "mcq",
            q: "Unpaid employee salaries at month end are classed as...",
            options: ["An accrued (outstanding) expense, a current liability", "A fixed asset", "A long-term loan", "Equity"],
            answer: 0,
            why: "The business owes the pay soon, so it is an outstanding expense and a current liability.",
          },
        ],
        ready: true,
      },
      {
        id: "accounting-equation",
        title: "Capital and the accounting equation",
        lecture: "L5.6",
        summary: "Everything a company owns is funded either by what it owes or by what its owners put in: Assets = Liabilities + Owner's equity.",
        oneLiner: {
          love: "A flat you bought for Rs 50 lakh: say Rs 30 lakh is the home loan and Rs 20 lakh is your own money. The flat is always funded by the two together.",
          cafe: "A cafe's new oven is paid for with the owner's savings, a bank loan, or both. There is no third source.",
        },
        takeaway: "Assets = Liabilities + Equity, and every transaction keeps both sides equal.",
        points: [
          "**Equity capital** is the owners' money in the business. It starts with the ==initial capital== (also called paid-up capital) and changes over time.",
          "Equity = money invested + ==accumulated profits== (reserves) - accumulated losses - owners' withdrawals.",
          "Reserves and surplus include the profit and loss balance, general reserves, ==capital reserve== (profit from selling a non-operating item such as machinery) and ==securities premium==.",
          "Securities premium: if a share has a face value of Rs 10 and is issued at Rs 50, the Rs 40 difference is the share premium.",
          "The accounting equation: ==Assets = Liabilities + Owner's equity==. Total assets are always funded either by liabilities or by the owners' money, so the equation always balances.",
        ],
        lists: [
          {
            title: "Equity capital vs preference capital",
            items: [
              "Preference shareholders get a ==fixed, guaranteed dividend== (for example 10%). Equity shareholders get no fixed return.",
              "On liquidation, preference shareholders are paid ==first==. Example: Rs 100 equity and Rs 100 preference, with only Rs 150 to distribute. Preference gets the first Rs 100 and equity gets the remaining Rs 50.",
              "Why equity still dominates: its return has ==no ceiling== if the company does well, and equity holders get ==voting rights==. Preference holders have none.",
            ],
          },
        ],
        worked: {
          problem:
            "Alpha Consulting starts with Rs 50,000 cash from the founder. It then buys servers worth Rs 10,000 on credit. Later it pays Rs 4,000 cash to the vendor. Check the equation after each step.",
          steps: [
            "Founder invests Rs 50,000: assets (cash) 50,000 = liabilities 0 + equity 50,000.",
            "Buys servers on credit: assets 50,000 + 10,000 = 60,000. Liabilities 10,000 + equity 50,000 = 60,000.",
            "Pays Rs 4,000 to the vendor: assets fall to 56,000. Liabilities fall to 6,000. Equity stays 50,000, so 6,000 + 50,000 = 56,000.",
            "Each time, both sides moved together, so the equation balanced.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "The accounting equation is...",
            options: ["Assets = Liabilities - Equity", "Assets = Liabilities + Owner's equity", "Equity = Assets + Liabilities", "Liabilities = Assets + Equity"],
            answer: 1,
            why: "Everything the company owns is funded by what it owes plus what the owners put in.",
          },
          {
            kind: "num",
            q: "Alpha Consulting has Rs 50,000 equity and buys servers worth Rs 10,000 on credit. What are its total assets, in rupees?",
            answer: 60000,
            why: "Cash 50,000 plus servers 10,000 is 60,000. The liability of 10,000 plus equity 50,000 also gives 60,000.",
          },
          {
            kind: "num",
            q: "It then pays Rs 4,000 cash to the vendor. What is its liability now, in rupees?",
            answer: 6000,
            why: "The Rs 10,000 owed falls by 4,000 to 6,000. Assets also fall by 4,000 to 56,000.",
          },
          {
            kind: "mcq",
            q: "On liquidation, who is repaid first?",
            options: ["Equity shareholders", "Preference shareholders", "Both at the same time", "The founders"],
            answer: 1,
            why: "Preference shareholders get priority over equity shareholders.",
          },
          {
            kind: "mcq",
            q: "A share with face value Rs 10 is issued at Rs 50. The Rs 40 extra is called...",
            options: ["Capital reserve", "Securities (share) premium", "Bad debt", "Prepaid expense"],
            answer: 1,
            why: "The premium charged over the face value is the securities premium.",
          },
        ],
        ready: true,
      },
      {
        id: "accounting-for-analysts",
        title: "Why accounting matters for data analysts",
        lecture: "L5.7",
        summary: "Three numbers (assets, liabilities, equity) let an analyst judge a company's health, read its data correctly and suggest decisions.",
        oneLiner: {
          love: "Someone says they earn well. You only understand what that means once you see how much they owe and how much they have saved.",
          cafe: "Sales are up 25% at the cafe, but the till is emptier and customers owe you more. Growth that isn't collected isn't real.",
        },
        takeaway: "Read data through accounting concepts and you see the health, the truth and the next decision.",
        points: [
          "Knowing assets tells you ==where the business invests its money==. Liabilities tell you ==how funds are raised and borrowed==. Equity tells you ==how much value is created for shareholders==.",
          "Three ways accounting helps an analyst: understand the ==business health==, ==interpret data correctly==, and ==propose decisions== to senior stakeholders.",
        ],
        lists: [
          {
            title: "Example 1: business health (ABC Limited)",
            items: [
              "Assets Rs 100 crore, liabilities Rs 85 crore, equity Rs 15 crore.",
              "Liabilities are far bigger than equity, so the company is ==highly leveraged== (heavily funded by debt).",
              "A loss of just Rs 10 to 15 crore could wipe out all the equity, so its financial health looks ==fragile or risky==.",
              "Be careful: that's only a first read. You need many other data points before a firm conclusion.",
            ],
          },
          {
            title: "Example 2: interpreting data",
            items: [
              "Sales are up 25%. But cash is declining, liabilities are rising and receivables are high.",
              "Growth is not real if it is ==credit-driven==: the company isn't collecting the money it is owed.",
              "Debt isn't automatically bad either. Judge it by what it was used for and what growth it brought.",
            ],
          },
          {
            title: "Example 3: proposing decisions",
            items: [
              "Rs 20 crore of cash sits idle, so the return on assets is low.",
              "An analyst can propose: invest in an expansion project, pay off outstanding liabilities, or return the money as dividends.",
            ],
          },
        ],
        worked: {
          problem: "A firm's sales grew 25% this year. Cash fell, receivables rose and liabilities rose. Is the growth healthy?",
          steps: [
            "Sales growth alone looks good.",
            "But cash is falling and receivables are rising, so customers are buying on credit and not paying yet.",
            "Liabilities are also rising, so the firm is probably borrowing to cover the gap.",
            "Conclusion: the growth is credit-driven and not real. Check collections before celebrating.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "A company has assets of Rs 100 crore, liabilities of Rs 85 crore and equity of Rs 15 crore. It looks...",
            options: ["Debt-free", "Highly leveraged", "Very liquid", "Overcapitalised"],
            answer: 1,
            why: "Liabilities are far larger than equity, so it depends heavily on debt.",
          },
          {
            kind: "mcq",
            q: "Sales rise 25%, but cash falls and receivables rise. What is the best reading?",
            options: ["Growth is real and healthy", "Growth is credit-driven and may not be real", "The company will certainly go bankrupt", "Nothing can be said"],
            answer: 1,
            why: "The company is selling but not collecting, which is why cash is falling.",
          },
          {
            kind: "mcq",
            q: "Rs 20 crore of cash sits idle. Which is NOT one of the lecture's suggested uses?",
            options: ["Invest in an expansion project", "Pay off outstanding liabilities", "Return it as dividends", "Hide it from shareholders"],
            answer: 3,
            why: "The lecture suggests investing, paying off liabilities or returning dividends.",
          },
          {
            kind: "mcq",
            q: "Idle cash tells an analyst that...",
            options: ["Return on assets is low", "Equity is negative", "Debt is bad", "Sales are zero"],
            answer: 0,
            why: "Assets that sit idle aren't earning a return, so return on assets is low.",
          },
        ],
        ready: true,
      },
      {
        id: "income-statement-basics",
        title: "The income statement: revenue and expenses",
        lecture: "L5.8",
        summary: "The income statement (profit and loss account) shows what a business earned and what it spent to earn it.",
        oneLiner: {
          love: "A friend who always orders big isn't richer. What matters is what is left after the bills.",
          cafe: "A cafe can sell more than its rival and still earn less, if its costs run away.",
        },
        takeaway: "Higher revenue is not higher profit. Watch costs, and check that credit sales turn into cash.",
        points: [
          "The income statement is also called the trading and profit and loss account. Its top line is ==revenue (sales)==: money from selling goods or services.",
          "Lecture example: Ravi's lemonade stall sells at Rs 10 a glass. On 1 June he sells 50 glasses, so revenue is Rs 500. At about 60 glasses a day for 30 days, June revenue is 1,800 glasses x Rs 10 = Rs 18,000.",
          "==Expenses== are the costs of running the business and generating revenue: rent, salaries, marketing, utilities, raw materials.",
          "==Revenue minus expenses = profit.== Companies often chase revenue first to scale, then control costs. Capital-heavy sectors like cement start with much higher costs than software.",
          "Asset vs expense: an asset ==helps earn revenue in the future== (a juice machine). An expense is ==used up now== (lemons, sugar, cups, rent). Fuel for a car is an expense, the car is an asset.",
          "Cash sale: paid on the spot. ==Credit sale==: the customer promises to pay later, often in 30 or 60 days. The buyer is a debtor or receivable.",
          "==Bad debt==: if a credit customer never pays, the business writes it off as an expense. If Ravi sold Rs 200 on credit and Rs 50 was never paid, that Rs 50 is a loss.",
          "Credit sales are normal, especially in B2B. But an analyst should compare sales growth with cash flow to see whether the sales are real.",
        ],
        lists: [
          {
            title: "Fixed and variable expenses",
            items: [
              "Variable: change with production or sales. Lemons, sugar and cups rise as Ravi sells more glasses.",
              "Fixed: don't change with sales, at least in the short term. The shop rent is the same for 1 glass or 1,000.",
              "Fixed costs can step up if the business scales a lot, such as renting a second shop.",
            ],
          },
        ],
        table: {
          title: "Why revenue is not profit",
          head: ["", "Revenue", "Expenses", "Profit"],
          rows: [
            ["Company A", "Rs 1,00,000", "Rs 50,000", "Rs 50,000"],
            ["Company B", "Rs 1,50,000", "Rs 1,20,000", "Rs 30,000"],
          ],
        },
        worked: {
          problem: "Ravi spends Rs 200 on lemons, Rs 100 on sugar and Rs 50 on cups. He also buys a juice machine. Which of these are expenses and which is an asset?",
          steps: [
            "Lemons, sugar and cups are used up making lemonade: expenses, Rs 350 in total.",
            "The juice machine will help earn revenue for a long time: an asset, not an expense.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Ravi sells about 60 glasses a day at Rs 10 a glass for 30 days. What is his June revenue, in rupees?",
            answer: 18000,
            why: "60 x 30 = 1,800 glasses, and 1,800 x 10 = Rs 18,000.",
          },
          {
            kind: "num",
            q: "Company B has revenue of Rs 1,50,000 and expenses of Rs 1,20,000. What is its profit, in rupees? (Type without commas.)",
            answer: 30000,
            why: "150000 minus 120000 is 30000. Company B has more revenue than A but less profit.",
          },
          {
            kind: "mcq",
            q: "A customer who bought on credit never pays. The business writes it off as a...",
            options: ["Dividend", "Bad debt (an expense)", "Fixed asset", "Capital reserve"],
            answer: 1,
            why: "Money that will never come back is a bad debt, treated as an expense or loss.",
          },
          {
            kind: "mcq",
            q: "Shop rent that stays the same whether Ravi sells 1 or 1,000 glasses is a...",
            options: ["Variable expense", "Fixed expense", "Credit sale", "Prepaid asset"],
            answer: 1,
            why: "Fixed expenses don't change with sales volume in the short term.",
          },
          {
            kind: "mcq",
            q: "Ravi buys a juice machine that will serve him for years. It is...",
            options: ["An expense", "An asset", "A bad debt", "A dividend"],
            answer: 1,
            why: "It helps generate future revenue, so it is an asset, unlike lemons that are used up.",
          },
        ],
        ready: true,
      },
      {
        id: "timing-dividends",
        title: "Timing concepts and dividends",
        lecture: "L5.9",
        summary: "An expense counts when it is incurred, not when it is paid. Prepaid expenses are assets, outstanding expenses are liabilities, and dividends are not expenses.",
        oneLiner: {
          love: "Booking a year of gym in January doesn't make it January's cost. You use it one month at a time.",
          cafe: "The cafe's weekly rent is due on Sunday, but Wednesday's coffee already used up three days of it.",
        },
        takeaway: "Expenses follow use, not payment. Dividends come out of profit, they are not a cost.",
        points: [
          "==Purchases== are expenses for key raw materials, or goods bought to process or sell. They can be cash purchases or ==credit purchases== (the supplier is a creditor or payable).",
          "Other expenses, like utilities, electricity, gas, water and salaries, can also be credit expenses paid later.",
          "Lecture example: lemons Rs 200 in cash, sugar Rs 100 on credit and rent Rs 300 as a credit expense. The day's expense is Rs 600, even though Rs 400 is unpaid.",
          "==Not paying in cash doesn't mean it isn't an expense.== It still matches the revenue it helped earn.",
          "==Dividend== = a part of net profit paid out to the owners or shareholders. Net profit = sales minus total expenses.",
          "Example: Ravi's revenue is Rs 500 and expenses are Rs 400, so profit is Rs 100. He keeps Rs 60 for growth and takes Rs 40 as a dividend.",
          "==A dividend is not an expense==. Expenses come before profit, dividends come after. No profit means no dividend. Investors judge companies by their dividend record.",
        ],
        lists: [
          {
            title: "Prepaid and outstanding expenses (rent Rs 2,100 a week = Rs 300 a day)",
            items: [
              "Prepaid expense: paid in advance. If Ravi has paid the whole week and used day one, Rs 300 is the expense and Rs 1,800 is a ==prepaid expense, which is an asset== because it gives future benefit.",
              "Outstanding expense: used but not yet paid. If Ravi hasn't paid for three days, 3 x Rs 300 = Rs 900 is an ==outstanding expense, which is a liability==.",
              "They are mirror images: prepaid is an asset, outstanding is a liability.",
            ],
          },
        ],
        worked: {
          problem: "Rent is Rs 2,100 for a week (Rs 300 a day). (a) Ravi paid the full week up front and it is the end of day 1. (b) Ravi has paid nothing and it is the end of day 3. What is recorded?",
          steps: [
            "(a) Expense so far: Rs 300. Prepaid expense (asset): 2,100 minus 300 = Rs 1,800.",
            "(b) Expense so far: 3 x 300 = Rs 900, unpaid. This is an outstanding expense (liability) of Rs 900.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Weekly rent is Rs 2,100 and Ravi has paid for the whole week. At the end of day 1, how much is a prepaid expense (asset), in rupees?",
            answer: 1800,
            why: "Rs 300 is used up on day 1, so 2,100 minus 300 leaves Rs 1,800 as a prepaid asset.",
          },
          {
            kind: "num",
            q: "Ravi hasn't paid rent for three days (Rs 300 a day). What is the outstanding expense, in rupees?",
            answer: 900,
            why: "3 x 300 is 900. It is a liability because Ravi still has to pay it.",
          },
          {
            kind: "mcq",
            q: "A prepaid expense is recorded as a(n)...",
            options: ["Asset", "Liability", "Dividend", "Revenue"],
            answer: 0,
            why: "It gives a future benefit, so it is an asset until used up.",
          },
          {
            kind: "mcq",
            q: "Dividends are...",
            options: ["An expense that reduces profit", "A distribution of profit to owners", "A kind of bad debt", "A current asset"],
            answer: 1,
            why: "Dividends are paid out of profit, after expenses, so they are not an expense.",
          },
          {
            kind: "mcq",
            q: "A company buys sugar on credit. Is it an expense now?",
            options: ["No, only when paid", "Yes, even though it isn't paid yet", "Only if above Rs 100", "Only at year end"],
            answer: 1,
            why: "Expenses are counted when incurred, even if the cash is paid later.",
          },
        ],
        ready: true,
      },
      {
        id: "alpha-case",
        title: "Case: Alpha Consulting's first month",
        lecture: "L5.10",
        summary: "Seven transactions, each checked against Assets = Liabilities + Equity. This pulls the whole week together.",
        oneLiner: {
          love: "Splitting a trip bill, you note who paid, who owes and what each person's share is, and it all has to add up.",
          cafe: "The cafe's first month: insurance prepaid, a big order on credit, a supplier bill, wages due. Each one nudges the books in a set way.",
        },
        takeaway: "Every transaction keeps assets equal to liabilities plus equity. Work out which side each part touches.",
        points: [
          "Each transaction below changes the balance sheet. Check that assets still equal liabilities plus equity afterwards.",
        ],
        lists: [
          {
            title: "The transactions",
            items: [
              "1. Pays Rs 6,000 cash for a six-month insurance policy. Cash falls 6,000 and a ==prepaid expense (current asset) rises 6,000==. Net effect on assets is zero. After one month, Rs 1,000 is expense and Rs 5,000 is still an asset.",
              "2. Delivers an IT project for Rs 20,000: Rs 5,000 cash now and Rs 15,000 within 30 days. Assets rise by 5,000 cash plus 15,000 receivables. ==Equity rises by the 20,000 sale==.",
              "3. Buys Rs 3,000 of supplies on credit, payable in 45 days. ==Inventory (asset) rises 3,000 and accounts payable (liability) rises 3,000==.",
              "4. Pays Rs 2,000 cash for a Google ad campaign. Cash falls 2,000 and ==equity falls 2,000== (expense).",
              "5. Employees earned Rs 8,000 of salary but payday is the 5th of next month. Assets don't change. ==Liabilities rise 8,000, equity falls 8,000==.",
              "6. A small client who owes Rs 1,000 goes bankrupt. Receivables (assets) fall 1,000 and equity falls 1,000: a ==bad debt expense==.",
              "7. The founders take Rs 4,000 as a dividend. Cash falls 4,000 and equity falls 4,000. Liabilities don't change.",
            ],
          },
        ],
        worked: {
          problem: "Check transaction 2: a Rs 20,000 sale with Rs 5,000 paid now and Rs 15,000 due in 30 days. Does the equation balance?",
          steps: [
            "Assets: cash +5,000 and receivables +15,000 = +20,000.",
            "Liabilities: no change, +0.",
            "Equity: the sale adds +20,000.",
            "20,000 = 0 + 20,000, so the equation balances. The whole 20,000 counts as a sale even though only 5,000 was paid.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Alpha pays Rs 6,000 for a six-month insurance policy. After one month, how much is still a prepaid asset, in rupees?",
            answer: 5000,
            why: "6,000 over six months is Rs 1,000 a month. After one month, 5,000 is left as an asset.",
          },
          {
            kind: "mcq",
            q: "Alpha makes a Rs 20,000 sale: Rs 5,000 cash and Rs 15,000 on credit. How much revenue is recorded?",
            options: ["Rs 5,000", "Rs 15,000", "Rs 20,000", "Rs 0"],
            answer: 2,
            why: "The full sale is revenue. The credit part is a receivable, an asset.",
          },
          {
            kind: "mcq",
            q: "Alpha buys Rs 3,000 of supplies on credit. What changes?",
            options: ["Inventory up, accounts payable up", "Cash down, inventory up", "Equity up, cash up", "Nothing changes"],
            answer: 0,
            why: "An asset (inventory) and a liability (payable) both rise by 3,000.",
          },
          {
            kind: "mcq",
            q: "Employees earned Rs 8,000 but won't be paid until next month. The effect is...",
            options: ["Assets fall 8,000", "Liabilities up 8,000 and equity down 8,000", "Equity up 8,000", "No effect"],
            answer: 1,
            why: "The salary is an expense (equity down) and the business owes it (liability up).",
          },
          {
            kind: "mcq",
            q: "A client who owed Rs 1,000 goes bankrupt. Alpha writes it off. This reduces...",
            options: ["Receivables and equity", "Cash and liabilities", "Inventory and equity", "Liabilities only"],
            answer: 0,
            why: "The receivable (asset) disappears and the bad debt expense lowers equity.",
          },
          {
            kind: "mcq",
            q: "The founders take Rs 4,000 as a dividend. What happens?",
            options: ["Cash and equity fall by 4,000", "Liabilities rise by 4,000", "Revenue falls by 4,000", "Receivables fall by 4,000"],
            answer: 0,
            why: "Cash leaves the business and equity shrinks by the same amount.",
          },
        ],
        ready: true,
      },
    ],
  },
  {
    id: "6",
    title: "Recording transactions and financial statements",
    blurb: "Accounts, debit and credit, inventory and depreciation, and how the three financial statements connect.",
    topics: [
      {
        id: "types-of-accounts",
        title: "What an account is: the five types",
        lecture: "L6.1 / L6.2",
        summary: "An account is a bucket that tracks every transaction for one item. There are five types: assets, liabilities, equity, revenue and expenses.",
        oneLiner: {
          love: "You keep separate jars for rent, savings and date nights. Every rupee goes into exactly one jar, and you can see each jar's story.",
          cafe: "The cafe has one tin for cash, one folder for sales slips and one for rent. Each is an account.",
        },
        takeaway: "Every transaction lands in a named account, and every account is one of five types.",
        points: [
          "This week's aim: see how financial statements are built, and how each transaction affects them. Financial data is one of the most widely used kinds of business data, so without knowing how it is made, analysis can be superficial or misleading.",
          "An **account** is a record that tracks and summarises ==all transactions for one specific item==. Cash inflows and outflows go in the cash account, sales in the sales account, rent payments in the rent expense account.",
          "Think of a big warehouse with many buckets. Every bucket is an account, and every transaction goes into its bucket.",
          "If ==revenue is higher than expenses==, the business makes a profit. If it is lower, it makes a loss.",
          "The three statements (income statement, balance sheet, cash flow statement) are built from these accounts, and they are interconnected.",
        ],
        lists: [
          {
            title: "Worked through Rohan Juice Stall (owner's capital Rs 50,000)",
            items: [
              "Assets (owned or controlled): equipment such as a juicer and mixer (Rs 15,000), inventory of fruit (Rs 10,000), receivables from juice sold on credit (Rs 3,000), furniture and fixtures, and cash (Rs 20,000).",
              "Liabilities (owed to outsiders): accounts payable to suppliers, loans, salaries payable to the helper, and taxes payable (for example Rs 1,000 of GST collected but not yet paid).",
              "Equity (the owner's interest): the owner's capital (the Rs 50,000 invested), ==retained earnings== (accumulated profit, for example Rs 8,000) and drawings. ==Drawings reduce equity and are not an expense==: Rohan taking Rs 3,000 for personal use comes out of his capital.",
              "Revenue (income earned): sales revenue (Rs 12,000 from selling juice, the core business), service income (catering juice for parties) and other income (interest on a fixed deposit).",
              "Expenses (money going out to earn revenue): rent, salaries (Rs 4,000 for the helper), advertising and utilities such as electricity and water. Remember the matching concept: an expense is made to earn income.",
            ],
          },
        ],
        table: {
          title: "The five types of accounts",
          head: ["Type", "What it holds", "Example"],
          rows: [
            ["Assets", "What the business owns or controls", "Cash, inventory, equipment, receivables"],
            ["Liabilities", "What it owes to outsiders", "Accounts payable, loans, salaries payable"],
            ["Equity", "The owner's claim", "Capital, retained earnings, drawings"],
            ["Revenue", "Income earned", "Sales, service income, interest income"],
            ["Expenses", "Costs of earning revenue", "Rent, salaries, advertising, utilities"],
          ],
        },
        worked: {
          problem: "Rohan Juice Stall (a) owes its fruit vendor, (b) earns interest on a fixed deposit, (c) pays the electricity bill, (d) holds a juicer. Name the account type of each.",
          steps: [
            "(a) Accounts payable: a liability.",
            "(b) Interest income: revenue (other income, outside the core business).",
            "(c) Utilities: an expense.",
            "(d) Equipment: an asset.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Rohan takes Rs 3,000 from the business for personal use. This is...",
            options: ["An expense", "Drawings, which reduce equity", "Revenue", "A liability"],
            answer: 1,
            why: "A withdrawal by the owner comes out of equity. It is not an expense.",
          },
          {
            kind: "mcq",
            q: "Interest earned on a fixed deposit is classified as...",
            options: ["Sales revenue", "Other income (revenue account)", "An expense", "An asset"],
            answer: 1,
            why: "It comes from outside the core business, so it is other (interest) income in the revenue accounts.",
          },
          {
            kind: "mcq",
            q: "Salaries owed to the helper but not yet paid are...",
            options: ["Equity", "Revenue", "A liability (salaries payable)", "A fixed asset"],
            answer: 2,
            why: "The business owes this to a third party, so it is a liability.",
          },
          {
            kind: "mcq",
            q: "Retained earnings are part of which account type?",
            options: ["Assets", "Expenses", "Equity", "Revenue"],
            answer: 2,
            why: "Accumulated profit belongs to the owners, so it is part of equity.",
          },
          {
            kind: "mcq",
            q: "If revenues are lower than expenses, the business has...",
            options: ["A profit", "A loss", "More equity", "No accounts"],
            answer: 1,
            why: "Revenue minus expenses is negative, which is a loss.",
          },
        ],
        ready: true,
      },
      {
        id: "double-entry",
        title: "Double entry and the golden rules",
        lecture: "L6.3",
        summary: "Every transaction touches at least two accounts: one is debited and one is credited. Three golden rules tell you which.",
        oneLiner: {
          love: "When you hand over Rs 500 for dinner, your wallet loses 500 and the restaurant gains 500. Two sides, same amount.",
          cafe: "The cafe sells a coffee for Rs 100. Cash goes up and sales go up, by the same Rs 100.",
        },
        takeaway: "Every debit has an equal credit. Ask what comes in, who receives, and what is an expense or income.",
        points: [
          "The double-entry system was invented by the Italian mathematician Luca Pacioli, called the ==father of accounting==.",
          "It says every transaction has a ==dual aspect==: at least two accounts are affected, one with a ==debit== effect and one with a ==credit== effect.",
          "The steps that turn transactions into statements: 1) record each transaction as a ==journal entry== (debit and credit), 2) post it into ==ledger accounts==, 3) compile balances into a ==trial balance== to check accuracy, 4) prepare the profit and loss account, balance sheet and cash flow statement.",
        ],
        lists: [
          {
            title: "The three golden rules",
            items: [
              "Rule 1: ==debit what comes in, credit what goes out==.",
              "Rule 2: ==debit the receiver, credit the giver==.",
              "Rule 3: ==debit all expenses and losses, credit all incomes and gains==.",
            ],
          },
          {
            title: "Rohan Juice Stall's seven transactions",
            items: [
              "Rohan invests Rs 50,000 as capital: debit cash 50,000, credit capital 50,000.",
              "Takes a loan of Rs 10,000 from SBI: debit cash 10,000, credit SBI loan 10,000.",
              "Buys equipment for Rs 15,000 cash: debit equipment 15,000, credit cash 15,000.",
              "Buys fruit worth Rs 10,000 on credit from supplier A: debit raw materials 10,000, credit supplier A 10,000.",
              "Earns Rs 14,500 of sales in cash: debit cash 14,500, credit sales 14,500.",
              "Pays Rs 10,000 rent in cash: debit rent expense 10,000, credit cash 10,000.",
              "Withdraws Rs 3,000 for personal use: debit equity (drawings) 3,000, credit cash 3,000. A withdrawal is not an expense.",
            ],
          },
        ],
        worked: {
          problem: "Rohan buys Rs 4,000 of fruit on credit from a vendor. Write the journal entry.",
          steps: [
            "What comes in? Fruit (raw materials or inventory), so debit raw materials 4,000 (Rule 1).",
            "Nothing was paid in cash, so cash is not credited.",
            "The vendor is the giver, since Rohan now owes them. Credit the vendor (accounts payable) 4,000 (Rule 2).",
            "Total debits 4,000 = total credits 4,000.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Rohan invests Rs 50,000 cash as capital. The journal entry is...",
            options: ["Debit capital, credit cash", "Debit cash, credit capital", "Debit sales, credit cash", "Debit cash, credit loan"],
            answer: 1,
            why: "Cash comes in, so debit cash. The owner is the giver, so credit capital.",
          },
          {
            kind: "mcq",
            q: "The business pays Rs 10,000 rent in cash. What is debited?",
            options: ["Cash", "Rent expense", "Capital", "Sales"],
            answer: 1,
            why: "Rule 3: debit all expenses. Cash is credited because it goes out.",
          },
          {
            kind: "mcq",
            q: "Rohan buys fruit on credit from supplier A. Which account is credited?",
            options: ["Cash", "Supplier A (accounts payable)", "Sales", "Equipment"],
            answer: 1,
            why: "No cash goes out. Supplier A is the giver, so it is credited.",
          },
          {
            kind: "mcq",
            q: "What is the correct order of the four steps?",
            options: [
              "Trial balance, journal, ledger, statements",
              "Journal entries, ledger accounts, trial balance, financial statements",
              "Statements, journal, ledger, trial balance",
              "Ledger, statements, journal, trial balance",
            ],
            answer: 1,
            why: "Record in a journal, post to ledgers, check with a trial balance, then prepare the statements.",
          },
          {
            kind: "mcq",
            q: "Who invented the double-entry system?",
            options: ["Warren Buffett", "Luca Pacioli", "Adam Smith", "Siddharth Arora"],
            answer: 1,
            why: "Luca Pacioli, an Italian mathematician, is called the father of accounting.",
          },
        ],
        ready: true,
      },
      {
        id: "balance-sheet-accounts",
        title: "Why debits equal credits, and classifying balance sheet accounts",
        lecture: "L6.4",
        summary: "Total debits always equal total credits, and a trial balance checks it. Balance sheet accounts split into current and fixed assets, current and long-term liabilities, and equity.",
        oneLiner: {
          love: "Splitting a bill, what you hand over always equals what the restaurant receives. If it doesn't, someone counted wrong.",
          cafe: "At closing the owner counts the till and checks the slips. If the totals disagree, an entry is missing.",
        },
        takeaway: "Debits equal credits by design. The owner and the business are separate, so the owner's equity is the business's debt to the owner.",
        points: [
          "Every transaction has equal debit and credit entries, so total debits always equal total credits.",
          "A ==trial balance== checks this. If totals match, the entries are ==arithmetically accurate== and nothing was left unrecorded. A difference was once parked in a suspense account. With computers, a mismatch is rare.",
          "Examples: investing Rs 5,000 cash is debit cash, credit capital. Buying Rs 800 of goods for cash is debit purchases, credit cash. Buying Rs 500 of equipment on credit credits the supplier, not cash.",
          "==Equity is shown with liabilities== because the owner and the business are two distinct entities. The business effectively owes the owner. Mr Rohan and Rohan Juice are not the same.",
          "Retained earnings are accumulated net profit, which is either paid out as dividends or kept as reserves for future investments or surprises. If the stall earns Rs 8,000 and keeps it, that Rs 8,000 is retained earnings.",
        ],
        lists: [
          {
            title: "Assets",
            items: [
              "Current assets: liquid and meant to run daily operations. Cash and cash equivalents (marketable securities), receivables, inventory (raw materials, work in progress, finished goods) and prepaid expenses.",
              "Prepaid example: six months of rent paid in advance. Only the first month is an expense, and the other five months stay as a current asset.",
              "Fixed assets: stay for more than a year and help the business make money. Tangible ones are plant, property, furniture and land. Intangible ones are brand, goodwill, trademarks and patents.",
              "Rohan's juicer, blender, tables and chairs are fixed assets. A valued brand can be worth more than the tangible assets.",
            ],
          },
          {
            title: "Liabilities",
            items: [
              "Current liabilities: due within about a year. Short-term loans, payables to suppliers, outstanding expenses (salary, rent, electricity bills).",
              "Long-term liabilities: fund long-term assets and are repaid over years, like a home loan. Long-term loans usually run two to three years or more.",
            ],
          },
        ],
        worked: {
          problem: "Why does the trial balance tally, and what does it tell you? Use: owner invests Rs 5,000, firm buys Rs 800 of goods for cash.",
          steps: [
            "Entry 1: debit cash 5,000, credit capital 5,000.",
            "Entry 2: debit purchases 800, credit cash 800.",
            "Debits 5,800 and credits 5,800. Every entry has equal sides, so the totals must match.",
            "If they didn't, something was recorded wrongly or missed.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "What does a trial balance check?",
            options: ["That the business made a profit", "That total debits equal total credits", "That cash equals sales", "That assets are fixed"],
            answer: 1,
            why: "If debits equal credits, the entries are arithmetically accurate.",
          },
          {
            kind: "mcq",
            q: "Why is owner's equity placed with liabilities on the balance sheet?",
            options: ["It is a loan from a bank", "The owner and the business are separate entities", "It is paid in a year", "It is always zero"],
            answer: 1,
            why: "Because the business is distinct from the owner, the money the owner put in is owed back to the owner.",
          },
          {
            kind: "mcq",
            q: "Six months of rent is paid in advance. After the first month, the other five months are...",
            options: ["An expense", "A current asset (prepaid)", "A liability", "A long-term loan"],
            answer: 1,
            why: "The unused months are a prepaid expense, which is a current asset.",
          },
          {
            kind: "mcq",
            q: "Which is an intangible fixed asset?",
            options: ["Land", "A trademark or patent", "A juicer", "Inventory"],
            answer: 1,
            why: "Trademarks and patents have no physical form but last for years.",
          },
          {
            kind: "mcq",
            q: "Retained earnings are...",
            options: ["Profits kept in the business", "A bank loan", "Money owed to suppliers", "Cash in the till"],
            answer: 0,
            why: "Retained earnings are accumulated net profit that stays in the business.",
          },
        ],
        ready: true,
      },
      {
        id: "inventory-valuation",
        title: "Inventory valuation: FIFO, LIFO and weighted average",
        lecture: "L6.5",
        summary: "Cost of goods sold = opening inventory + purchases - closing inventory. How you value the closing inventory changes the numbers.",
        oneLiner: {
          love: "Two shelves of the same snack bought at different prices. Which one you say you ate first changes how much you think you spent.",
          cafe: "A cafe buys milk at Rs 50 on Monday and Rs 60 on Friday. Which carton counts as sold first changes its profit.",
        },
        takeaway: "Pick one valuation method that fits the business and stick with it. The method changes the closing stock and the profit.",
        points: [
          "**Inventory** is the stock of goods held to sell, or to turn into goods to sell. It moves from ==raw materials, to work in progress, to finished goods==. In a car maker: steel and rubber, a half-built skeleton, a finished car.",
          "Valuing inventory gives it a money value at the end of a period, so statements aren't distorted. If every firm valued it differently, or kept changing the method, the statements wouldn't be consistent.",
          "==Cost of goods sold (COGS) = opening inventory + purchases - closing inventory==. Opening plus purchases is the cost of goods available for sale. Transport costs on purchases are added.",
          "Bottles example: opening 10, bought 100, closing 20. Bottles sold = 10 + 100 - 20 = 90.",
          "The key task is ==valuing the closing inventory==. Three methods: FIFO, LIFO and weighted average. A firm should use one consistently, in line with accounting standards. An analyst should check which method is used and what it implies.",
        ],
        lists: [
          {
            title: "The three methods (opening 100 units at Rs 5, bought 200 units at Rs 7, sold 150 units)",
            items: [
              "FIFO (first in, first out): the oldest goods are assumed sold first. Sold: 100 x 5 + 50 x 7 = Rs 850. Closing 150 units at Rs 7 = ==Rs 1,050==. Suits perishables like fruit and vegetables.",
              "LIFO (last in, first out): the newest goods are assumed sold first. Sold: 150 x 7 = Rs 1,050. Closing = 50 x 7 + 100 x 5 = ==Rs 850==. Suits fashion, where the latest trending stock sells first.",
              "Weighted average: average cost = (500 + 1,400) / 300 = about Rs 6.33 a unit. Closing = 150 x 6.33 = ==about Rs 950==, between the other two.",
            ],
          },
        ],
        table: {
          title: "Same facts, three closing values",
          head: ["Method", "Assumes", "Closing inventory"],
          rows: [
            ["FIFO", "Oldest sold first", "Rs 1,050"],
            ["LIFO", "Newest sold first", "Rs 850"],
            ["Weighted average", "Everything at the average cost", "Rs 950"],
          ],
        },
        worked: {
          problem: "A shop has 100 units at Rs 5 (opening) and buys 200 units at Rs 7. It sells 150. Find COGS and closing inventory under FIFO.",
          steps: [
            "Units available: 100 + 200 = 300. Closing units: 300 - 150 = 150.",
            "FIFO sells the oldest first: 100 units at Rs 5 plus 50 units at Rs 7, so COGS = 500 + 350 = Rs 850.",
            "The 150 left over are the newest, at Rs 7: closing inventory = Rs 1,050.",
            "Check: opening 500 + purchases 1,400 - closing 1,050 = 850.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Opening stock 10 bottles, bought 100, closing stock 20. How many bottles were sold?",
            answer: 90,
            why: "10 + 100 - 20 = 90.",
          },
          {
            kind: "num",
            q: "Opening 100 units at Rs 5, bought 200 at Rs 7, sold 150. What is closing inventory under FIFO, in rupees? (Type without commas.)",
            answer: 1050,
            why: "FIFO leaves the newest 150 units, valued at Rs 7 each: 150 x 7 = 1050.",
          },
          {
            kind: "num",
            q: "Same facts. What is closing inventory under LIFO, in rupees?",
            answer: 850,
            why: "LIFO leaves 50 units at Rs 7 plus 100 units at Rs 5: 350 + 500 = 850.",
          },
          {
            kind: "mcq",
            q: "Which method suits a fruit and vegetable seller?",
            options: ["FIFO", "LIFO", "Neither can be used", "Depreciation"],
            answer: 0,
            why: "Perishables bought first have to be sold first, which is the FIFO logic.",
          },
          {
            kind: "mcq",
            q: "What is the formula for cost of goods sold?",
            options: [
              "Opening inventory + purchases - closing inventory",
              "Sales - expenses",
              "Closing inventory - purchases",
              "Opening inventory - sales",
            ],
            answer: 0,
            why: "COGS is what was available to sell, minus what is still left.",
          },
        ],
        ready: true,
      },
      {
        id: "depreciation",
        title: "Depreciation: straight line and written down value",
        lecture: "L6.6",
        summary: "Depreciation spreads the cost of a fixed asset over its useful life as an expense, instead of charging it all in year one.",
        oneLiner: {
          love: "A new phone feels pricier in year one and cheaper each year after. You don't count its whole price against only the first month.",
          cafe: "A Rs 1 lakh espresso machine is worn down over years of use. The cafe charges a slice of its cost each year.",
        },
        takeaway: "Depreciation is a non-cash expense that spreads an asset's cost across the years it earns.",
        points: [
          "**Depreciation** is the fall in a fixed asset's value from wear and tear, use or obsolescence. Rather than charging the whole cost in one year, it is charged as an expense over the asset's ==useful life==.",
          "It is an ==indirect expense== in the profit and loss account, and the same amount reduces the asset's value on the balance sheet.",
          "It is a ==non-cash expense==: no money leaves. But the asset is being used up, so a cost should be charged every year. It also sets funds aside indirectly, to replace the asset at the end of its life.",
          "Why not charge it all in year one? The asset gives value over its whole life, so it is not prudent to deduct everything at once.",
        ],
        lists: [
          {
            title: "Straight line method",
            items: [
              "Same depreciation every year: ==(cost - residual or salvage value) / useful life==.",
              "Example: a machine costs Rs 11,000, lasts five years, salvage Rs 1,000. Depreciation = (11,000 - 1,000) / 5 = Rs 2,000 a year. Value falls 11,000, 9,000, 7,000 and so on.",
            ],
          },
          {
            title: "Written down value (WDV or reducing balance) method",
            items: [
              "A fixed percentage of the ==opening book value== each year, not of the original cost.",
              "Example: a machine of Rs 10,000 at 20%. Year 1: 2,000, closing 8,000. Year 2: 20% of 8,000 = 1,600, closing 6,400. Year 3: 20% of 6,400 = 1,280, closing 5,120.",
              "So WDV charges more in the early years and less later.",
            ],
          },
        ],
        worked: {
          problem: "A machine costs Rs 10,000 and is depreciated at 20% on written down value. What is its book value at the end of year 2?",
          steps: [
            "Year 1: 20% of 10,000 = 2,000. Closing value 8,000.",
            "Year 2: 20% of the opening 8,000 = 1,600. Closing value 6,400.",
            "Note the percentage is applied to the book value, not the original 10,000.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "A machine costs Rs 11,000, has a salvage value of Rs 1,000 and lasts 5 years. What is the straight-line depreciation per year, in rupees?",
            answer: 2000,
            why: "(11000 - 1000) / 5 = 2000.",
          },
          {
            kind: "num",
            q: "A Rs 10,000 machine depreciates at 20% on written down value. What is the year 2 depreciation, in rupees?",
            answer: 1600,
            why: "Year 1 leaves 8,000. 20% of 8,000 is 1,600.",
          },
          {
            kind: "num",
            q: "Same machine. What is its book value at the end of year 3, in rupees? (Type without commas.)",
            answer: 5120,
            why: "6,400 less 20% of 6,400 (1,280) is 5,120.",
          },
          {
            kind: "mcq",
            q: "Depreciation is a...",
            options: ["Cash expense", "Non-cash expense", "Liability", "Revenue"],
            answer: 1,
            why: "No money is paid, but the asset's cost is charged over time.",
          },
          {
            kind: "mcq",
            q: "Under the WDV method, depreciation is calculated on the...",
            options: ["Original cost every year", "Opening book value of that year", "Salvage value only", "Sales of the year"],
            answer: 1,
            why: "WDV applies a fixed percentage to the book value at the start of each year.",
          },
        ],
        ready: true,
      },
      {
        id: "financial-statements",
        title: "The three financial statements",
        lecture: "L6.7",
        summary: "Companies produce three reports: the income statement, the balance sheet and the cash flow statement. Each answers a different question.",
        oneLiner: {
          love: "A relationship check-in has three questions. How did this month go, where do we stand today, and is there money in the account?",
          cafe: "The cafe owner asks: did we make a profit this year, what do we own and owe today, and how much cash actually moved?",
        },
        takeaway: "Income statement: did we profit? Balance sheet: what do we own and owe? Cash flow: where did the cash go?",
        points: [
          "**Financial statements** are formal records that consolidate and summarise a business's activities and position for a period. Internal users include employees, management and the board. External users include shareholders, investors, lenders and government agencies.",
          "They are built from journal entries, then ledger accounts, then the trial balance.",
          "==Income statement== (trading and profit and loss account): the business's ==performance== over a period, usually 12 months. Listed companies report quarterly or half-yearly too. It answers: did the company make a profit? Profit = total revenue minus total expenses.",
          "==Balance sheet==: the financial ==position== on a specific date, usually the last day of the financial year, such as 31 March 2026. It answers: what does the company own, who owns it and by how much? Assets always equal liabilities plus equity.",
          "==Cash flow statement==: the ==liquidity== position. It tracks the movement of cash and uses data from the other two statements. It became mandatory in India only in 1997.",
          "A sale on credit doesn't mean the company is healthy. To see its true health you need to understand where cash came from and went.",
        ],
        table: {
          title: "Three statements side by side",
          head: ["Statement", "Shows", "Period", "Key question"],
          rows: [
            ["Income statement", "Performance (profit or loss)", "A period, usually 12 months", "Did the company make a profit?"],
            ["Balance sheet", "Position (assets, liabilities, equity)", "One date", "What does it own and owe?"],
            ["Cash flow statement", "Movement of cash", "A period", "Where did the cash come from and go?"],
          ],
        },
        worked: {
          problem: "A company is asked three questions: (a) What was our profit last year? (b) What do we own on 31 March? (c) Why is our bank balance falling although sales are up? Which statement answers each?",
          steps: [
            "(a) Income statement: revenue minus expenses over the year.",
            "(b) Balance sheet: a snapshot of assets, liabilities and equity on that date.",
            "(c) Cash flow statement: it shows the cash actually received and paid, which can differ from sales made on credit.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Which statement shows the financial position on one specific date?",
            options: ["Income statement", "Balance sheet", "Cash flow statement", "Trial balance"],
            answer: 1,
            why: "The balance sheet is a snapshot on a date, for example 31 March.",
          },
          {
            kind: "mcq",
            q: "Which statement shows performance over a period?",
            options: ["Balance sheet", "Income statement", "Ledger", "Suspense account"],
            answer: 1,
            why: "The income statement (profit and loss account) covers a period such as a year.",
          },
          {
            kind: "mcq",
            q: "Which statement tracks the liquidity position?",
            options: ["Cash flow statement", "Income statement", "Trial balance", "Journal"],
            answer: 0,
            why: "The cash flow statement tracks the movement of cash.",
          },
          {
            kind: "mcq",
            q: "In India the cash flow statement became mandatory in...",
            options: ["1947", "1991", "1997", "2010"],
            answer: 2,
            why: "The lecture says it became mandatory in India in 1997.",
          },
          {
            kind: "mcq",
            q: "Who is an EXTERNAL user of financial statements?",
            options: ["The board of directors", "Employees", "Lenders and investors", "The management"],
            answer: 2,
            why: "Lenders, investors, shareholders and government agencies are outside the company.",
          },
        ],
        ready: true,
      },
      {
        id: "statement-structure",
        title: "Inside the three statements",
        lecture: "L6.8",
        summary: "The trading account gives gross profit, the profit and loss account gives net profit. The balance sheet shows sources and uses of funds. The cash flow statement splits into operating, investing and financing.",
        oneLiner: {
          love: "Your salary minus rent and groceries is one number. What is left after fun spending and subscriptions is another.",
          cafe: "The cafe's gross profit is what is left after beans, milk and baristas. Net profit is what remains after marketing, office costs and the rest.",
        },
        takeaway: "Gross profit from direct items, net profit after indirect ones. Cash is sorted into operating, investing and financing.",
        points: [
          "The income statement has two parts: the ==trading account== (calculates ==gross profit==) and the ==profit and loss account== (calculates ==net profit==).",
          "Gross profit or loss = direct income minus direct expenses. It is carried into the profit and loss account.",
          "Net profit or loss goes to the balance sheet under equity, added to the owner's capital in ==reserves and surplus==, because profit belongs to the owners.",
          "The balance sheet's liability and capital side shows the ==sources of funds==. Its asset side shows the ==application of funds==, meaning where the money was deployed.",
          "Current assets show the liquidity position. Examples: stock sold within 12 months, debtors collected in 60 to 90 days, bills receivable, marketable securities, bank cash.",
        ],
        lists: [
          {
            title: "Trading account",
            items: [
              "Credit side (direct income): sales from the main business, and closing stock.",
              "Debit side (direct expenses): opening stock, purchases, and direct expenses such as factory workers' wages, factory rent and freight on purchases.",
            ],
          },
          {
            title: "Profit and loss account",
            items: [
              "Credit side (indirect income): income outside the main business, such as rent from surplus buildings, royalty and interest income.",
              "Debit side (indirect expenses): not directly needed for production, such as office salaries, selling expenses, stationery, telephone bills and insurance premium.",
            ],
          },
          {
            title: "Cash flow statement: three activities",
            items: [
              "Operating: core business. Cash from customers, payments to suppliers, wages, rent and utility bills.",
              "Investing: buying and selling long-term assets. Selling obsolete plant, buying machinery to expand, investing in other companies for mergers and acquisitions.",
              "Financing: raising and repaying money. Raising capital, borrowing, repaying loans and paying dividends. Dividends are neither operating nor investing.",
              "Operating + investing + financing gives the net change in cash.",
            ],
          },
        ],
        worked: {
          problem: "A car maker pays factory workers, pays office salaries, earns rent on a spare building, sells an old machine for cash and pays a dividend. Place each.",
          steps: [
            "Factory workers' wages: a direct expense (trading account), and an operating cash outflow.",
            "Office salaries: an indirect expense (profit and loss account).",
            "Rent on a spare building: indirect income (profit and loss account).",
            "Selling an old machine: investing cash inflow.",
            "Paying a dividend: financing cash outflow.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "The trading account calculates...",
            options: ["Net profit", "Gross profit", "Cash flow", "Equity"],
            answer: 1,
            why: "The trading account gives gross profit or loss. The profit and loss account then gives net profit.",
          },
          {
            kind: "mcq",
            q: "Which is an indirect expense?",
            options: ["Factory workers' wages", "Opening stock", "Office salaries", "Freight on purchases"],
            answer: 2,
            why: "Office salaries don't directly make the product, so they are indirect expenses.",
          },
          {
            kind: "mcq",
            q: "Selling obsolete plant and machinery is a cash flow from...",
            options: ["Operating activities", "Investing activities", "Financing activities", "None of these"],
            answer: 1,
            why: "Buying and selling long-term assets is an investing activity.",
          },
          {
            kind: "mcq",
            q: "Paying dividends to shareholders is classified as...",
            options: ["Operating activity", "Investing activity", "Financing activity", "An expense"],
            answer: 2,
            why: "Raising and paying money to owners and lenders is financing.",
          },
          {
            kind: "mcq",
            q: "Where does net profit go on the balance sheet?",
            options: ["Assets", "Equity (reserves and surplus)", "Current liabilities", "Prepaid expenses"],
            answer: 1,
            why: "Profit belongs to the owners, so it is added to equity.",
          },
        ],
        ready: true,
      },
      {
        id: "transaction-impact",
        title: "How a transaction hits all three statements",
        lecture: "L6.9",
        summary: "Because of double entry, one transaction can change the income statement, the balance sheet and the cash flow statement, and the accounting equation stays balanced.",
        oneLiner: {
          love: "A splurge on a trip shows up as a lower balance, a smaller savings pile and a memory. One event, several places.",
          cafe: "Selling a cake changes sales, the stock on the shelf and the cash in the till all at once.",
        },
        takeaway: "Ask three questions for every transaction: which accounts, which way, and does it touch profit, position or cash?",
        points: [
          "Every transaction has a ==dual effect==, so the three statements are heavily interconnected.",
          "For each transaction: find the accounts affected, classify them as assets, liabilities or equity, decide whether each increased or decreased, and check that Assets = Liabilities + Equity still holds.",
        ],
        lists: [
          {
            title: "Three starter cases",
            items: [
              "Ramesh invests Rs 2 lakh: assets (cash) up 2 lakh, equity up 2 lakh. Balanced.",
              "Business buys equipment worth Rs 1.2 lakh in cash: cash down 1.2 lakh, equipment up 1.2 lakh. Left side nets to zero. No liability or equity change.",
              "Maya, a tax consultant, earns Rs 60,000 and spends 15,000 on rent, 5,000 on supplies and 30,000 on salaries. Expenses are Rs 50,000, so profit is Rs 10,000. Assets (cash) up 10,000, equity up 10,000.",
            ],
          },
          {
            title: "Fixed asset (plant and machinery)",
            items: [
              "Income statement: depreciation is an indirect expense.",
              "Balance sheet: shown as an asset, reduced by accumulated depreciation.",
              "Cash flow: if it is sold, the proceeds are in investing activities.",
            ],
          },
          {
            title: "Inventory (a current asset)",
            items: [
              "Income statement: opening stock is debited as an expense and closing stock is credited, in the trading account.",
              "Balance sheet: a current asset.",
              "Cash flow: a fall in inventory (say from 100 to 60) means a sale of 40, treated as a cash inflow.",
            ],
          },
          {
            title: "Long-term loan",
            items: [
              "Income statement: the interest is a financial expense.",
              "Balance sheet: a long-term liability.",
              "Cash flow: borrowing is a financing inflow, and repaying principal or interest is a financing outflow.",
            ],
          },
          {
            title: "Creditors and equity",
            items: [
              "Creditors: purchases are a direct expense in the income statement, a current liability on the balance sheet. A fall in creditors means suppliers were paid, an operating cash outflow.",
              "Equity: a liability-side item on the balance sheet. Raising it is a financing inflow, and a buyback or dividend is a financing outflow. Dividends are appropriated from profit.",
            ],
          },
          {
            title: "Two full examples",
            items: [
              "Pay Rs 5,000 for last month's utility bill: debit the liability (outstanding expense), credit cash. Assets fall 5,000 and liabilities fall 5,000. ==No income statement impact== (the expense was recorded last month). Operating cash flow falls 5,000.",
              "Sell inventory for Rs 10,000 cash that cost Rs 4,000: debit cash, credit sales 10,000. Profit = 10,000 - 4,000 = ==Rs 6,000==. Cash up 10,000 and inventory down 4,000, so net assets up 6,000, and equity up 6,000. Operating cash inflow of 10,000.",
            ],
          },
        ],
        worked: {
          problem: "A firm sells inventory worth Rs 4,000 (at cost) for Rs 10,000 cash. Trace it through the statements.",
          steps: [
            "Journal entry: debit cash 10,000, credit sales 10,000.",
            "Income statement: sales 10,000 minus cost 4,000 is a profit of 6,000.",
            "Balance sheet: cash +10,000, inventory -4,000, so assets +6,000. Equity +6,000 from the profit. Balanced.",
            "Cash flow statement: operating inflow of 10,000.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Maya earns Rs 60,000 and has expenses of 15,000 rent, 5,000 supplies and 30,000 salaries. What is her profit, in rupees?",
            answer: 10000,
            why: "Expenses total 50,000, and 60,000 minus 50,000 is 10,000.",
          },
          {
            kind: "num",
            q: "Inventory that cost Rs 4,000 is sold for Rs 10,000 cash. What is the profit, in rupees?",
            answer: 6000,
            why: "10,000 minus 4,000 is 6,000, which is added to equity.",
          },
          {
            kind: "mcq",
            q: "Paying last month's Rs 5,000 utility bill affects the income statement by...",
            options: ["Reducing profit by 5,000", "Nothing, the expense was recorded last month", "Increasing sales", "Increasing equity"],
            answer: 1,
            why: "The expense was already recorded when the utility was used. Paying only reduces cash and the liability.",
          },
          {
            kind: "mcq",
            q: "Borrowing money from a bank appears in the cash flow statement under...",
            options: ["Operating activities", "Investing activities", "Financing activities", "Depreciation"],
            answer: 2,
            why: "Raising and repaying money is a financing activity.",
          },
          {
            kind: "mcq",
            q: "Buying equipment for Rs 1.2 lakh cash changes the accounting equation by...",
            options: ["Assets up, liabilities up", "Cash down, equipment up, so total assets are unchanged", "Equity up", "Equity down"],
            answer: 1,
            why: "One asset falls and another rises by the same amount.",
          },
        ],
        ready: true,
      },
    ],
  },
  {
    id: "7",
    title: "Financial statement analysis",
    blurb: "Ratios that turn the three statements into answers: liquidity, solvency, efficiency, profitability and market value.",
    topics: [
      {
        id: "analysis-overview",
        title: "Why analyse financial statements",
        lecture: "L7.1",
        summary: "Analysis connects different parts of the statements to find insight. Ratios, comparisons and decisions are the three payoffs.",
        oneLiner: {
          love: "You don't judge a date by one fact. You put several together: how they treat people, how they handle money, how they talk about plans.",
          cafe: "A cafe's sales number alone says little. Set it beside its costs, its stock and last year's number, and the story appears.",
        },
        takeaway: "Look at numbers in proportion, compare them over time and against peers, then decide.",
        points: [
          "Quick recap: financial statements are formal records, prepared in a set format under regulations at the end of the accounting period. That is 12 months for all companies, and quarterly for listed ones.",
          "Each stakeholder reads them differently. An ==investor== cares about returns. A ==creditor== (a supplier) cares about short-term liquidity: can the company pay soon? A ==banker== looks at long-term solvency.",
          "The ==accrual system== records income when it is earned and expenses when they are incurred, not when cash moves. Credit sales in March count as March revenue even if the money comes in April or May. March rent counts in March even if it is paid later.",
          "Gross profit = direct income minus direct expenses. Add indirect income and subtract indirect expenses (office salaries, insurance, bank charges, depreciation) to get net profit. Net profit minus tax gives ==net profit after tax (PAT)==.",
          "The balance sheet's two sides: liabilities and capital show where the money came from, and assets show where it went. Equity is also a long-term liability, because the owner and the business are distinct. Don't forget Assets = Liabilities + Equity.",
          "The cash flow statement tracks real movement of cash under operating, investing and financing activities. Cash is king.",
        ],
        lists: [
          {
            title: "Three reasons to analyse",
            items: [
              "Draw inferences from proportions. Sales of Rs 100 against assets of Rs 1,000, or profit as a percentage of sales (a 10% margin against 8% or 12% last year). This is ==ratio analysis==.",
              "Compare: with the company's own past years and quarters, with other companies and with the industry. If the industry is doing well and this firm isn't, ask why. If the firm does well while the industry struggles, ask what its advantage is.",
              "Decide. A banker who sees poor liquidity may not lend more. An investor may buy more, sell or hold.",
            ],
          },
          {
            title: "Methods of analysis",
            items: [
              "Ratio analysis is the main method of this module.",
              "Others: common size statements and comparative statements.",
            ],
          },
        ],
        worked: {
          problem: "A company's profit rose from Rs 8 to Rs 10 on sales of Rs 100 (it was 100 last year too). A competitor earns 12% on its sales. What do you infer?",
          steps: [
            "Margin this year: 10 / 100 = 10%. Last year 8%.",
            "Against itself: the margin improved by two points.",
            "Against the peer: it still trails the 12% competitor.",
            "Decision question: what does the competitor do on costs or pricing that this firm doesn't?",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "A supplier selling to a firm on credit mostly cares about the firm's...",
            options: ["Short-term liquidity", "Long-term solvency", "Dividend yield", "Brand value"],
            answer: 0,
            why: "A creditor wants to know the firm can pay in the short term. A banker looks at long-term solvency.",
          },
          {
            kind: "mcq",
            q: "Under the accrual system, a credit sale made in March is recorded in...",
            options: ["March", "April when the cash arrives", "May", "The next financial year"],
            answer: 0,
            why: "Revenue is recorded when earned, whatever the date of payment.",
          },
          {
            kind: "mcq",
            q: "Net profit minus taxes is called...",
            options: ["Gross profit", "Profit after tax (PAT)", "EBIT", "Retained earnings"],
            answer: 1,
            why: "Net profit less tax gives net profit after tax.",
          },
          {
            kind: "mcq",
            q: "The industry is doing well but your target company isn't. What should an analyst do?",
            options: ["Ignore it", "Ask why it is lagging its industry", "Assume the industry is wrong", "Buy more shares at once"],
            answer: 1,
            why: "Comparison against peers and the industry should trigger the question of why.",
          },
          {
            kind: "mcq",
            q: "Which is NOT a method of financial statement analysis named in the lecture?",
            options: ["Ratio analysis", "Common size statements", "Comparative statements", "Horoscope analysis"],
            answer: 3,
            why: "The lecture names ratio analysis, common size statements and comparative statements.",
          },
        ],
        ready: true,
      },
      {
        id: "ratio-basics",
        title: "What a ratio is and why it works",
        lecture: "L7.2",
        summary: "A ratio compares two numbers. It moves you past absolute figures to a per-unit picture you can compare.",
        oneLiner: {
          love: "Saying you spent Rs 4,000 on dates means little. Saying you spend 10% of your income on them tells a story.",
          cafe: "A cafe made Rs 100 crore? Impressive or not depends on whether it needed Rs 500 crore to do it.",
        },
        takeaway: "Compare two numbers as a ratio, then compare that ratio across time and across peers.",
        points: [
          "A **ratio** is a comparison of two items, two situations or two numbers. We use them in daily life without noticing.",
          "Car: filling 10 litres and driving 150 km says little. 15 km per litre against another car's 12 km per litre allows a comparison.",
          "Oranges: 5 kg for Rs 400 becomes Rs 80 a kg, and last year's Rs 180 a kg shows the price fell. ==What matters is the per-unit figure, not the absolute price.==",
          "Cricket: a batsman who ==averages 50 runs per dismissal== shows consistency. A ==strike rate== (runs per 100 balls) shows efficiency. 100 runs off 50 balls is not the same as 100 runs off 200 balls.",
          "A company earning Rs 100 crore sounds impressive, but 100 crore on Rs 500 crore invested tells you much more.",
          "A **financial ratio** is a numerical relationship between two financial numbers, taken from the income statement, balance sheet and cash flow statement. It lets you judge both performance and position.",
          "Ratios ==summarise complex, scattered numbers== so stakeholders can decide quickly. They also trigger questions about why the company behaves the way it does.",
          "They matter to internal users (management, employees, the board) and even more to outsiders such as investors, shareholders and lenders, who have no other way to analyse the company.",
          "Compare a ratio two ways: with competing companies, and with the same company across 2026, 2025 and 2024.",
        ],
        lists: [
          {
            title: "Two forms",
            items: [
              "Percentage: net margin = net profit / sales x 100. Net profit of Rs 10 on sales of Rs 100 gives 10%.",
              "Multiple: price to earnings = market price per share / earnings per share. A price of Rs 50 on earnings of Rs 10 per share gives a multiple of 5.",
            ],
          },
          {
            title: "The families of ratios coming up",
            items: [
              "Liquidity, solvency, profitability, efficiency (turnover) and market valuation ratios.",
            ],
          },
        ],
        worked: {
          problem: "Company A has net profit Rs 10 on sales of Rs 100. Express it as a percentage. If its share price is Rs 50 and earnings per share Rs 10, what is the multiple?",
          steps: [
            "Net margin: 10 / 100 x 100 = 10%.",
            "Price to earnings: 50 / 10 = 5 times.",
            "One is a percentage and the other is a multiple. Both compare two financial numbers.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Net profit is Rs 10 on sales of Rs 100. What is the net margin, in percent?",
            answer: 10,
            why: "10 / 100 x 100 = 10%.",
          },
          {
            kind: "num",
            q: "Share price Rs 50 and earnings per share Rs 10. What is the price to earnings multiple?",
            answer: 5,
            why: "50 / 10 = 5.",
          },
          {
            kind: "mcq",
            q: "Why is 'a batsman averages 50 runs per dismissal' more useful than 'he scored 100 today'?",
            options: ["It's a ratio, so it shows consistency", "It is bigger", "It is a multiple", "It has no unit"],
            answer: 0,
            why: "A ratio moves beyond one absolute number and lets you compare.",
          },
          {
            kind: "mcq",
            q: "Who benefits MORE from ratio analysis, according to the lecture?",
            options: ["Only the CEO", "Outside stakeholders, who have no other way to analyse the company", "Only employees", "Nobody"],
            answer: 1,
            why: "The lecture says it is useful to all, probably more so to outsiders.",
          },
          {
            kind: "mcq",
            q: "To use a ratio well you should compare it...",
            options: ["Only with itself yesterday", "With peers and with the same company's past years", "With nothing", "With the CEO's age"],
            answer: 1,
            why: "Compare against competitors and across the company's own history.",
          },
        ],
        ready: true,
      },
      {
        id: "liquidity-ratios",
        title: "Liquidity ratios: current and quick",
        lecture: "L7.3",
        summary: "Liquidity ratios ask whether current assets can cover current liabilities as they fall due.",
        oneLiner: {
          love: "Can you cover this month's bills from what's in your wallet and bank without selling your bike? That is liquidity.",
          cafe: "Can the cafe pay next week's milk bill from cash and receivables, without waiting to sell its stock of beans?",
        },
        takeaway: "Current ratio asks 'can I pay soon?'. Quick ratio asks it again without counting slow-to-sell stock.",
        points: [
          "==Liquidity ratios== measure whether the firm has enough liquid, short-term resources (current assets) to meet its short-term obligations (current liabilities) when due.",
          "==Current ratio = current assets / current liabilities==.",
          "The usual rule of thumb is ==1.33 to 1==: Rs 133 of current assets for every Rs 100 of current liabilities. It used to be 2 to 1, which gives a bigger cushion. Short-term lenders, creditors and suppliers use this.",
          "Why not 3 to 1 or 4 to 1? A lot of current assets stuck in stock or debtors doesn't mean the assets are being used well. That's why 1.33, 1.5 or 2 is considered good.",
          "Inventory isn't readily convertible to cash, because it takes time to sell. That's why a stricter ratio exists.",
          "==Quick ratio = (current assets - inventory) / current liabilities==. It is a more stringent test. The benchmark is about 1 to 1 (the lecture also mentions that a ratio under about 1.1 means liquidity is tight).",
          "Decision makers use it to check the firm can meet its short-term obligations without waiting for inventory to sell. Always look at both ratios together.",
        ],
        table: {
          title: "Current ratio vs quick ratio",
          head: ["", "Current ratio", "Quick ratio"],
          rows: [
            ["Formula", "Current assets / current liabilities", "(Current assets - inventory) / current liabilities"],
            ["Rule of thumb", "1.33 to 1 (earlier 2 to 1)", "About 1 to 1"],
            ["Strictness", "Includes inventory", "Excludes slow-to-sell inventory"],
          ],
        },
        worked: {
          problem: "A firm has current assets of Rs 400 lakh, of which inventory is Rs 150 lakh, and current liabilities of Rs 250 lakh. Compute both ratios.",
          steps: [
            "Current ratio = 400 / 250 = 1.6. That is above the 1.33 rule of thumb.",
            "Quick ratio = (400 - 150) / 250 = 1.0. It just meets the 1 to 1 benchmark.",
            "So liquidity looks fine, but a lot of the cushion is inventory.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Current assets Rs 400 lakh and current liabilities Rs 250 lakh. What is the current ratio?",
            answer: 1.6,
            tolerance: 0.01,
            why: "400 / 250 = 1.6.",
          },
          {
            kind: "num",
            q: "Same firm with inventory of Rs 150 lakh. What is the quick ratio?",
            answer: 1,
            tolerance: 0.01,
            why: "(400 - 150) / 250 = 1.",
          },
          {
            kind: "mcq",
            q: "Why does the quick ratio leave out inventory?",
            options: ["Inventory is a liability", "Inventory takes time to convert to cash", "Inventory is a fixed asset", "Inventory is illegal"],
            answer: 1,
            why: "Stock must be sold first, so it is less liquid than cash, securities or debtors.",
          },
          {
            kind: "mcq",
            q: "The usual rule of thumb for the current ratio is...",
            options: ["1.33 to 1", "10 to 1", "0.5 to 1", "100 to 1"],
            answer: 0,
            why: "The lecture gives 1.33 to 1 (earlier 2 to 1) as the usual rule.",
          },
          {
            kind: "mcq",
            q: "Who mainly uses liquidity ratios?",
            options: ["Short-term lenders, creditors and suppliers", "Only the tax office", "Only shareholders", "Nobody"],
            answer: 0,
            why: "They want to know the firm can pay its short-term obligations.",
          },
        ],
        ready: true,
      },
      {
        id: "solvency-ratios",
        title: "Solvency ratios: debt-equity and interest coverage",
        lecture: "L7.3",
        summary: "Solvency ratios judge long-term strength: how much debt the firm carries and whether profits can pay the interest.",
        oneLiner: {
          love: "A home loan twice the size of your savings feels heavy, especially if your salary barely covers the EMI.",
          cafe: "A cafe that borrowed twice what the owner put in, and earns only just enough to pay interest, is on thin ice.",
        },
        takeaway: "Two checks together: how much debt against equity, and how many times profit covers the interest.",
        points: [
          "==Solvency ratios== look at long-term financial strength and viability: the overall debt position and the debt management policy.",
          "**Debt** means long-term borrowings or long-term liabilities. Equity is owner's or shareholder capital plus reserves (accumulated profits).",
          "==Debt-equity ratio = long-term debt / total equity==. It compares external borrowing with internal funds. If the owner puts in Rs 1 and borrows Rs 2, the ratio is 2 to 1.",
          "A broad rule of thumb is about ==2 to 1== (or 2 to 2.5). It varies by industry. Infrastructure and construction firms need huge capital and may borrow 3 or 4 times their own funds.",
          "A ratio of 4, 5 or 6 to 1 signals the firm has exhausted its borrowing capacity and relies heavily on external debt. That is high risk. Lenders watch this ratio closely.",
          "==Interest coverage ratio (ICR) = (profit after tax + interest + non-cash charges such as depreciation) / interest on long-term debt==. It shows how many times earnings cover the interest.",
          "Analysts usually look for about ==2 to 3 times==. Interest is what you pay the bank, for example 10% a year on Rs 100 borrowed is Rs 10.",
          "Read both together. A debt-equity ratio of 4 or 5 to 1 plus an ICR below 1 is an alarm: the firm has borrowed a lot and can't meet its interest.",
        ],
        lists: [
          {
            title: "Interest coverage worked in the lecture",
            items: [
              "Profit after tax 100, interest 20, depreciation 10 (non-cash): earnings = 100 + 20 + 10 = 130. ICR = 130 / 20 = 6.5.",
              "Slide example: total available profit of Rs 300 and interest due of Rs 100 gives ICR = 3. That is a healthy position.",
            ],
          },
        ],
        table: {
          title: "Reading the two solvency ratios",
          head: ["Ratio", "Formula", "Rule of thumb", "Warning sign"],
          rows: [
            ["Debt-equity", "Long-term debt / total equity", "About 2 to 1", "4 to 1, 5 to 1 or more"],
            ["Interest coverage", "(PAT + interest + depreciation) / interest", "2 to 3 times or more", "Below 1"],
          ],
        },
        worked: {
          problem: "A firm has long-term debt of Rs 8 crore and equity of Rs 4 crore. PAT is Rs 3 crore, interest Rs 1 crore, depreciation Rs 1 crore. Judge its solvency.",
          steps: [
            "Debt-equity = 8 / 4 = 2 to 1. That is within the broad rule of thumb.",
            "ICR = (3 + 1 + 1) / 1 = 5 times. That is comfortably above 2 to 3.",
            "Both ratios agree: solvency looks good.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "An owner invests Rs 1 and borrows Rs 2 long-term. What is the debt-equity ratio (debt per rupee of equity)?",
            answer: 2,
            why: "2 / 1 = 2, which is 2 to 1.",
          },
          {
            kind: "num",
            q: "Profit after tax 100, interest 20, depreciation 10. What is the interest coverage ratio?",
            answer: 6.5,
            tolerance: 0.01,
            why: "(100 + 20 + 10) / 20 = 130 / 20 = 6.5.",
          },
          {
            kind: "mcq",
            q: "Why is depreciation added back in the interest coverage ratio?",
            options: ["It is a non-cash charge", "It is a tax", "It is revenue", "It is a liability"],
            answer: 0,
            why: "Depreciation isn't paid in cash, so it doesn't reduce the money available to pay interest.",
          },
          {
            kind: "mcq",
            q: "A debt-equity ratio of 5 to 1 together with an interest coverage below 1 suggests...",
            options: ["A very safe firm", "A high-risk firm", "A tax haven", "A perfect firm"],
            answer: 1,
            why: "Heavy borrowing and earnings that can't cover interest is a high-risk situation.",
          },
          {
            kind: "mcq",
            q: "Which firms can be fine with debt-equity above 2 to 1?",
            options: ["Infrastructure and construction firms", "Tiny cafes only", "Firms with no assets", "None"],
            answer: 0,
            why: "Capital-heavy industries often borrow 3 or 4 times their own funds.",
          },
        ],
        ready: true,
      },
      {
        id: "efficiency-ratios",
        title: "Efficiency (turnover) ratios",
        lecture: "L7.4",
        summary: "Turnover ratios show how quickly a firm collects debtors, sells its stock and puts its assets to work.",
        oneLiner: {
          love: "A friend who always repays you in two days is easier to lend to than one who takes two months.",
          cafe: "A cafe that sells out its cakes daily is using its fridge better than one whose cakes sit for a week.",
        },
        takeaway: "Higher turnover means faster conversion: debtors into cash, stock into sales, assets into revenue.",
        points: [
          "Efficiency or ==turnover ratios== measure how quickly the company converts debtors into cash and sells its inventories. They are expressed as multiples, not percentages.",
          "==Debtors turnover = credit sales / average debtors==. It shows how quickly credit sales are collected. ==Higher is better==. Divide 365 by it to get the collection period in days.",
          "Example: credit sales 100 and average debtors 10 give 10 times, so 365 / 10 = 36.5 days. With debtors of 20 the ratio is 5, so 365 / 5 = 73 days, which is double the time to collect.",
          "Managers track whether the collection period is rising or falling, and compare it with peers.",
          "==Inventory turnover = total sales / average inventory==. It shows how many times the company has sold and replaced its stock. Sales of Rs 4,00,000 on average inventory of Rs 80,000 gives 5 times. If inventory is Rs 40,000 it is 10 times. Higher is better.",
          "A low ratio hints at excess stock, weak demand or obsolescence. Overstocking blocks funds.",
          "==Total assets turnover = total sales / total assets==. Sales of Rs 20 lakh on assets of Rs 10 lakh give 2 times. At 5 times, Rs 10 lakh of assets would produce Rs 50 lakh of sales.",
          "Higher means more revenue per rupee of assets. A low ratio may mean over-investment. It is fine for a startup that is scaling up, but for a mature firm it is a worry.",
        ],
        table: {
          title: "The three turnover ratios",
          head: ["Ratio", "Formula", "Lecture example", "Better when"],
          rows: [
            ["Debtors turnover", "Credit sales / average debtors", "100 / 10 = 10 times (36.5 days)", "Higher"],
            ["Inventory turnover", "Total sales / average inventory", "4 lakh / 80,000 = 5 times", "Higher"],
            ["Total assets turnover", "Total sales / total assets", "20 lakh / 10 lakh = 2 times", "Higher"],
          ],
        },
        worked: {
          problem: "A firm has credit sales of Rs 100 and average debtors of Rs 20. How long does it take to collect, and how does that compare with debtors of Rs 10?",
          steps: [
            "Turnover = 100 / 20 = 5 times. Collection period = 365 / 5 = 73 days.",
            "With debtors of Rs 10: 100 / 10 = 10 times and 365 / 10 = 36.5 days.",
            "Same sales, but collection takes twice as long when debtors are higher.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Credit sales are 100 and average debtors are 10. What is the debtors turnover ratio?",
            answer: 10,
            why: "100 / 10 = 10 times.",
          },
          {
            kind: "num",
            q: "Debtors turnover is 5 times. What is the collection period in days?",
            answer: 73,
            tolerance: 0.5,
            why: "365 / 5 = 73 days.",
          },
          {
            kind: "num",
            q: "Sales are Rs 4,00,000 and average inventory is Rs 80,000. What is the inventory turnover (times)?",
            answer: 5,
            why: "400000 / 80000 = 5 times.",
          },
          {
            kind: "num",
            q: "Sales of Rs 20 lakh and total assets of Rs 10 lakh give a total asset turnover of...",
            answer: 2,
            why: "20 / 10 = 2 times.",
          },
          {
            kind: "mcq",
            q: "A low inventory turnover most likely suggests...",
            options: ["Excess stock or weak demand", "Strong sales", "Low taxes", "High profit"],
            answer: 0,
            why: "Stock sits for too long, which may mean overstocking or lower demand.",
          },
        ],
        ready: true,
      },
      {
        id: "profitability-ratios",
        title: "Profitability ratios: margin, ROA, ROE and ROCE",
        lecture: "L7.4",
        summary: "Profitability ratios measure the return a firm earns on its sales, assets, equity and total capital.",
        oneLiner: {
          love: "Earning Rs 10 for every Rs 100 you put in feels different from earning Rs 2. The percentage is what you compare.",
          cafe: "A cafe that keeps Rs 15 from every Rs 100 sold is doing better than one that keeps Rs 10.",
        },
        takeaway: "Profit on sales (margin), on assets (ROA), on owners' money (ROE) and on all capital (ROCE).",
        points: [
          "==Profitability (return) ratios== measure the firm's ability to earn a return on sales, assets, equity or capital. They are expressed as ==percentages==.",
          "==Net profit margin = net profit after tax / total sales x 100==. It also reflects how well costs are managed. Rs 1,50,000 profit on Rs 10 lakh sales is 15%. Rs 2 lakh on Rs 20 lakh is 10%. The first firm has better margins. High margins suggest cost control or better pricing than competitors.",
          "==Return on assets (ROA) = profit after tax / total assets== (from the balance sheet). Rs 2 lakh on assets of Rs 20 lakh is 10%. Analysts use it to see how asset-intensive a business is: a trading firm is low, an infrastructure firm like L&T is high. A rising ROA means the firm is earning more without needing as much capital.",
          "==Return on equity (ROE) = profit after tax / shareholders' equity==. Rs 1 lakh on equity of Rs 5 lakh is 20%. A high ROE means management uses shareholders' money well. Compare with alternatives: a 7% fixed deposit against a 20% ROE shows the risk is rewarded.",
          "==Return on capital employed (ROCE) = EBIT / (equity + long-term debt)==. It uses ==EBIT== (earnings before interest and tax) because the return belongs to both equity holders and lenders, and the lenders' return is the interest. EBIT of Rs 2 lakh on capital employed of Rs 10 lakh is 20%.",
          "ROCE shows how well the management uses all its funds. Compare it with the cost of capital: borrowing at 10% with ROCE of 18% is earning more than it pays. Borrowing at 12% with ROCE of 10% is a loss of 2%.",
        ],
        table: {
          title: "Four profitability ratios",
          head: ["Ratio", "Formula", "Lecture example"],
          rows: [
            ["Net profit margin", "PAT / sales x 100", "1.5 lakh / 10 lakh = 15%"],
            ["Return on assets", "PAT / total assets", "2 lakh / 20 lakh = 10%"],
            ["Return on equity", "PAT / shareholders' equity", "1 lakh / 5 lakh = 20%"],
            ["Return on capital employed", "EBIT / (equity + long-term debt)", "2 lakh / 10 lakh = 20%"],
          ],
        },
        worked: {
          problem: "Company X: sales Rs 10 lakh, PAT Rs 1.5 lakh. Company Y: sales Rs 20 lakh, PAT Rs 2 lakh. Which has the better margin? What if a bank loan costs 10% and Y's ROCE is 18%?",
          steps: [
            "X: 1.5 / 10 = 15%. Y: 2 / 20 = 10%. X has the better margin even though Y is bigger.",
            "ROCE of 18% against a borrowing cost of 10% means Y earns 8 points more than its funds cost.",
            "A ROCE below the borrowing cost would mean the firm loses money on its borrowing.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Sales Rs 10 lakh and net profit Rs 1,50,000. What is the net profit margin, in percent?",
            answer: 15,
            why: "150000 / 1000000 x 100 = 15%.",
          },
          {
            kind: "num",
            q: "Net profit Rs 1 lakh and shareholders' equity Rs 5 lakh. What is the ROE, in percent?",
            answer: 20,
            why: "1 / 5 = 20%.",
          },
          {
            kind: "num",
            q: "EBIT is Rs 2 lakh and capital employed (equity plus long-term debt) is Rs 10 lakh. What is ROCE, in percent?",
            answer: 20,
            why: "2 / 10 = 20%.",
          },
          {
            kind: "mcq",
            q: "Why does ROCE use EBIT instead of profit after tax?",
            options: [
              "Because the return belongs to both equity holders and lenders, and interest is the lenders' return",
              "Because EBIT is always bigger",
              "Because tax is illegal",
              "Because shares have no value",
            ],
            answer: 0,
            why: "Capital employed includes debt, whose return is interest, so earnings are taken before interest.",
          },
          {
            kind: "mcq",
            q: "A firm borrows at 12% and earns a ROCE of 10%. This means...",
            options: ["It earns less than its funding costs", "It earns more than its funding costs", "It has no debt", "Its margin is 12%"],
            answer: 0,
            why: "ROCE below the cost of borrowing is a negative return of 2 points.",
          },
        ],
        ready: true,
      },
      {
        id: "market-valuation-ratios",
        title: "Market valuation ratios: EPS, P/E and dividend yield",
        lecture: "L7.5",
        summary: "These ratios relate the share price to what the company earns and pays, to judge whether a stock is over, under or fairly priced.",
        oneLiner: {
          love: "Paying Rs 500 for a ticket you value at Rs 200 feels off. Price against value is the whole question.",
          cafe: "If a cafe earns Rs 5 a share and the share costs Rs 50, you are paying Rs 10 for each rupee it earns.",
        },
        takeaway: "EPS is earnings per share, P/E is what the market pays for each rupee earned, and yield is the dividend return on the price.",
        points: [
          "==Market valuation ratios== relate the market price per share to book figures, so investors can judge whether a share is overvalued, undervalued or fairly priced.",
          "==Earnings per share (EPS) = profit after tax / number of outstanding equity shares==. Profit after tax of Rs 200 over 100 shares gives an EPS of Rs 2. It is meaningful only when compared with peers and with the company's earlier EPS.",
          "==Price to earnings (P/E) = market price per share / EPS==. It shows how much investors will pay for every rupee the company earns. A high P/E means investors hold the company in high regard and expect high growth. It can also mean the stock is overvalued.",
          "Example: price Rs 50 and EPS Rs 5 gives P/E of 10. A peer with price Rs 60 and EPS Rs 10 has a P/E of 6, lower than the first. This is the most important ratio for deciding to buy, hold or sell.",
          "==Dividend yield = annual dividend per share / market price per share==. A dividend of Rs 2 on a Rs 40 share is a 5% yield. Investors who want steady cash flow use it, comparing it with bonds or a savings account.",
        ],
        table: {
          title: "Market valuation ratios",
          head: ["Ratio", "Formula", "Lecture example"],
          rows: [
            ["EPS", "PAT / outstanding equity shares", "200 / 100 = Rs 2"],
            ["P/E", "Market price / EPS", "50 / 5 = 10"],
            ["Dividend yield", "Annual dividend per share / market price", "2 / 40 = 5%"],
          ],
        },
        worked: {
          problem: "Two companies: A has price Rs 50 and EPS Rs 5. B has price Rs 60 and EPS Rs 10. Which has the higher P/E and what could it mean?",
          steps: [
            "A: 50 / 5 = 10. B: 60 / 10 = 6.",
            "A has the higher P/E. Investors pay Rs 10 for each rupee A earns, against Rs 6 for B.",
            "That can mean investors expect A to grow faster, or that A is overvalued. It depends on how the investor looks at it.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Profit after tax of Rs 200 and 100 outstanding equity shares. What is the EPS, in rupees?",
            answer: 2,
            why: "200 / 100 = 2.",
          },
          {
            kind: "num",
            q: "Share price Rs 50 and EPS Rs 5. What is the P/E ratio?",
            answer: 10,
            why: "50 / 5 = 10.",
          },
          {
            kind: "num",
            q: "Annual dividend of Rs 2 per share on a Rs 40 share. What is the dividend yield, in percent?",
            answer: 5,
            why: "2 / 40 = 5%.",
          },
          {
            kind: "mcq",
            q: "A high P/E ratio can mean...",
            options: ["Investors expect high growth, or the stock may be overvalued", "The company has no profit", "The company pays no tax", "The share is free"],
            answer: 0,
            why: "Investors are paying a lot for each rupee earned, which reflects growth hopes or overvaluation.",
          },
          {
            kind: "mcq",
            q: "Who would watch dividend yield closely?",
            options: ["Investors wanting a steady cash income", "Tax inspectors only", "Suppliers", "Nobody"],
            answer: 0,
            why: "It shows the cash return on the share price and can be compared with bonds or savings.",
          },
        ],
        ready: true,
      },
    ],
  },
  {
    id: "8",
    title: "Case study: Ashok Leyland",
    blurb: "Read an annual report, simplify the statements, compute the ratios and tell the story, step by step.",
    topics: [
      {
        id: "annual-report",
        title: "How to read an annual report",
        lecture: "L8.1",
        summary: "An annual report can run to 200 or 300 pages, but you don't have to read every page. Know which parts matter and start with the consolidated statements.",
        oneLiner: {
          love: "You don't read every message a person ever sent. You read the few that tell you what they care about.",
          cafe: "A thick supplier catalogue? You flip to the pages that cover the beans and milk you actually buy.",
        },
        takeaway: "Read the three statements (consolidated), the MD&A and the director's report. Scan the rest for anything odd.",
        points: [
          "The case is ==Ashok Leyland Limited==, a large commercial vehicle maker in India. The method works for any company.",
          "Every company files an annual report. Public (listed) companies follow ==SEBI== rules. ==Private companies also file annual reports==, and anyone can get them from the website of the Registrar of Companies for a nominal fee.",
          "Start with the ==consolidated== financial statements: the results of the company combined with all its subsidiaries. Look at the standalone statements only afterwards, if you like.",
          "Focus on the three records inside the consolidated statements: the profit and loss account, the balance sheet and the cash flow statement.",
          "Reports show the current year and the previous year. Listed companies also report every quarter, with a half-year report that covers the first two quarters.",
          "Scan the notes to accounts for anything out of the ordinary. For example, a lot of ==contingent liabilities==, such as court cases worth hundreds of crores filed against the company, is a point of concern.",
        ],
        lists: [
          {
            title: "What an annual report contains, and how much to read",
            items: [
              "Must read: the financial statements (income statement, balance sheet, cash flow statement with its operating, investing and financing parts).",
              "Must read: ==MD&A (Management Discussion and Analysis)==. A summary of the results, challenges and future strategy, with many forward-looking statements. A direct input to your analysis.",
              "Must read: the ==director's (chairperson's) report==. A letter to shareholders on what happened, why it happened and the outlook, sometimes including industry challenges. Usually one to a couple of pages.",
              "Scan: the notes to accounts and the auditor's report. Watch whether the auditor is ==qualifying the accounts== and whether the qualifications are material or negative. You needn't go into detail.",
              "Optional: the corporate governance report (audit and governance committees). Good to look at, not a must.",
            ],
          },
        ],
        worked: {
          problem: "You open a 300-page annual report of a listed firm. In what order do you work?",
          steps: [
            "Go to the consolidated statements: profit and loss, balance sheet and cash flow.",
            "Read the MD&A and the director's report, and make notes of the challenges and strategy.",
            "Scan the notes to accounts and the auditor's report for anything unusual, such as large contingent liabilities or a qualified audit.",
            "Only then, if you want, look at the standalone statements and the governance report.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Which statements should you look at first?",
            options: ["Standalone statements", "Consolidated statements", "Only the notes", "The governance report"],
            answer: 1,
            why: "Consolidated statements combine all subsidiaries and give the big picture.",
          },
          {
            kind: "mcq",
            q: "MD&A stands for...",
            options: ["Management Discussion and Analysis", "Market Data and Accounts", "Monthly Debt Audit", "Main Dividend Account"],
            answer: 0,
            why: "It is the management's summary of results, challenges and strategy.",
          },
          {
            kind: "mcq",
            q: "A large number of court cases against the company, worth hundreds of crores, appear in the notes. This is a...",
            options: ["Contingent liability, a point of concern", "Fixed asset", "Dividend", "Prepaid expense"],
            answer: 0,
            why: "Contingent liabilities are not yet incurred, but they are a worry and are shown in the notes to accounts.",
          },
          {
            kind: "mcq",
            q: "In the auditor's report you should watch out for...",
            options: ["Qualifications that are material or negative", "The font size", "The page count", "The cover colour"],
            answer: 0,
            why: "An auditor qualifying the accounts signals a problem.",
          },
          {
            kind: "mcq",
            q: "Who can get a private company's annual report?",
            options: ["Anyone, from the Registrar of Companies for a nominal fee", "Nobody", "Only shareholders", "Only SEBI"],
            answer: 0,
            why: "Private companies file annual reports too, and they are accessible from the Registrar of Companies.",
          },
        ],
        ready: true,
      },
      {
        id: "simplify-statements",
        title: "Simplifying the income statement and balance sheet",
        lecture: "L8.1",
        summary: "Boil each statement down to six or seven rows so you can compute ratios quickly. EBITDA is the key figure in the income statement.",
        oneLiner: {
          love: "You don't list every expense of a trip. You note the big buckets: travel, stay, food, fun.",
          cafe: "The cafe owner doesn't review every receipt. She tracks sales, costs, rent, interest and tax on a single page.",
        },
        takeaway: "Sales minus operating costs is EBITDA. Take off depreciation, interest and tax to reach profit after tax.",
        points: [
          "Simplify because you need only the most important items, and ratios compare one number with another, whether from the same statement or from different ones.",
          "Use ==revenue from operations==, not total income. Leave out other (non-operating) income, which can be a significant 10 to 15% of revenue. It's worth highlighting if it is large.",
          "==EBITDA== = earnings before interest, tax, depreciation and amortisation. It is revenue from operations minus operating expenses (cost of materials, purchases, change in inventory, employee costs and other operating expenses). The lecture calls it the gross profit of the organisation.",
          "From EBITDA, deduct ==depreciation== and ==interest (finance cost)== to get ==profit before tax (PBT)==. Deduct net tax (tax charge less any deferred credit) to get ==profit after tax (PAT)==.",
          "The balance sheet needs only a few big chunks: equity or net worth, total debt (long-term borrowings, including lease and contract liabilities), other liabilities, fixed assets, inventory, debtors and cash with other assets.",
          "Fixed assets here = property, plant and equipment (tangible) plus ==capital work in progress (CWIP)==, which is machinery not yet fully installed. Once done, it becomes part of property, plant and equipment.",
          "The balance sheet also shows intangible assets, such as goodwill, which are valued and matter when companies are bought and sold.",
        ],
        lists: [
          {
            title: "Ashok Leyland, year ended 31 March 2025 (Rs crore, as read in the lecture)",
            items: [
              "Revenue from operations: 38,753.",
              "Total expenses: 33,822. EBITDA: about 4,931.",
              "Depreciation: 719. Finance cost (interest): 217. Net tax: about 1,045.",
              "Net profit used for the ratios: 3,303. These are rounded figures as read out, so the simplified lines may not add up exactly to the reported net profit.",
              "Net worth (equity): 11,518. Total debt (long-term borrowings): 1,435. Total liabilities and assets: 25,525.",
              "Property, plant and equipment: 4,406, plus CWIP 276. Inventory: 2,957. Trade receivables (debtors): 2,887, with an average of 3,228.",
            ],
          },
        ],
        worked: {
          problem: "A firm has revenue from operations of Rs 1,000, operating expenses of Rs 800, depreciation Rs 50, interest Rs 30 and net tax Rs 30. It also earned Rs 40 of other income. Build the simplified income statement.",
          steps: [
            "Leave out the other income of Rs 40, since it is not from operations.",
            "EBITDA = 1,000 - 800 = 200.",
            "PBT = 200 - 50 (depreciation) - 30 (interest) = 120.",
            "PAT = 120 - 30 (net tax) = 90.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Revenue from operations Rs 1,000 and operating expenses Rs 800. What is EBITDA, in rupees?",
            answer: 200,
            why: "1,000 minus 800 is 200.",
          },
          {
            kind: "num",
            q: "EBITDA 200, depreciation 50, interest 30, net tax 30. What is profit after tax, in rupees?",
            answer: 90,
            why: "200 - 50 - 30 = 120 before tax, and 120 - 30 = 90.",
          },
          {
            kind: "mcq",
            q: "Why do we leave out 'other income' when computing EBITDA?",
            options: ["It doesn't come from operations", "It is illegal", "It is a liability", "It is always small"],
            answer: 0,
            why: "EBITDA starts from revenue from operations, because other income is not from the core business.",
          },
          {
            kind: "mcq",
            q: "Capital work in progress (CWIP) is...",
            options: ["Machinery not yet fully installed", "Unpaid salaries", "A dividend", "Cash"],
            answer: 0,
            why: "It will become property, plant and equipment once installation is complete.",
          },
          {
            kind: "mcq",
            q: "EBITDA stands for...",
            options: [
              "Earnings before interest, tax, depreciation and amortisation",
              "Earnings before income, taxes, debt and assets",
              "Equity before interest and total debt allowance",
              "Expenses before income tax, dividends and assets",
            ],
            answer: 0,
            why: "It is profit before deducting interest, tax, depreciation and amortisation.",
          },
        ],
        ready: true,
      },
      {
        id: "ashok-leyland-case",
        title: "Ratios and conclusions: Ashok Leyland",
        lecture: "L8.1",
        summary: "Compute the ratios, compare with the industry and with past years, then link every number back to what management said and tell the story.",
        oneLiner: {
          love: "You check a friend's habits against others, then against who they were last year, and then ask what changed and why.",
          cafe: "A cafe's margin looks good. Is it good against the cafe next door, and against last year? And what did the owner do differently?",
        },
        takeaway: "Numbers without the business story are just numbers. Compute, compare, then explain.",
        points: [
          "The lecture's five steps: 1) simplify the financial statements, 2) read the MD&A and director's report, 3) compute the ratios for the year, 4a) compare with the industry, 4b) compare with the company's own history, then 5) consolidate your thoughts.",
          "In step 2, make notes of challenges (for example, a war that delayed raw materials, an oil price rise or high inflation that cut demand). Then relate each number to what the company says. The analyst's job is to link what you see and hear with what you read and compute.",
          "At the end of step 3, form a first-principles view of the company before comparing.",
          "Financial analysis isn't hard if the numbers are computed accurately, the annual report is read with care and the scattered numbers are linked in a meaningful way.",
        ],
        table: {
          title: "Ashok Leyland FY2025: ratios, with the lecture's comparisons",
          head: ["Ratio", "Computation", "FY2025", "Comparison"],
          rows: [
            ["Net profit margin", "3,303 / 38,753", "8.52%", "FY2024: 6.82%. Industry: 6.5%"],
            ["Return on assets", "3,303 / 25,525", "12.94%", "FY2024: about 11%"],
            ["Return on equity", "3,303 / 11,518", "28.68%", "FY2024: broadly the same (28 to 30%). Industry: 18%"],
            ["Debtors turnover", "38,753 / 3,228", "About 12 times", "FY2024: 10 times"],
            ["Asset turnover", "38,753 / 25,525", "About 1.5 times", "Steady"],
            ["Inventory turnover", "Material cost / average inventory", "About 9 times", "Steady. Above the industry"],
            ["P/E", "Price 180 / EPS 11.25", "16", "FY2024: 14. Industry average is higher"],
            ["Dividend yield", "6.25 / 180", "About 3.5%", "3.5 to 4% in recent years"],
            ["Debt-equity", "1,435 / 11,518", "0.12", "Industry: about 0.5. FY2024: about 0.26"],
            ["Interest coverage", "EBITDA 4,931 / interest 217", "About 22.7 (23) times", "FY2024: about 18.5 times"],
            ["Current ratio", "Current assets / current liabilities", "About 1.65", "FY2024: 1.1"],
            ["Quick ratio", "(Current assets - inventory) / current liabilities", "Above 1 (1.42)", "FY2024: 0.85"],
          ],
        },
        lists: [
          {
            title: "What the ratios say",
            items: [
              "Profitability: margin of about 9%, ROA of about 13% and ROE of about 29 to 30% all look very healthy.",
              "Solvency: the debt-equity ratio of 0.12 is very low, so the company is lowly geared. It is expanding (CWIP) without needing external funds. Interest is covered about 23 times.",
              "Liquidity: a current ratio of about 1.65 and a quick ratio above 1 are comfortable.",
              "Against the industry (peers such as Tata Motors and Force Motors): higher margin (so better pricing or cost control), far lower debt-equity, higher ROE, faster inventory turnover. Its P/E is below the competitors' average, so the stock looks cheaper, but that is investment advice territory.",
              "Against its own past: margin, ROA, debtors turnover, P/E, interest coverage, current ratio and quick ratio all improved. ROE stayed consistent at about 28 to 29%, which means stable, not negative.",
            ],
          },
          {
            title: "The story behind the numbers",
            items: [
              "Profitability rose because of softer commodity prices, especially steel, and better negotiation with suppliers, plus internal value engineering of products.",
              "A favourable revenue mix and pricing: higher-priced products sold more, premiumisation, cost leadership and perhaps more exports. The net margin rose from 6.82% to 8.52%, about 25% higher.",
              "Solvency improved through aggressive debt repayment. Lower debt cut finance costs, which lifted profit and interest coverage.",
              "Efficiency improved: debtors turnover went from 10 to 12 (faster collection) and inventory came down by Rs 233 crore, which lowered working capital needs.",
              "Strong cash flows let the company repay debt and reduce interest, improving financial stability.",
            ],
          },
        ],
        worked: {
          problem: "Using the lecture's numbers, compute Ashok Leyland's net profit margin and return on equity, and say whether the company looks healthy.",
          steps: [
            "Net profit margin = 3,303 / 38,753 = 8.52%.",
            "Return on equity = 3,303 / 11,518 = 28.68%.",
            "Compare: the margin is above the 6.5% industry average and ROE is above the 18% industry average.",
            "Explain with the MD&A: softer steel prices, better pricing and cost control. Conclusion: strong and improving profitability.",
          ],
        },
        checks: [
          {
            kind: "num",
            q: "Net profit Rs 3,303 crore and revenue Rs 38,753 crore. What is the net profit margin, in percent? (One decimal place is fine.)",
            answer: 8.52,
            tolerance: 0.1,
            why: "3,303 / 38,753 = 8.52%.",
          },
          {
            kind: "num",
            q: "Net profit Rs 3,303 crore and equity Rs 11,518 crore. What is the ROE, in percent?",
            answer: 28.68,
            tolerance: 0.2,
            why: "3,303 / 11,518 = 28.68%.",
          },
          {
            kind: "num",
            q: "Share price Rs 180 and EPS Rs 11.25. What is the P/E ratio?",
            answer: 16,
            tolerance: 0.1,
            why: "180 / 11.25 = 16.",
          },
          {
            kind: "mcq",
            q: "Debt-equity of 0.12 against an industry figure of about 0.5 means Ashok Leyland...",
            options: ["Has much lower debt than its peers", "Has much higher debt", "Has no equity", "Is bankrupt"],
            answer: 0,
            why: "A ratio of 0.12 means little borrowing relative to equity, so the company plays it safe.",
          },
          {
            kind: "mcq",
            q: "Debtors turnover rising from 10 to 12 means...",
            options: ["Customers pay faster", "Customers pay slower", "Sales have vanished", "Debt rose"],
            answer: 0,
            why: "A higher debtors turnover means shorter collection time.",
          },
          {
            kind: "mcq",
            q: "What is the final takeaway of the case?",
            options: [
              "Ratios mean something only when linked with the business story",
              "Ratios alone are enough",
              "Read only the cover page",
              "Never compare companies",
            ],
            answer: 0,
            why: "The lecture stresses linking numbers with business concepts, the MD&A and the director's report.",
          },
        ],
        ready: true,
      },
    ],
  },
];

export type Card = { id: string; front: string; definition: string; remember: string };

/** Plain, simple definitions shown on the back of each flashcard. */
const definitions: Record<string, string> = {
  "economics-intro":
    "Economics is the science of constrained choices: allocating scarce resources to meet unlimited wants. Economic goods are scarce; free goods (air) have enough for everyone.",
  "needs-wants": "A need is essential to survive. A want makes life nicer. A desire is a want you can't afford. Demand is a want you can and will pay for.",
  scarcity:
    "Scarcity means wants exceed the resources available. Its three causes: demand-induced (demand rises), supply-induced (supply falls) and structural (unequal access).",
  "micro-macro": "Micro studies single people and businesses (bottom-up). Macro studies the whole economy: GDP, inflation and jobs (top-down).",
  utility: "Utility is the satisfaction you get from something. Marginal utility is the extra satisfaction from one more unit, and it shrinks the more you have.",
  rationality: "A rational choice weighs benefit against cost. Opportunity cost is the value of the best option you gave up.",
  specialization:
    "Specialisation (division of labour) means each person focuses on one task. The four sectors are primary (raw materials), secondary (making things, utilities), tertiary (services) and quaternary (R&D, education, public sector).",
  markets: "A market is where buyers and sellers meet. Many sellers is perfect competition, a few is oligopoly, one is monopoly.",
  "demand-supply-laws": "Law of demand: when price rises, quantity demanded falls. Law of supply: when price rises, quantity supplied rises. Both assume other things stay the same.",
  equilibrium:
    "Equilibrium is the price where quantity demanded equals quantity supplied. A price change moves you along a curve; anything else (income, tastes, input costs) shifts the curve.",
  "demand-elasticity": "Demand elasticity = % change in quantity divided by % change in price. Above 1 is elastic, below 1 is inelastic.",
  "supply-elasticity": "Supply elasticity = % change in quantity supplied divided by % change in price. Economies of scale: cost per unit falls as output rises.",
  "business-basics": "A customer pays, a consumer uses. Marketing creates awareness (cash out), sales brings money in. Profit = selling price minus cost price.",
  "b2c-b2b": "B2C: a business sells to individuals. B2B: a business sells to another business, with fewer customers, higher value and a group decision.",
  services: "A service is intangible, not owned, and made and used at the same time. IHIP: intangible, heterogeneous, inseparable, perishable.",
  "org-buying": "Organisational buying is how a company purchases: eight steps, from problem recognition to post-usage review, with suppliers chosen by weighted score.",
  "b2b-situations": "Straight rebuy: reorder routine items. Modified rebuy: reorder with changes. New task: a first-time, expensive purchase.",
  "buying-dmu": "The DMU (buying center) is the group that decides a company purchase: users, initiators, gatekeepers, influencers and the decision maker.",
  "accounting-intro":
    "Financial accounting records, classifies, summarises and reports a company's transactions. GAAP is the common rulebook: recognise revenue when earned, match expenses to revenue, and record assets at cost.",
  assets: "An asset is something a business owns or controls that will earn it money later. Fixed assets last over 12 months. Current assets are cash or turn into cash soon. Goods held for sale are products.",
  liabilities:
    "A liability is what a business owes from a past deal, to be paid later. Current liabilities fall due within about 12 months. Non-current ones, like long-term loans, fund long-term assets.",
  "accounting-equation": "Assets = Liabilities + Owner's equity. Equity is the owners' capital plus accumulated profits, less losses and withdrawals.",
  "accounting-for-analysts": "Assets, liabilities and equity let an analyst judge business health, read data properly and propose decisions. Credit-driven growth is not real growth.",
  "income-statement-basics": "The income statement shows revenue minus expenses. A credit sale that is never paid becomes a bad debt. Assets earn for years, expenses are used up now.",
  "timing-dividends": "A prepaid expense is paid ahead and is an asset. An outstanding expense is used but unpaid and is a liability. A dividend is a share of profit paid to owners, not an expense.",
  "alpha-case": "In Alpha Consulting's first month, every transaction (prepaid insurance, credit sale, credit purchase, accrued salary, bad debt, dividend) keeps Assets = Liabilities + Equity.",
  "types-of-accounts": "An account tracks all transactions for one item. The five types are assets, liabilities, equity, revenue and expenses. Owner drawings reduce equity and are not an expense.",
  "double-entry": "Every transaction has a debit and an equal credit. Debit what comes in, credit what goes out. Debit the receiver, credit the giver. Debit expenses and losses, credit incomes and gains.",
  "balance-sheet-accounts": "Total debits equal total credits, and the trial balance checks it. Equity sits with liabilities because the owner and the business are separate entities.",
  "inventory-valuation": "COGS = opening inventory + purchases - closing inventory. FIFO sells the oldest first, LIFO the newest first, and weighted average uses one average cost. Use one method consistently.",
  depreciation: "Depreciation spreads a fixed asset's cost over its life as a non-cash expense. Straight line charges the same each year. Written down value charges a percentage of the opening book value.",
  "financial-statements": "The income statement shows performance over a period, the balance sheet shows position on a date, and the cash flow statement shows the movement of cash.",
  "statement-structure": "The trading account gives gross profit and the profit and loss account gives net profit. Cash flow is split into operating, investing and financing activities.",
  "transaction-impact": "One transaction can change the income statement, the balance sheet and the cash flow statement together, and Assets = Liabilities + Equity always stays balanced.",
  "analysis-overview": "Analysing statements means connecting numbers to draw insight: use ratios, compare over time and against peers, then decide. Creditors watch liquidity, bankers watch solvency, investors watch returns.",
  "ratio-basics": "A ratio compares two numbers, as a percentage or a multiple. Financial ratios summarise the statements and are most useful when compared with peers and with past years.",
  "liquidity-ratios": "Current ratio = current assets / current liabilities (rule of thumb 1.33 to 1). Quick ratio takes inventory out of current assets first, because stock is slow to turn into cash.",
  "solvency-ratios": "Debt-equity = long-term debt / equity (about 2 to 1). Interest coverage = (PAT + interest + depreciation) / interest (2 to 3 times or more). Together they show long-term strength.",
  "efficiency-ratios": "Turnover ratios show speed. Debtors turnover = credit sales / average debtors (365 divided by it is the collection period). Inventory turnover and asset turnover use sales. Higher is better.",
  "profitability-ratios": "Net margin = PAT / sales. ROA = PAT / total assets. ROE = PAT / equity. ROCE = EBIT / (equity + long-term debt). Compare ROCE with the cost of borrowing.",
  "market-valuation-ratios": "EPS = PAT / outstanding shares. P/E = price / EPS, what investors pay for each rupee earned. Dividend yield = annual dividend per share / market price.",
  "annual-report": "Start with the consolidated statements, then read the MD&A and the director's report. Scan the notes to accounts and the auditor's report for contingent liabilities or a qualified audit.",
  "simplify-statements": "Simplify the income statement to revenue from operations, EBITDA, depreciation, interest, PBT and PAT. Simplify the balance sheet to equity, debt, fixed assets, inventory, debtors and cash.",
  "ashok-leyland-case": "Compute the ratios, compare with the industry and with past years, then explain them from the MD&A and director's report. Numbers mean something only when linked to the business story.",
};

/** One flashcard per finished lesson: term on the front, plain definition on the back. */
export const cards: Card[] = modules.flatMap((m) =>
  m.topics
    .filter((t) => t.ready && t.takeaway && definitions[t.id])
    .map((t) => ({
      id: t.id,
      front: t.title,
      definition: definitions[t.id],
      remember: t.takeaway as string,
    })),
);

export const readyTopics = modules.flatMap((m) => m.topics.filter((t) => t.ready));
