import type { Question } from "@/lib/content";

/**
 * Practice material that sits under a lesson's notes: sorting drills, scenario problems and step-by-step cases.
 * Kept apart from lib/content.ts so the lecture notes stay readable. Keyed by topic id; a lesson with no entry shows nothing extra.
 * Everything here is plain data (no functions) so a server page can pass it straight to the client components.
 */

/** What a mini graph should show: one curve, and what happens to it. */
export type CurveSpec = {
  curve: "demand" | "supply";
  change: "shift-left" | "shift-right" | "move-up" | "move-down";
};

export type Drill =
  | {
      kind: "sort"; // put each item into the bucket it belongs to
      title: string;
      intro?: string;
      buckets: { id: string; label: string; hint?: string }[];
      items: { text: string; bucket: string }[];
    }
  | {
      kind: "pairs"; // match each term to its meaning
      title: string;
      intro?: string;
      pairs: { term: string; meaning: string }[];
    };

export type Scenario = {
  title: string;
  story: string;
  steps: Question[]; // answered in order, one at a time
  curve?: CurveSpec; // drawn once every step is answered
  outcome: string; // what to take away
};

export type CaseStep = { title: string; text: string; curve?: CurveSpec; ask?: Question };
export type CaseStudy = { title: string; intro: string; steps: CaseStep[] };

export type TopicActivities = { drills?: Drill[]; scenarios?: Scenario[]; cases?: CaseStudy[] };

export const activities: Record<string, TopicActivities> = {
  "economics-intro": {
    drills: [
      {
        kind: "sort",
        title: "Four factors of production",
        intro: "Land, labour, capital and enterprise combine to make goods and services. Which factor is each of these?",
        buckets: [
          { id: "land", label: "Land", hint: "Natural resources" },
          { id: "labour", label: "Labour", hint: "People with skill" },
          { id: "capital", label: "Capital", hint: "Goods that make other goods" },
          { id: "enterprise", label: "Enterprise", hint: "Combines the other three" },
        ],
        items: [
          { text: "Oil under the sea", bucket: "land" },
          { text: "A nurse's training and skill", bucket: "labour" },
          { text: "A factory machine", bucket: "capital" },
          { text: "A founder who starts a cafe", bucket: "enterprise" },
          { text: "A forest", bucket: "land" },
          { text: "A software engineer", bucket: "labour" },
          { text: "A delivery truck", bucket: "capital" },
          { text: "An entrepreneur who hires staff and rents a shop", bucket: "enterprise" },
        ],
      },
    ],
  },

  "needs-wants": {
    drills: [
      {
        kind: "sort",
        title: "Need, want or desire?",
        intro: "A want you cannot afford is a desire. Sort these.",
        buckets: [
          { id: "need", label: "Need", hint: "Essential for survival" },
          { id: "want", label: "Want", hint: "Improves quality of life" },
          { id: "desire", label: "Desire", hint: "A want you cannot afford" },
        ],
        items: [
          { text: "Food when you are hungry", bucket: "need" },
          { text: "A cafe latte you can pay for", bucket: "want" },
          { text: "A Rs 900 premium blend you cannot afford", bucket: "desire" },
          { text: "Shelter", bucket: "need" },
          { text: "A luxury car for a student with no money", bucket: "desire" },
          { text: "A holiday you have saved for", bucket: "want" },
          { text: "Clothing", bucket: "need" },
          { text: "Healthcare", bucket: "need" },
        ],
      },
    ],
  },

  scarcity: {
    drills: [
      {
        kind: "sort",
        title: "Three causes of scarcity",
        intro: "Ask what changed: demand, supply, or who can reach the resource?",
        buckets: [
          { id: "demand", label: "Demand-induced", hint: "Supply same, demand up" },
          { id: "supply", label: "Supply-induced", hint: "Demand same, supply down" },
          { id: "structural", label: "Structural", hint: "Unequal access" },
        ],
        items: [
          { text: "A town's population doubles but its water supply does not change", bucket: "demand" },
          { text: "Heavy rain destroys the wheat crop", bucket: "supply" },
          { text: "Villages have no bank branch or passport office nearby", bucket: "structural" },
          { text: "A rival cafe shuts and its regulars come to you", bucket: "demand" },
          { text: "Geopolitical tension disrupts fuel supply chains", bucket: "supply" },
          { text: "Healthcare is far easier to reach in tier-1 cities than in villages", bucket: "structural" },
          { text: "A product suddenly goes viral", bucket: "demand" },
          { text: "A natural calamity (force majeure) damages a port", bucket: "supply" },
        ],
      },
    ],
    scenarios: [
      {
        title: "The busy cafe",
        story: "A cafe has 3 baristas who each work 5 hours at 20 coffees an hour. Today customers want 400 coffees.",
        steps: [
          { kind: "num", q: "How many coffees can the cafe make?", answer: 300, why: "3 x 5 x 20 = 300." },
          { kind: "num", q: "How many coffees' worth of customers go unserved?", answer: 100, why: "400 - 300 = 100. That gap is the scarcity." },
          {
            kind: "mcq",
            q: "The 400 is high only because a rival cafe shut and sent its regulars here. What kind of scarcity is this?",
            options: ["Demand-induced", "Supply-induced", "Structural", "No scarcity"],
            answer: 0,
            why: "The baristas (supply) did not change, but demand rose.",
          },
        ],
        outcome: "Same supply, more demand: the gap is demand-induced scarcity. Only more supply or less demand closes it.",
      },
      {
        title: "The failed harvest",
        story: "Heavy rain destroys half the tomato crop. Families still want to buy as many tomatoes as before.",
        steps: [
          {
            kind: "mcq",
            q: "What kind of scarcity is this?",
            options: ["Demand-induced", "Supply-induced", "Structural", "A free good"],
            answer: 1,
            why: "Demand is unchanged and supply fell.",
          },
          {
            kind: "mcq",
            q: "Which of these is the same kind of scarcity?",
            options: [
              "A town's population doubles",
              "A natural calamity damages the port that brings in fuel",
              "Villages have no bank branch",
              "A new gym attracts a crowd",
            ],
            answer: 1,
            why: "A calamity cuts supply while demand stays put.",
          },
        ],
        outcome: "When something outside the market cuts supply and demand stays the same, you get supply-induced scarcity.",
      },
    ],
  },

  "micro-macro": {
    drills: [
      {
        kind: "sort",
        title: "Micro or macro?",
        intro: "Micro is one decision maker. Macro is the whole economy.",
        buckets: [
          { id: "micro", label: "Micro", hint: "One consumer or business" },
          { id: "macro", label: "Macro", hint: "The economy as a whole" },
        ],
        items: [
          { text: "An IPL franchise picks a squad within its budget cap", bucket: "micro" },
          { text: "A government gives more budget to education and less to infrastructure", bucket: "macro" },
          { text: "A person chooses between more work and more leisure", bucket: "micro" },
          { text: "India's inflation rate", bucket: "macro" },
          { text: "One cafe decides its latte price", bucket: "micro" },
          { text: "The national employment rate", bucket: "macro" },
          { text: "A shopper compares two phone prices", bucket: "micro" },
          { text: "GDP growth", bucket: "macro" },
        ],
      },
    ],
  },

  rationality: {
    scenarios: [
      {
        title: "Movie night",
        story: "You have Rs 1,000. A movie costs Rs 1,000. Your next best use of the money is a dinner worth Rs 1,000 to you.",
        steps: [
          {
            kind: "mcq",
            q: "What is the opportunity cost of the movie?",
            options: ["Rs 1,000 in cash", "The dinner you give up", "Nothing, a movie is a treat", "The ticket tax"],
            answer: 1,
            why: "Opportunity cost is the best alternative you give up: the dinner.",
          },
          {
            kind: "mcq",
            q: "The dinner is now worth Rs 1,500 to you. Does the opportunity cost of the movie change?",
            options: ["Yes, it rises: what you give up is worth more", "No, the movie still costs Rs 1,000", "It falls", "It becomes zero"],
            answer: 0,
            why: "The thing you give up is now worth more, so choosing the movie costs you more.",
          },
        ],
        outcome: "The real price of a choice is the best thing you gave up, so it moves when your alternatives do.",
      },
      {
        title: "Shop near home or the supermarket",
        story: "The shop near your house charges MRP. A supermarket 15 to 20 minutes away is cheaper.",
        steps: [
          {
            kind: "mcq",
            q: "What do you give up by going to the supermarket?",
            options: ["The savings", "Your time", "The MRP", "Nothing"],
            answer: 1,
            why: "The cheaper prices cost you 15 to 20 minutes each way.",
          },
          {
            kind: "mcq",
            q: "Someone whose time is very valuable that day is more likely to...",
            options: ["Go to the supermarket", "Buy at the shop near home", "Skip the shopping", "Pay in advance"],
            answer: 1,
            why: "Their opportunity cost of travel time is higher, so the extra rupees are worth paying. The cost-benefit view varies by person.",
          },
        ],
        outcome: "Cost-benefit is personal: the same trip has a different opportunity cost for different people.",
      },
    ],
  },

  specialization: {
    drills: [
      {
        kind: "sort",
        title: "Which sector?",
        intro: "Primary takes from nature, secondary makes things, tertiary sells services, quaternary does R&D, education and public work.",
        buckets: [
          { id: "primary", label: "Primary", hint: "Raw materials" },
          { id: "secondary", label: "Secondary", hint: "Making things, utilities" },
          { id: "tertiary", label: "Tertiary", hint: "Services" },
          { id: "quaternary", label: "Quaternary", hint: "R&D, education, public sector" },
        ],
        items: [
          { text: "A wheat farm", bucket: "primary" },
          { text: "A car factory", bucket: "secondary" },
          { text: "A bank", bucket: "tertiary" },
          { text: "A university", bucket: "quaternary" },
          { text: "An iron ore mine", bucket: "primary" },
          { text: "An electricity plant", bucket: "secondary" },
          { text: "A software company", bucket: "tertiary" },
          { text: "A scientific research lab", bucket: "quaternary" },
          { text: "A fishing boat", bucket: "primary" },
          { text: "A furniture workshop", bucket: "secondary" },
          { text: "A hotel", bucket: "tertiary" },
          { text: "A government department", bucket: "quaternary" },
        ],
      },
    ],
  },

  markets: {
    drills: [
      {
        kind: "sort",
        title: "Which market form?",
        intro: "Count the sellers, then ask who sets the price.",
        buckets: [
          { id: "competition", label: "Perfect competition", hint: "Many sellers, market sets price" },
          { id: "monopoly", label: "Monopoly", hint: "One seller" },
          { id: "oligopoly", label: "Oligopoly", hint: "A few sellers" },
        ],
        items: [
          { text: "Wheat sold by thousands of farmers", bucket: "competition" },
          { text: "IRCTC for railway tickets", bucket: "monopoly" },
          { text: "Indian telecom (Airtel, Vodafone Idea)", bucket: "oligopoly" },
          { text: "Identical tomatoes sold by hundreds of vegetable sellers", bucket: "competition" },
          { text: "Indian Oil as the sole distributor of a fuel", bucket: "monopoly" },
          { text: "Four companies sell most of the country's tyres", bucket: "oligopoly" },
        ],
      },
      {
        kind: "sort",
        title: "Organised or unorganised?",
        intro: "Organised markets meet at a set time and place.",
        buckets: [
          { id: "organised", label: "Organised", hint: "Set time and place" },
          { id: "unorganised", label: "Unorganised", hint: "Scattered across places and times" },
        ],
        items: [
          { text: "A mandi open every Tuesday morning", bucket: "organised" },
          { text: "Ice cream vendors spread around a town", bucket: "unorganised" },
          { text: "A farmers' market held each Sunday", bucket: "organised" },
          { text: "Hawkers selling wherever they find a crowd", bucket: "unorganised" },
        ],
      },
    ],
  },

  equilibrium: {
    drills: [
      {
        kind: "sort",
        title: "What moves which curve?",
        intro: "Each of these shifts a whole curve. Which one?",
        buckets: [
          { id: "demand", label: "Shifts demand", hint: "Buyers' side" },
          { id: "supply", label: "Shifts supply", hint: "Sellers' side" },
        ],
        items: [
          { text: "Incomes rise and more people buy cars", bucket: "demand" },
          { text: "Mechanisation cuts labour costs", bucket: "supply" },
          { text: "A fitness trend takes off", bucket: "demand" },
          { text: "Input prices rise", bucket: "supply" },
          { text: "A substitute becomes cheaper", bucket: "demand" },
          { text: "Sellers leave the business", bucket: "supply" },
          { text: "A new factory brings 2,000 local buyers", bucket: "demand" },
          { text: "Firms expect higher prices later and store goods now", bucket: "supply" },
          { text: "People expect a fuel price hike and buy now", bucket: "demand" },
          { text: "Better technology lowers the cost of making each unit", bucket: "supply" },
        ],
      },
    ],
    scenarios: [
      {
        title: "A fitness trend",
        story: "A fitness trend sweeps the city. The price of protein shakes has not changed, but people want more of them.",
        steps: [
          {
            kind: "mcq",
            q: "What happens to the curves?",
            options: ["Demand shifts right", "Demand shifts left", "Supply shifts right", "Buyers slide down the demand curve"],
            answer: 0,
            why: "Tastes changed, not the price of shakes, so the whole demand curve moves right.",
          },
          {
            kind: "mcq",
            q: "Supply is unchanged. What happens to the equilibrium?",
            options: ["Price up, quantity up", "Price up, quantity down", "Price down, quantity up", "Price and quantity both fall"],
            answer: 0,
            why: "More demand against the same supply pushes both price and quantity up.",
          },
        ],
        curve: { curve: "demand", change: "shift-right" },
        outcome: "Tastes and preferences shift the whole demand curve. With supply fixed, price and quantity both rise.",
      },
      {
        title: "Costlier flour",
        story: "Flour gets more expensive for a bakery. Customers still want bread as before.",
        steps: [
          {
            kind: "mcq",
            q: "Which curve moves, and which way?",
            options: ["Supply shifts left", "Supply shifts right", "Demand shifts left", "Demand shifts right"],
            answer: 0,
            why: "Costlier inputs squeeze profit, so firms supply less at every price.",
          },
          {
            kind: "mcq",
            q: "What happens to the price of bread and the quantity sold?",
            options: ["Price up, quantity down", "Price down, quantity up", "Both up", "Both down"],
            answer: 0,
            why: "Less supply against the same demand raises the price and lowers the quantity.",
          },
        ],
        curve: { curve: "supply", change: "shift-left" },
        outcome: "Input prices move the supply curve. A shift left means a higher price and a smaller quantity.",
      },
      {
        title: "A phone price cut",
        story: "A phone maker cuts the price of one model and sells more of it.",
        steps: [
          {
            kind: "mcq",
            q: "On the demand graph, this is...",
            options: ["A shift of the demand curve", "A movement along the demand curve", "A shift of the supply curve", "The equilibrium"],
            answer: 1,
            why: "A change in the good's own price moves you along the same demand curve.",
          },
          {
            kind: "mcq",
            q: "Now buyers start to prefer a rival's phone, at the same price. This time the demand curve...",
            options: ["Shifts left", "Shifts right", "Is slid along, downwards", "Does not move"],
            answer: 0,
            why: "A change in tastes, with the price unchanged, shifts the whole curve.",
          },
        ],
        curve: { curve: "demand", change: "move-down" },
        outcome: "Own price changes slide you along the curve. Anything else moves the curve itself.",
      },
      {
        title: "Money gets tight",
        story: "Incomes fall across a city and more people take the bus instead of buying cars.",
        steps: [
          {
            kind: "mcq",
            q: "For these people, a bus ride is...",
            options: ["An inferior good", "A normal good", "A complement", "A free good"],
            answer: 0,
            why: "Demand that rises when income falls marks an inferior good.",
          },
          {
            kind: "mcq",
            q: "What happens to the demand curve for bus rides?",
            options: ["Shifts right", "Shifts left", "Slides up along it", "Does not move"],
            answer: 0,
            why: "Income is not the bus fare, so the whole curve moves, and for an inferior good it moves right.",
          },
        ],
        curve: { curve: "demand", change: "shift-right" },
        outcome: "Normal goods follow income; inferior goods go the other way.",
      },
    ],
    cases: [
      {
        title: "Discouraging smoking: shift or movement?",
        intro: "The government wants fewer cigarettes sold. Two tools, two different effects on the graph.",
        steps: [
          {
            title: "The goal",
            text: "Today a cigarette sells at a price of 2 and 20 are bought. The government has two tools: public ads about the harm of smoking, and a tax.",
          },
          {
            title: "Tool 1: ads",
            text: "Ads change how people feel about smoking. The price stays at 2, but fewer cigarettes are bought at every price.",
            curve: { curve: "demand", change: "shift-left" },
            ask: {
              kind: "mcq",
              q: "The price has not changed. What happens to the demand curve?",
              options: ["It shifts left", "It shifts right", "Buyers slide up along it", "It becomes vertical"],
              answer: 0,
              why: "Something other than the price changed (attitudes), so the whole curve shifts left.",
            },
          },
          {
            title: "Tool 2: a tax",
            text: "A tax raises the price from 2 to 4. Quantity demanded falls from 20 to 12 on the same demand curve.",
            curve: { curve: "demand", change: "move-up" },
            ask: {
              kind: "mcq",
              q: "The price is the only thing that changed. What happens on the graph?",
              options: ["A movement along the same demand curve", "The demand curve shifts left", "The supply curve shifts right", "Nothing moves"],
              answer: 0,
              why: "A change in the good's own price moves you along the curve.",
            },
          },
          {
            title: "The rule",
            text: "Own price changes move you along the curve. Anything else (tastes, income, ads, number of buyers) shifts the whole curve. Both tools cut sales, but they work in different ways.",
          },
        ],
      },
      {
        title: "Summer and ice cream",
        intro: "One change, followed from the shop floor to the new equilibrium.",
        steps: [
          {
            title: "Before summer",
            text: "Ice cream sells at a price of 2 and 7 are bought a day. Same shops, same costs.",
          },
          {
            title: "Summer arrives",
            text: "Hot weather raises the wish to buy ice cream at every price. Nothing else changes.",
            curve: { curve: "demand", change: "shift-right" },
            ask: {
              kind: "mcq",
              q: "What moves?",
              options: ["Demand shifts right", "Supply shifts left", "Demand shifts left", "Buyers slide along the supply curve"],
              answer: 0,
              why: "Weather changes tastes and the number of buyers, so the demand curve shifts right.",
            },
          },
          {
            title: "A shortage appears",
            text: "At the old price of 2, buyers now want more than sellers offer. The shop runs out early.",
            ask: {
              kind: "mcq",
              q: "What does a shortage push sellers to do?",
              options: ["Raise the price", "Cut the price", "Close the shop", "Nothing"],
              answer: 0,
              why: "A shortage lets sellers raise prices until demand and supply balance again.",
            },
          },
          {
            title: "The new equilibrium",
            text: "The price settles at 2.5 and the quantity at 10. Both rose, because only demand moved and supply stayed the same.",
          },
        ],
      },
    ],
  },

  "demand-elasticity": {
    drills: [
      {
        kind: "sort",
        title: "Elastic or inelastic?",
        intro: "Do buyers react a lot to a price change, or barely at all?",
        buckets: [
          { id: "elastic", label: "Elastic", hint: "Buyers react a lot" },
          { id: "inelastic", label: "Inelastic", hint: "Buyers barely react" },
        ],
        items: [
          { text: "Restaurant meals", bucket: "elastic" },
          { text: "Petrol", bucket: "inelastic" },
          { text: "Branded clothes", bucket: "elastic" },
          { text: "Medicines", bucket: "inelastic" },
          { text: "A Netflix subscription", bucket: "elastic" },
          { text: "A doctor's visit", bucket: "inelastic" },
          { text: "One brand of vanilla ice cream", bucket: "elastic" },
          { text: "Life-saving insulin", bucket: "inelastic" },
        ],
      },
    ],
    scenarios: [
      {
        title: "The tea stall",
        story: "A tea stall raises its price by 10%. Sales of tea fall by 20%.",
        steps: [
          { kind: "num", q: "What is the elasticity of demand?", answer: 2, why: "20% / 10% = 2." },
          {
            kind: "mcq",
            q: "Demand for tea at this stall is...",
            options: ["Elastic", "Inelastic", "Unit elastic", "Perfectly inelastic"],
            answer: 0,
            why: "2 is more than 1, so quantity reacts more than price: elastic.",
          },
          {
            kind: "mcq",
            q: "After the price rise, the stall's revenue will...",
            options: ["Fall", "Rise", "Stay the same", "Double"],
            answer: 0,
            why: "Quantity fell by a bigger percentage than the price rose, so price x quantity falls.",
          },
        ],
        curve: { curve: "demand", change: "move-up" },
        outcome: "Elastic demand: raising the price lowers revenue. The buyers walk away faster than the price climbs.",
      },
      {
        title: "Petrol at 6 am",
        story: "Petrol gets 10% dearer. Sales dip by only 2%.",
        steps: [
          { kind: "num", q: "What is the elasticity of demand?", answer: 0.2, why: "2% / 10% = 0.2." },
          {
            kind: "mcq",
            q: "After the price rise, revenue will...",
            options: ["Rise", "Fall", "Stay the same", "Drop to zero"],
            answer: 0,
            why: "Quantity barely moved, so the higher price lifts price x quantity.",
          },
        ],
        curve: { curve: "demand", change: "move-up" },
        outcome: "Inelastic demand: raising the price raises revenue, because buyers keep buying.",
      },
      {
        title: "Insulin",
        story: "The price of insulin doubles. People with diabetes buy exactly the same amount as before.",
        steps: [
          {
            kind: "mcq",
            q: "This demand is...",
            options: ["Perfectly inelastic", "Perfectly elastic", "Unit elastic", "Elastic"],
            answer: 0,
            why: "Quantity did not change at all, so the elasticity is 0.",
          },
          {
            kind: "mcq",
            q: "Why?",
            options: ["It is a critical necessity with no real substitute", "It is a luxury", "Buyers do not notice prices", "Supply fell"],
            answer: 0,
            why: "Critical necessities show almost no response to price.",
          },
        ],
        outcome: "With no substitute and no choice, buyers do not react to price.",
      },
      {
        title: "A streaming price cut",
        story: "A streaming service cuts its price by 10% and the number of subscribers rises by 30%.",
        steps: [
          { kind: "num", q: "What is the elasticity of demand?", answer: 3, why: "30% / 10% = 3." },
          {
            kind: "mcq",
            q: "After the price cut, revenue will...",
            options: ["Rise", "Fall", "Stay the same", "Halve"],
            answer: 0,
            why: "With elastic demand, a price cut brings in more extra buyers than the price loses, so revenue rises.",
          },
        ],
        curve: { curve: "demand", change: "move-down" },
        outcome: "With elastic demand a price cut can raise revenue, because the quantity gain outweighs the lower price.",
      },
    ],
  },

  "business-basics": {
    drills: [
      {
        kind: "pairs",
        title: "Match the term",
        intro: "Match each business term to what it means.",
        pairs: [
          { term: "Customer", meaning: "The one who pays" },
          { term: "Consumer", meaning: "The one who uses it" },
          { term: "Marketing", meaning: "Creates awareness, a cash outflow" },
          { term: "Sales", meaning: "Brings money in, a cash inflow" },
          { term: "Segmentation", meaning: "Groups of customers with similar needs and wants" },
          { term: "Targeting", meaning: "Pick the segment with the highest frequency" },
          { term: "Positioning", meaning: "How the offer sits in the customer's mind" },
        ],
      },
    ],
  },

  "b2c-b2b": {
    drills: [
      {
        kind: "sort",
        title: "B2C or B2B?",
        intro: "Check who the end customer is, then how the purchase is made.",
        buckets: [
          { id: "b2c", label: "B2C", hint: "Business to consumer" },
          { id: "b2b", label: "B2B", hint: "Business to business" },
        ],
        items: [
          { text: "A student buys a latte", bucket: "b2c" },
          { text: "An office signs a 12-month coffee supply deal", bucket: "b2b" },
          { text: "You buy a phone on Amazon", bucket: "b2c" },
          { text: "A supplier sells parts to Amazon", bucket: "b2b" },
          { text: "A long chain: manufacturer, distributor, wholesaler, retailer", bucket: "b2c" },
          { text: "A buying centre of 5 to 15 people decides", bucket: "b2b" },
          { text: "Impulse buying is common", bucket: "b2c" },
          { text: "The purchase takes 3 months to a year", bucket: "b2b" },
          { text: "Offers and ads act as a stimulus", bucket: "b2c" },
          { text: "A wholesaler sells to a retailer", bucket: "b2b" },
        ],
      },
    ],
  },

  services: {
    drills: [
      {
        kind: "pairs",
        title: "IHIP: match the trait",
        intro: "Match each trait of services to its meaning.",
        pairs: [
          { term: "Intangible", meaning: "You cannot touch, see, smell or feel it" },
          { term: "Heterogeneous", meaning: "Never exactly the same twice" },
          { term: "Inseparable", meaning: "Produced and consumed at the same time" },
          { term: "Perishable", meaning: "Cannot be stored: a missed flight is gone" },
        ],
      },
      {
        kind: "sort",
        title: "Experience or credence?",
        intro: "Can you judge it during or right after, or not even afterwards?",
        buckets: [
          { id: "experience", label: "Experience", hint: "Judged during or right after" },
          { id: "credence", label: "Credence", hint: "Hard to judge even afterwards" },
        ],
        items: [
          { text: "A flight", bucket: "experience" },
          { text: "A complex surgery", bucket: "credence" },
          { text: "A lecture", bucket: "experience" },
          { text: "An insurance policy", bucket: "credence" },
          { text: "Legal services", bucket: "credence" },
          { text: "A restaurant meal", bucket: "experience" },
        ],
      },
    ],
  },

  "org-buying": {
    drills: [
      {
        kind: "pairs",
        title: "Match the buying step",
        intro: "The lecture's laptop example: match each step to what happened.",
        pairs: [
          { term: "Problem recognition", meaning: "Engineers complain their laptops are slow" },
          { term: "General description of need", meaning: "Engineers ask for faster laptops with good battery life" },
          { term: "Product specifications", meaning: "Intel i7 or above, 9+ hours of battery, 16 GB RAM" },
          { term: "Supplier search", meaning: "15 vendors found, the top 4 shortlisted" },
          { term: "Analysis and acquisition of proposals", meaning: "An RFQ goes to the 4 shortlisted vendors" },
          { term: "Supplier selection", meaning: "Weighted scores add up and Dell wins with 4.5" },
          { term: "Selection of order routine", meaning: "Colours, software and the payment split are fixed" },
          { term: "Post-usage performance review", meaning: "Do the new laptops solve the problem?" },
        ],
      },
    ],
    cases: [
      {
        title: "Buying 250 laptops",
        intro: "Follow one company purchase from the first complaint to the final review.",
        steps: [
          {
            title: "1. The problem",
            text: "Engineers complain that their laptops are slow with poor battery life. A firm only buys when there is a problem or a need.",
            ask: {
              kind: "mcq",
              q: "In the buying centre, what are the engineers?",
              options: ["Users", "Gatekeepers", "The decision maker", "Influencers"],
              answer: 0,
              why: "Users use the product and spot the problem.",
            },
          },
          {
            title: "2. Need and specifications",
            text: "The engineers ask the purchase department for faster laptops. The specs: Intel i7 or above, a 13-inch screen, 9+ hours of battery and 16 GB RAM or more. For 250 laptops the firm may send an RFI to neutral people to double-check, since the laptops must last 3 to 4 years.",
            ask: {
              kind: "mcq",
              q: "What decides the specifications?",
              options: ["The need described in step 2", "The cheapest quote", "The supplier's brochure", "The post-usage review"],
              answer: 0,
              why: "Each step builds on the one before: the problem defines the need, and the need defines the specs.",
            },
          },
          {
            title: "3. Search and quotes",
            text: "Market research finds 15 vendors. The top 4 (HP, Lenovo, Dell, Apple) are shortlisted on ratings, reviews and image. A request goes out to those four.",
            ask: {
              kind: "mcq",
              q: "What is sent to the shortlisted vendors?",
              options: ["An RFQ (request for quote)", "A post-usage review", "The final contract", "A job offer"],
              answer: 0,
              why: "An RFQ, which some call an RFP, asks each vendor for a quote.",
            },
          },
          {
            title: "4. Choosing the supplier",
            text: "Prices: HP Rs 65,000 (cheapest), Lenovo Rs 69,500, Dell Rs 72,000, Apple Rs 80,000. The firm scores each supplier on its key success factors, multiplying weight by rating and adding up: HP 4.2, Lenovo 4.3, Dell 4.5, Apple 4.1.",
            ask: {
              kind: "mcq",
              q: "HP is the cheapest. Why does Dell win?",
              options: ["Dell has the highest weighted score", "Dell is the dearest", "Dell is a well-known brand and that is all", "The CEO prefers Dell"],
              answer: 0,
              why: "Companies pick the best weighted score, not the cheapest or the fanciest.",
            },
          },
          {
            title: "5. Order routine and review",
            text: "The contract fixes the details: 100 silver, 100 black and 50 rose-coloured laptops, the software on each batch, and 50% paid in cash with 50% in instalments. After delivery the firm reviews whether the laptops solved the problem. If expectations are met, repurchase intention rises; if not, the process starts again.",
            ask: {
              kind: "mcq",
              q: "Which step is common to both B2C and B2B buying?",
              options: ["Post-usage performance review", "Supplier search", "Product specifications", "Order routine"],
              answer: 0,
              why: "Post-usage review is the only step B2C and B2B share.",
            },
          },
        ],
      },
    ],
  },

  "b2b-situations": {
    drills: [
      {
        kind: "sort",
        title: "Which buying situation?",
        intro: "The more expensive and unfamiliar the buy, the more steps it needs.",
        buckets: [
          { id: "straight", label: "Straight rebuy", hint: "Routine or frequent" },
          { id: "modified", label: "Modified rebuy", hint: "Same product with changes" },
          { id: "new", label: "New task", hint: "Expensive and first time" },
        ],
        items: [
          { text: "Ordering more pens", bucket: "straight" },
          { text: "The same hoodies, now with a logo printed on them", bucket: "modified" },
          { text: "The first 10,000 hoodies from a new vendor", bucket: "new" },
          { text: "30 more laptops from the same vendor two months later", bucket: "straight" },
          { text: "The same software with a customised module", bucket: "modified" },
          { text: "Several photocopying machines bought for the first time", bucket: "new" },
          { text: "Reordering office paper", bucket: "straight" },
          { text: "250 laptops from a brand-new vendor", bucket: "new" },
        ],
      },
    ],
  },

  "buying-dmu": {
    drills: [
      {
        kind: "pairs",
        title: "Match the DMU role",
        intro: "Match each role in the buying centre to what it does.",
        pairs: [
          { term: "Users", meaning: "Spot the problem and specify needs" },
          { term: "Initiators", meaning: "Take the problem further" },
          { term: "Gatekeepers", meaning: "Control access to the DMU" },
          { term: "Influencers", meaning: "Senior people who recommend a top 1, 2, 3" },
          { term: "Decision maker", meaning: "The final authority who signs" },
        ],
      },
    ],
    scenarios: [
      {
        title: "The slow laptops",
        story: "Engineers are fed up with slow laptops. Their manager asks the purchase department to look into it. Security keeps random sellers out of the building. The CEO signs the final order.",
        steps: [
          {
            kind: "mcq",
            q: "The engineers who complain are the...",
            options: ["Users", "Initiators", "Gatekeepers", "Decision maker"],
            answer: 0,
            why: "Users use the product, spot the problem and specify needs.",
          },
          {
            kind: "mcq",
            q: "The manager asking purchase to look into it is acting as an...",
            options: ["Initiator", "User", "Influencer", "Gatekeeper"],
            answer: 0,
            why: "Initiators take the problem further.",
          },
          {
            kind: "mcq",
            q: "Security checking ID cards so random sellers cannot walk in is a...",
            options: ["Gatekeeper", "Influencer", "User", "Decision maker"],
            answer: 0,
            why: "Gatekeepers control access to the DMU.",
          },
          {
            kind: "mcq",
            q: "The CEO who signs is the...",
            options: ["Decision maker", "Influencer", "Initiator", "User"],
            answer: 0,
            why: "The decision maker is the final authority who signs.",
          },
        ],
        outcome: "One purchase, five roles. In a small firm one person can play several of them.",
      },
    ],
  },
};
