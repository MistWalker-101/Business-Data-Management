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
  worked?: { problem: string; steps: string[] };
  checks?: Question[];
  sandbox?: "supply-demand" | "elasticity" | "utility"; // interactive widget shown before the checks
  ready: boolean; // false = outline only, content still to be written
};

export type Module = { id: string; title: string; blurb: string; topics: Topic[] };

const stub = (id: string, title: string, lecture: string, summary: string): Topic => ({
  id,
  title,
  lecture,
  summary,
  ready: false,
});

export const modules: Module[] = [
  {
    id: "1",
    title: "Economics foundations",
    blurb: "Scarcity, utility, opportunity cost: the engineer's constraint-optimisation view of life.",
    topics: [
      {
        id: "needs-wants",
        title: "Needs, wants and desire",
        lecture: "L1.1",
        summary: "Three levels of 'I want that', and only one of them is demand.",
        oneLiner: {
          love: "Need: someone to talk to. Want: someone who gets your jokes. Desire: the one you can't afford to take on a Paris trip.",
          cafe: "Need: water. Want: a latte. Desire: the Rs 900 premium blend you can't pay for.",
        },
        takeaway: "A need keeps you alive, a want makes life nicer, and demand is a want with money behind it.",
        points: [
          "Need = you can't survive without it: food, clothing, shelter, healthcare.",
          "Want = a nicer life once needs are met: movies, travel, a latte.",
          "Desire = a want you can't afford yet.",
          "Demand = a want you can AND will pay for. No money, no demand.",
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
        ],
        ready: true,
      },
      {
        id: "scarcity",
        title: "Scarcity and the economic problem",
        lecture: "L1.1 / L1.2",
        summary: "We want more than we can ever have. So we have to choose.",
        oneLiner: {
          love: "You can't date everyone: you only have so much time and heart.",
          cafe: "Two baristas and a long queue: someone has to wait.",
        },
        takeaway: "Wants never end, stuff does, so every choice costs something.",
        points: [
          "We always want more. There is only so much to go around. That gap is scarcity.",
          "Economics is just the study of how we choose when we can't have everything.",
          "To make anything you need 4 ingredients: land, labour, capital (tools and machines), and an entrepreneur to mix them.",
          "Air is free (plenty for all). A free hospital visit is not: someone's scarce money and doctors paid for it.",
        ],
        worked: {
          problem: "A cafe has 2 baristas, 6 hours each, 20 coffees an hour. Customers want 300 coffees. How many go unserved?",
          steps: [
            "Coffees we can make: 2 x 6 x 20 = 240.",
            "Coffees wanted: 300.",
            "Unserved: 300 - 240 = 60. That gap is scarcity.",
          ],
        },
        checks: [
          {
            kind: "mcq",
            q: "Air is a free good because...",
            options: ["It costs nothing to buy", "Supply is enough to meet every want", "The government provides it", "It is a need"],
            answer: 1,
            why: "A free good is defined by sufficient supply, not by whether people pay. Free hospitalisation is still an economic good.",
          },
          { kind: "num", q: "2 baristas x 6 hours x 20 coffees/hour. How many coffees can be made?", answer: 240, why: "2 x 6 x 20 = 240." },
        ],
        ready: true,
      },
      {
        id: "micro-macro",
        title: "Micro vs macro",
        lecture: "L1.2",
        summary: "Zoom in on one person or business, or zoom out on the whole country.",
        oneLiner: {
          love: "Micro: how one couple splits the bill. Macro: why a whole city is getting married later.",
          cafe: "Micro: should one cafe raise its latte price? Macro: why is everyone's coffee getting dearer?",
        },
        takeaway: "Micro is one tree, macro is the whole forest.",
        points: [
          "Micro = small. Look at single consumers and businesses and the choices they make (bottom-up).",
          "Macro = large. Look at the whole economy: GDP, inflation, jobs (top-down).",
          "Same event, two views: a tariff on imports. Micro: what happens to one shopper's bill. Macro: what happens to the country's jobs and GDP.",
          "Both are about choosing under limits. A person choosing work vs leisure is micro; a government choosing education vs roads is macro.",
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
          "Utility = how happy something makes you.",
          "Marginal utility = how much happier the NEXT one makes you.",
          "Law: the next one makes you a bit less happy than the last. Eat too many and it turns negative.",
          "Shops use this: 1 bag for 300, 2 for 550, 3 for 750. The price per bag drops to tempt you to buy more.",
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
        ],
        ready: true,
      },
      {
        id: "rationality",
        title: "Rationality, cost-benefit and opportunity cost",
        lecture: "L1.2",
        summary: "We think before we choose, and every yes is also a no to something else.",
        oneLiner: {
          love: "Choosing one date means giving up the other evening you could have had.",
          cafe: "Spending Rs 500 on a fancy machine means Rs 500 less for fresh beans.",
        },
        takeaway: "The real price of a choice is the best thing you gave up.",
        points: [
          "Rational = we weigh things up before choosing (sometimes we still buy on impulse).",
          "Cost-benefit: go for it when the benefit is bigger than the cost.",
          "Opportunity cost = the value of the best option you gave up.",
          "Example: buy groceries nearby at MRP and you lose the savings; drive 20 minutes to the supermarket and you lose that time. Each choice has a cost.",
          "Switching cost: with many brands it is easy to switch; in B2B, with few suppliers, switching is hard.",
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
          { kind: "num", q: "A shop sells 1 bag for 300, or 2 bags for 550. What is the price per bag when buying 2?", answer: 275, why: "550 / 2 = 275 per bag, cheaper than 300. That is how shops nudge you to buy more." },
        ],
        ready: true,
      },
      {
        id: "specialization",
        title: "Specialisation and the four sectors",
        lecture: "L1.2",
        summary: "Everyone does one thing well, and the economy splits into four kinds of work.",
        oneLiner: {
          love: "In a good partnership one cooks and one cleans, so nobody does everything badly.",
          cafe: "One person brews, one runs the till, one bakes.",
        },
        takeaway: "Do what you do best, trade for the rest.",
        points: [
          "Specialisation (division of labour): people earn by getting good at one task, like farming or nursing.",
          "Primary sector: take things from nature (farming, fishing, mining).",
          "Secondary sector: turn raw things into products (factories, electricity).",
          "Tertiary sector: services (banks, IT, shops, hotels, travel).",
          "Quaternary sector: knowledge work (research, education, public sector).",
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
        lecture: "L2.1-L2.2",
        summary: "A market is where buyers meet sellers. Who has the power depends on how many sellers there are.",
        oneLiner: {
          love: "One person at the party and everyone chases them: that person sets the terms.",
          cafe: "If there is only one cafe in town, it sets the price. With ten cafes on the street, the market sets it.",
        },
        takeaway: "More sellers means the market sets the price; fewer sellers means the seller does.",
        points: [
          "Market = buyers and sellers meeting, in a place or online.",
          "Perfect competition: many buyers and sellers, same product, nobody can move the price alone.",
          "Monopoly: one seller (like IRCTC for train tickets). Very high bargaining power.",
          "Oligopoly: a few big sellers (like Indian telecom). They have a lot of say in price.",
        ],
        worked: {
          problem: "Sort these: (a) wheat sold by thousands of farmers, (b) the only railway ticket booker, (c) 3 big phone networks.",
          steps: ["(a) perfect competition.", "(b) monopoly.", "(c) oligopoly."],
        },
        checks: [
          {
            kind: "mcq",
            q: "Only 4 companies sell most of the country's tyres. This is a...",
            options: ["Perfect competition", "Monopoly", "Oligopoly", "Free good"],
            answer: 2,
            why: "A few dominant sellers is an oligopoly.",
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
          "Demand = what buyers are willing AND able to buy at each price, in a given time.",
          "Law of demand: price up, quantity demanded down (other things the same). The demand curve slopes DOWN.",
          "Supply = what sellers are willing AND able to sell at each price. They are limited by capacity.",
          "Law of supply: price up, quantity supplied up. The supply curve slopes UP.",
          "A table of price vs quantity is a schedule; drawn as a graph it is a curve.",
          "Market demand = add up every buyer's demand at that price.",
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
          "Equilibrium = the price where quantity demanded equals quantity supplied (where the two curves cross).",
          "Price too high: surplus (extra goods). Sellers cut prices.",
          "Price too low: shortage. Sellers raise prices.",
          "Change in PRICE = move along the same curve. Change in something else = the whole curve shifts.",
          "Demand shifts with: income, prices of substitutes and complements, taste, expectations, number of buyers.",
          "Supply shifts with: input costs, technology, expectations, number of sellers.",
          "Demand shifts right: price and quantity both rise. A hot summer means more ice cream demand.",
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
            q: "Bus fares rise and people take fewer buses. This is...",
            options: ["A shift of the demand curve", "A move along the demand curve", "A shift of the supply curve", "Equilibrium"],
            answer: 1,
            why: "A change in the good's own price moves you along the same curve.",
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
          "Elasticity = how strongly quantity reacts to price.",
          "Formula: % change in quantity / % change in price.",
          "Above 1: elastic (buyers react a lot). Below 1: inelastic (buyers barely react). Exactly 1: unit elastic.",
          "More elastic when: many substitutes, it is a luxury, the market is narrow, and given more time.",
          "Less elastic when: it is a necessity (petrol, medicine, insulin) or has no close substitute (eggs).",
          "Revenue = price x quantity. Elastic: raising price LOWERS revenue. Inelastic: raising price RAISES revenue.",
        ],
        worked: {
          problem: "Cone price goes up 10% and the quantity sold falls 20%. Elasticity?",
          steps: ["Divide: 20% / 10% = 2.", "2 is above 1, so demand is elastic.", "So raising the price would lower revenue."],
        },
        checks: [
          { kind: "num", q: "Price rises 10%, quantity demanded falls 5%. What is the elasticity?", answer: 0.5, why: "5 / 10 = 0.5. Below 1 means inelastic." },
          {
            kind: "mcq",
            q: "Which is most likely inelastic?",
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
          "Formula: % change in quantity supplied / % change in price. Above 1 is elastic.",
          "More elastic with: spare capacity, easy inputs (materials, labour), good technology, and more time.",
          "Less elastic with: full capacity, perishable or unique goods (fresh fruit, rare paintings), heavy regulation (mining licences).",
          "Perfectly inelastic: supply cannot change at all (land on an island).",
          "Economies of scale: make more, and cost per unit falls because fixed costs are spread out. This is why bulk discounts exist.",
          "Economies of scope: share people and equipment across many products to save cost.",
        ],
        worked: {
          problem: "Milk price rises 10% and farmers supply 20% more. Supply elasticity?",
          steps: ["20% / 10% = 2.", "2 is above 1: supply is elastic."],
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
          { kind: "num", q: "A factory makes 1,000 units with Rs 50,000 fixed cost. Fixed cost per unit?", answer: 50, why: "50,000 / 1,000 = 50. At 2,000 units it falls to 25: that is economies of scale." },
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
          "Customer pays. Consumer uses. They can be the same person or different (you buy coffee for your brother: you are the customer, he is the consumer).",
          "Marketing creates awareness (cash outflow). Sales brings in money (cash inflow).",
          "Marketing memory aids: the 4 Ps (product, price, promotion, place), the 5 Cs (customer, company, context, competitor, collaborator), and STP.",
          "STP: Segmentation = group customers with similar needs. Targeting = pick the biggest group. Positioning = tell them why you are the right choice.",
          "Selling needs two parties: a seller (supplier or service provider) and a buyer (customer, or client for services).",
          "Selling price above cost price = profit. Equal = no profit, no loss. Below = loss.",
          "If you can't make a profit, sell at cost. If that fails, sell below cost to cut the loss (an unsold pen loses its full cost).",
        ],
        worked: {
          problem:
            "A college surveys 10,000 students. 35% want South Indian food, 25% North Indian, 20% Chinese, 20% Continental. Which segment do they target, and how many students is that?",
          steps: [
            "Target the biggest group (the mode): South Indian.",
            "35% of 10,000 = 3,500 students.",
            "Then positioning: tell them it is good, nutritious food at a fair price.",
          ],
        },
        checks: [
          { kind: "num", q: "A pen costs Rs 10 to make and sells for Rs 25. What is the profit?", answer: 15, why: "25 - 10 = 15." },
          { kind: "num", q: "You hold an unsold pen that cost Rs 10. You sell it for Rs 5. What is your loss?", answer: 5, why: "10 - 5 = 5. Not selling would lose the full 10, so selling cut the loss." },
          {
            kind: "mcq",
            q: "You buy a coffee for your brother, who drinks it. You are the...",
            options: ["Customer", "Consumer", "Both", "Neither"],
            answer: 0,
            why: "You paid, so you are the customer. He used it, so he is the consumer.",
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
          "B2C = business sells to an individual. B2B = business sells to another business. Check the END customer.",
          "B2C: many customers, long supply chain, short decision (minutes to days), small value, switch brands often, ads and offers push impulse buying.",
          "B2B: few customers (close together), short chain (direct or one distributor), long decision (3 months to a year), huge value, long-term relationships, lots of contracts.",
          "B2B has NO impulse buying, only because the purchase value is very high.",
          "B2C decision maker: an individual (or family). B2B decision maker: a DMU (a group).",
          "Jilting impact: if a customer backs out after long talks, a B2B seller with few customers is hurt badly. B2C sellers barely notice.",
          "Compare using purchase VALUE, not volume: one aeroplane is 1 unit but worth billions.",
        ],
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
          "A product is tangible. A service is intangible: no ownership of anything physical (a flight ticket, a Rentomojo sofa).",
          "Services are IHIP: Intangible, Heterogeneous (never exactly the same twice), Inseparable (made and used at the same time), Perishable (can't be stored; a missed flight is gone).",
          "Pure services: education, banking, consulting, transport. Add-on services sit on top of a product (a laptop service pack).",
          "Why study services: about 80% of GDP in rich countries, about 60% in India; huge employment; and recurring revenue (like a Netflix subscription) gives a competitive edge.",
          "Because you can't see a service, buyers feel more risk and doubt the price and quality.",
          "Experience attributes: you know if it was good right after (a flight, a class). Credence attributes: you still can't tell even after (surgery, insurance, legal advice).",
          "Service quality is judged on 5 things (SERVQUAL): reliability, responsiveness, assurance, empathy, tangibles.",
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
          "The 8 steps: 1 problem recognition, 2 general description of need, 3 product specifications, 4 supplier search, 5 analysis of proposals, 6 supplier selection, 7 order routine, 8 post-usage performance review.",
          "Companies buy only when they have a problem or a need, never on impulse.",
          "RFI = request for information (check the specs with neutral people). RFQ = request for quote (ask shortlisted suppliers for prices).",
          "Selection uses critical or key success factors (price, service quality, brand image, flexibility, product quality). Give each a weight (total 100%), rate each supplier 1 to 5, then weight x rating, and add up.",
          "The best supplier is rarely the cheapest or the dearest.",
          "Order routine = the contract details: quantities, colours, payment terms, installments.",
          "Post-usage review is the only step common to B2C and B2B. Happy buyers rebuy.",
        ],
        worked: {
          problem:
            "Weights: Price 40%, Service 40%, Brand 20%. Supplier A ratings (price 5, service 2, brand 4). Supplier B (price 3, service 5, brand 4). Who wins?",
          steps: [
            "A: 0.4x5 + 0.4x2 + 0.2x4 = 2.0 + 0.8 + 0.8 = 3.6.",
            "B: 0.4x3 + 0.4x5 + 0.2x4 = 1.2 + 2.0 + 0.8 = 4.0.",
            "B wins even though A is cheaper, because service counts heavily.",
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
          "Straight rebuy: cheap and/or bought often (pens, office supplies, 30 more laptops from the same vendor). Skip to steps 7 and 8 (or 6, 7, 8).",
          "New task: expensive and bought for the first time (250 laptops from a new vendor, photocopiers). Do all 8 steps.",
          "Modified rebuy: same product but with changes (add software, a logo). It depends on cost: if the change is costly, do all the steps.",
          "A new task becomes a straight rebuy once you simply reorder from the same supplier.",
        ],
        worked: {
          problem: "Classify: (a) ordering 200 more of the same hoodies, (b) ordering 10,000 hoodies for the first time, (c) same hoodies but with a custom logo.",
          steps: ["(a) Straight rebuy.", "(b) New task.", "(c) Modified rebuy."],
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
          "DMU = Decision Making Unit, also called the buying center (or buying and usage center). Typically 5 to 15 people from finance, HR, quality, operations, engineering.",
          "Why a group? The value is huge and a wrong choice has serious consequences.",
          "Users: use the product and spot the problem (the engineers with slow laptops).",
          "Initiators: start the buying process (a supervisor or the purchase department).",
          "Gatekeepers: control who gets access to the DMU (security, or finance cutting anything above budget, or quality dropping weak suppliers).",
          "Influencers: senior people (heads of department, directors) who debate and recommend.",
          "Decision maker: the final authority who signs (CEO, chief purchase officer). They rarely decide alone.",
          "One person can play several roles, especially in small firms.",
          "Spillover (negative domino effect): a bad supplier choice hurts the buyer AND the buyer's own customers.",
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
        ],
        ready: true,
      },
    ],
  },
];

export const findModule = (id: string) => modules.find((m) => m.id === id);
export const findTopic = (m: Module, id: string) => m.topics.find((t) => t.id === id);

export type Card = { id: string; front: string; definition: string; remember: string };

/** Plain, simple definitions shown on the back of each flashcard. */
const definitions: Record<string, string> = {
  "needs-wants": "A need is essential to survive. A want makes life nicer. A desire is a want you can't afford. Demand is a want you can and will pay for.",
  scarcity: "Scarcity means we want more than there is. Economics is how we choose when we can't have everything.",
  "micro-macro": "Micro studies single people and businesses. Macro studies the whole economy: GDP, inflation and jobs.",
  utility: "Utility is the satisfaction you get from something. Marginal utility is the extra satisfaction from one more unit, and it shrinks the more you have.",
  rationality: "A rational choice weighs benefit against cost. Opportunity cost is the value of the best option you gave up.",
  specialization: "Specialisation means each person focuses on one task. The four sectors are primary (raw materials), secondary (making things), tertiary (services) and quaternary (knowledge and research).",
  markets: "A market is where buyers and sellers meet. Many sellers is perfect competition, a few is oligopoly, one is monopoly.",
  "demand-supply-laws": "Law of demand: when price rises, quantity demanded falls. Law of supply: when price rises, quantity supplied rises.",
  equilibrium: "Equilibrium is the price where quantity demanded equals quantity supplied. Above it there is a surplus; below it, a shortage.",
  "demand-elasticity": "Demand elasticity = % change in quantity divided by % change in price. Above 1 is elastic, below 1 is inelastic.",
  "supply-elasticity": "Supply elasticity = % change in quantity supplied divided by % change in price. Economies of scale: cost per unit falls as output rises.",
  "business-basics": "A customer pays, a consumer uses. Marketing creates awareness (cash out), sales brings money in. Profit = selling price minus cost price.",
  "b2c-b2b": "B2C: a business sells to individuals. B2B: a business sells to another business.",
  services: "A service is intangible, not owned, and made and used at the same time. IHIP: intangible, heterogeneous, inseparable, perishable.",
  "org-buying": "Organisational buying is how a company purchases: eight steps, from problem recognition to post-usage review.",
  "b2b-situations": "Straight rebuy: reorder routine items. Modified rebuy: reorder with changes. New task: a first-time, expensive purchase.",
  "buying-dmu": "The DMU (buying center) is the group that decides a company purchase: users, initiators, gatekeepers, influencers and the decision maker.",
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

/** Quiz 1: all checks from finished topics. */
export const quiz1: Question[] = modules.flatMap((m) => m.topics.flatMap((t) => t.checks ?? []));
