// Customer-facing summaries from the revised strategy, technical guide and
// quotation template. Internal resource documents are never published.
const ownership = [
  [
    "Understand the requirement",
    "Review your electricity usage, sanctioned load, property conditions and project goals.",
  ],
  [
    "Assess the site",
    "Examine roof area, shadows, orientation, access, structure and cable routes.",
  ],
  [
    "Design the system",
    "Plan an appropriate capacity, layout, equipment and electrical-protection approach.",
  ],
  [
    "Present the proposal",
    "Make scope, named components, generation assumptions, warranties and exclusions clear.",
  ],
  [
    "Install and commission",
    "Coordinate mounting, panels, wiring, earthing, protection, testing, monitoring and handover.",
  ],
  [
    "Coordinate applicable activation steps",
    "Assist with the documentation, inspection and net-meter steps included in your proposal.",
  ],
  [
    "Remain available after installation",
    "Help with monitoring, maintenance guidance, installation concerns and valid manufacturer-warranty coordination.",
  ],
];
const responsibility = [
  {
    phase: "Before installation",
    title: "Know what you are choosing.",
    items: [
      "Bills and roof conditions inform the recommendation",
      "Itemised scope and named equipment",
      "Clear assumptions, warranties and exclusions",
    ],
  },
  {
    phase: "During the project",
    title: "Know what is being done.",
    items: [
      "Planned mounting, cable routes and protection",
      "Installation, testing and commissioning",
      "Agreed documentation and activation coordination",
    ],
  },
  {
    phase: "After commissioning",
    title: "Know who to call.",
    items: [
      "Monitoring guidance and a clear handover",
      "One company contact for installation concerns",
      "Coordination of valid manufacturer claims where included",
    ],
  },
];
const selector = [
  [
    "residential",
    "home",
    "Home or villa",
    "Discuss your roof and household usage.",
  ],
  [
    "apartments",
    "building",
    "Apartment or shared property",
    "Review common loads, access and permissions.",
  ],
  [
    "commercial",
    "institution",
    "Business or institution",
    "Start with usage, operating hours and the site.",
  ],
  [
    "industrial",
    "factory",
    "Factory or warehouse",
    "Request a feasibility and service-scope review.",
  ],
  [
    "support",
    "check",
    "Existing system support",
    "Tell us what help your system needs.",
  ],
];
const engineering = [
  [
    "The roof",
    "Shadow, orientation, mounting, access and waterproofing considerations.",
  ],
  [
    "The electrical design",
    "Cable routes, inverter placement, earthing, and AC and DC protection.",
  ],
  [
    "The handover",
    "Commissioning checks, monitoring setup and practical system-care guidance.",
  ],
];
const steps = [
  ["Requirement review", "Your property, electricity usage and objectives."],
  [
    "Site survey & feasibility",
    "Roof conditions, access and site constraints.",
  ],
  ["Design & proposal", "System design, scope and commercial clarity."],
  ["Install & commission", "The agreed physical work, testing and handover."],
  [
    "Activation & support",
    "Applicable utility coordination and continued support.",
  ],
];
const answers = [
  [
    "What does Vishan Solar do?",
    "Vishan Solar is a Chennai rooftop-solar company that assesses, designs and installs systems, with one accountable team before, during and after commissioning. The agreed journey can include electricity-use review, survey, engineering, installation, applicable approval coordination, monitoring and post-installation support. The final proposal defines the work included for your property.",
  ],
  [
    "Where does Vishan Solar provide rooftop-solar services?",
    "Vishan Solar serves suitable rooftop-solar projects in Chennai and selected nearby areas. Share your location, property type and electricity requirement to confirm service availability. Site feasibility, project scope and any access or ownership requirements are reviewed before a final recommendation and project acceptance.",
  ],
  [
    "What does end-to-end rooftop-solar service include?",
    "End-to-end service brings assessment, design, proposal, installation, commissioning, agreed activation coordination and support into one customer journey. Vishan Solar remains your company contact throughout. Customers still provide required information and permissions, and the relevant authority decides approvals. Your proposal states the included tasks, responsibilities and exclusions.",
  ],
  [
    "How does Vishan Solar determine the appropriate system size?",
    "System sizing starts with electricity usage, sanctioned load and the usable rooftop. Vishan Solar reviews bills, consumption patterns, shadows, roof conditions and future needs before recommending capacity. Expected generation, cost and bill reduction are property-specific estimates, not universal results from a bill amount alone.",
  ],
  [
    "Why is a site survey needed?",
    "A site survey checks whether the roof and electrical arrangements suit the proposed system. It helps identify shadows, orientation, access, mounting and waterproofing considerations, structure and cable routes. These details inform design and scope, and can change a preliminary recommendation made from bills or photographs.",
  ],
  [
    "What is the difference between installation and grid activation?",
    "Installation is the physical system work and commissioning checks. Grid activation involves the applicable utility documentation, inspection and meter steps. Completing installation does not guarantee that utility activation is complete. The project schedule must distinguish these stages because external decisions and timelines remain with the relevant authority.",
  ],
  [
    "Does Vishan Solar assist with TANGEDCO or TNEB processes?",
    "Vishan Solar assists with the utility documentation and coordination included in the agreed proposal. TANGEDCO and TNEB are familiar local terms; the current distribution utility portal is operated by TNPDCL. Customers complete required consent and information steps. Vishan Solar is not a utility or government authority and cannot guarantee approval.",
  ],
  [
    "Does Vishan Solar assist with net-meter applications?",
    "Yes, net-meter application guidance and coordination can be included in the project scope. The proposal should make that inclusion clear. Customers supply the required documents and permissions, while the utility controls inspection, meter arrangements and acceptance. Neither the meter outcome nor its timing is guaranteed by Vishan Solar.",
  ],
  [
    "Is subsidy available for every rooftop-solar project?",
    "No. Subsidy eligibility depends on the consumer category, system and current scheme rules. PM Surya Ghar residential assistance does not apply to commercial and industrial connections. Confirm applicable requirements through the official scheme portal. Vishan Solar provides agreed guidance; the relevant authority determines eligibility and approval.",
  ],
  [
    "Does an on-grid solar system work during a power cut?",
    "A standard on-grid system shuts down when grid supply fails for anti-islanding safety. It does not automatically provide backup power. If backup matters to you, share the essential loads and required duration so the team can review whether a suitable separate or compatible backup solution is within scope.",
  ],
  [
    "What happens after installation?",
    "The journey continues with handover, monitoring guidance, applicable activation coordination and the support agreed in your proposal. You should understand how to observe system performance, arrange safe maintenance and raise a concern. Product and manufacturer-warranty terms vary, so keep the supplied documentation and contact Vishan Solar for the agreed support.",
  ],
  [
    "Who should I contact if the system has a problem?",
    "Contact Vishan Solar on +91 63855 47200 for support with a Vishan Solar installation. Explain the issue and any monitoring alert so the team can review the next step. Manufacturer claims and third-party action depend on applicable terms. Do not attempt unsafe roof access or electrical repairs yourself.",
  ],
  [
    "What information is needed for an initial consultation?",
    "Provide your name, phone number, property or enquiry type, Chennai location and approximate electricity usage or bill range. A short description of your objective or support concern is useful. You do not need to upload identity documents or banking details through the homepage form; the team will explain any later requirements.",
  ],
];
module.exports = {
  ownership,
  responsibility,
  selector,
  engineering,
  steps,
  answers,
};
