// Customer-facing copy from the Master Positioning Document and the
// En Veetu Solar Plan offer (December 2026). Internal documents are never published.
const report = [
  [
    "Understand your home",
    "Your usage across the year, planned ACs or an EV, and your roof. We inspect the site free of charge where needed.",
  ],
  [
    "Compare two sizes",
    "The recommended system beside a practical smaller option, with what the extra capacity actually buys.",
  ],
  [
    "See the money clearly",
    "Itemized price, GST and outside fees, with any potential subsidy shown separately. Financing compared as EMI plus the remaining bill.",
  ],
  [
    "Know what you could still pay",
    "An estimated range for your remaining EB bill, for the same billing period as your current bill.",
  ],
  [
    "Get a straight recommendation",
    "Install now, prepare for later or wait, and what would change that advice.",
  ],
  [
    "Keep it and check it later",
    "If you install with us, bring the estimate back with your first full EB bill and we compare the two together.",
  ],
];
const commitments = [
  {
    phase: "Before you pay",
    title: "A written price for the agreed work.",
    items: [
      "Itemized quote with panel and inverter models, structure, wiring, earthing, taxes and exclusions",
      "No surprise charges for the agreed scope",
      "Any change needs your written approval before work proceeds",
    ],
  },
  {
    phase: "Installation",
    title: "Installed within 10 working days.",
    items: [
      "The clock starts once the order is confirmed, the 50% advance is received and the site is ready",
      "Government approvals and net metering are tracked and updated separately",
      "If Vishan causes a delay: two extra cleaning visits and a sixth year of workmanship protection, automatically",
    ],
  },
  {
    phase: "After commissioning",
    title: "One call. We take it from there.",
    items: [
      "Acknowledgement, ticket reference and troubleshooting within 24 hours",
      "A site visit arranged within 48 hours of your report, if needed",
      "Five years of workmanship protection and service coordination after warranty",
    ],
  },
];
// [property option, icon, question, detail, action]
const routes = [
  [
    "residential",
    "bolt",
    "My EB bill keeps climbing.",
    "Send one recent bill. See what you could still owe each billing cycle, and whether a smaller system would be enough.",
    "Review my EB bill",
  ],
  [
    "residential",
    "car",
    "I’m getting an EV.",
    "Share your bill, weekly kilometres and where you usually charge. Learn whether to buy extra panels now or leave room for later.",
    "Plan solar for my EV",
  ],
  [
    "residential",
    "plan",
    "My home is under construction.",
    "Send your terrace drawing and your builder’s next decision date. Get a marked plan of what to reserve now and what can wait.",
    "Review my terrace plan",
  ],
  [
    "support",
    "check",
    "I already have a Vishan system.",
    "Report an issue once. We open a ticket and follow it through to resolution.",
    "Get support",
  ],
];
const engineering = [
  [
    "The roof",
    "Shade, orientation, water tanks, access for cleaning and the agreed mounting structure.",
  ],
  [
    "The electrical work",
    "Wiring, earthing and protection agreed in writing before procurement, then tested.",
  ],
  [
    "The handover folder",
    "Your estimate, approved models and serial numbers, test records, warranty dates, cleaning schedule and service contact in one place.",
  ],
];
const steps = [
  [
    "Share your bill or drawing",
    "Your latest EB bill, EV plans or terrace drawing. We confirm anything else we need.",
  ],
  [
    "Get your free report",
    "Within 24 hours of complete details and any needed free site visit. Yours to keep.",
  ],
  [
    "Approve only when it fits",
    "Review the written scope and itemized price before your first payment.",
  ],
  [
    "Installation",
    "Within 10 working days of order, 50% advance and site readiness.",
  ],
  [
    "Grid activation and subsidy",
    "Net meter first, then any eligible subsidy claim. These follow the authorities’ schedule. We file, track and update you at each stage.",
  ],
  [
    "Check your first full bill",
    "Share your first complete EB bill and we compare it with the estimate together.",
  ],
];
const answers = [
  [
    "How much does rooftop solar cost for a home in Chennai?",
    "It depends on the size your home needs, the equipment, the roof structure and official fees, so we price every site individually. Your free Solar Suitability Report shows an itemized price including GST, any outside fees and any potential subsidy shown separately, alongside a smaller option so you can see what the extra capacity costs.",
  ],
  [
    "Will my EB bill become zero after installing solar?",
    "That is not something we promise. Your report shows the expected range for your actual usage across the year, the charges that may remain and what changes if your usage grows. Actual bills depend on usage, generation and applicable charges.",
  ],
  [
    "What is the free Solar Suitability Report?",
    "A personalized recommendation to install now, prepare for later or wait. It includes the recommended size and a smaller alternative, an itemized price and the likely remaining EB bill. It is delivered within 24 hours once we have the required details and complete any necessary free site inspection. No deposit, no obligation, and you keep it even if you choose another installer.",
  ],
  [
    "I’m getting an EV. Should I buy extra panels now?",
    "Not necessarily. We separate household use from home charging, then compare home-only, home-plus-car and expansion-ready options. If your charging routine is still uncertain, a month of actual charging records can prevent an unnecessary upgrade.",
  ],
  [
    "My house is under construction. What should I decide now?",
    "Send your terrace drawing and the date your builder needs a decision. We mark likely panel space, tank and stair shadows, service access and cable routes, and separate what to reserve now from equipment that can wait until you move in. Structural items remain subject to approval by qualified professionals.",
  ],
  [
    "How long does installation take?",
    "We install within 10 working days once your order is confirmed, the 50% advance is received and the site is ready. Government approvals and net metering follow a separate schedule, and we update you on both. If Vishan causes a delay, you automatically get two extra cleaning visits and a sixth year of workmanship protection.",
  ],
  [
    "How do payments work?",
    "The report is free. For a self-funded installation, 50% is due when you confirm the order, 40% when materials are delivered to your site and 10% after installation, testing and handover. Before each payment we check together that the equipment and work match the approved quote.",
  ],
  [
    "Does Vishan Solar handle subsidy, TNEB and net-meter applications?",
    "We assist with PM Surya Ghar subsidy and net-meter applications, documents and coordination at no extra service charge. TANGEDCO and TNEB are the familiar names; the distribution utility portal is now operated by TNPDCL. Official fees are shown in your quote. Eligibility, approvals, subsidy amounts and timing depend on the relevant authorities.",
  ],
  [
    "Is the PM Surya Ghar subsidy open right now?",
    "As of 21 December 2026, new applications are temporarily paused on the national portal while MNRE clears inactive applications. Slots will reopen in batches, and the scheme currently runs to 31 March 2027. The central subsidy for homes is ₹30,000 per kW up to 2 kW and ₹18,000 for the third kW, capped at ₹78,000 for systems of 3 kW and above. Your report shows any subsidy separately from the price, so you can see whether solar still makes sense without it. Check the official portal for the latest status.",
  ],
  [
    "Some installers promise installation in a day. Why 10 working days?",
    "Fixing panels on a roof can take a day or two. Our 10 working days is a written commitment covering delivery of the equipment named in your quote, installation, testing and handover, with a set remedy for you if we cause a delay. Your system starts exporting to the grid only after the net meter is installed, which follows the utility’s schedule. Whoever you choose, ask for the full timeline to a working net meter, not just the installation day.",
  ],
  [
    "Is a solar loan or EMI available?",
    "We help identify applicable solar financing schemes and support the loan application and documentation. The lender decides approval, amount, rate and terms. Your report can compare EMI plus remaining EB bill with what you pay today.",
  ],
  [
    "What warranty and maintenance are included?",
    "Five years of installation workmanship protection from Vishan Solar, two complimentary panel cleaning visits in the first year and a year of proactive monitoring for compatible connected systems. Panels and inverters carry the manufacturer’s terms for the selected model, confirmed in your quote. Eligible PM Surya Ghar installations include the scheme’s five-year maintenance and warranty obligations in writing.",
  ],
  [
    "What happens after the warranty ends?",
    "Call us once. We log the issue and start troubleshooting within 24 hours, and arrange a visit within 48 hours if one is needed. We handle the manufacturer follow-up and explain any repair or replacement charges before work proceeds. After warranty, applicable charges are payable by you.",
  ],
  [
    "Does an on-grid solar system work during a power cut?",
    "A standard on-grid system shuts down when grid supply fails, for safety. It does not provide backup power. If backup matters to you, tell us which loads need it and for how long, and we will review whether a suitable hybrid or battery option fits your home.",
  ],
  [
    "Which areas of Chennai do you serve?",
    "Homes across Chennai and selected nearby areas, including Anna Nagar, Adyar, Velachery, Porur, Tambaram, Medavakkam, OMR, ECR, Perungudi, Sholinganallur and Chromepet. Share your location in the form to confirm availability.",
  ],
];
module.exports = {
  report,
  commitments,
  routes,
  engineering,
  steps,
  answers,
};
