const contact = {
  name: "Vishan Solar",
  phone: "+916385547200",
  displayPhone: "+91 63855 47200",
  whatsapp: "https://wa.me/916385547200",
  email: "admin@vishansolar.com",
  location: "Chennai, Tamil Nadu, India",
  origin: "https://www.vishansolar.com",
};
// Enter published internal paths or full https:// ICP subdomain URLs here.
// Unpublished categories go to the consultation form with the category selected.
const icpDestinations = {
  residential: "/residential/",
  apartments: "/?property=apartments#contact",
  commercial: "/?property=commercial#contact",
  industrial: "/?property=industrial#contact",
  institutional: "/?property=institutional#contact",
};
const categories = [
  {
    id: "residential",
    icon: "home",
    title: "Home Solar",
    label: "Homes & villas",
    status: "Residential solar",
    description:
      "Bring long-term electricity costs down with a system sized for your home, roof and everyday usage.",
    detail:
      "Bill analysis, site survey, installation and applicable subsidy guidance.",
    cta: "Explore Home Solar",
  },
  {
    id: "apartments",
    icon: "building",
    title: "Apartment & Community Solar",
    label: "Apartment associations",
    status: "Discuss feasibility",
    description:
      "Evaluate solar for common-area lighting, pumps, lifts and shared facilities.",
    detail:
      "Start with common-meter usage, roof access and association requirements.",
    cta: "Discuss Community Solar",
  },
  {
    id: "commercial",
    icon: "shop",
    title: "Commercial Solar",
    label: "Shops, offices & businesses",
    status: "Discuss feasibility",
    description:
      "Explore better control over operating electricity costs, especially during daytime hours.",
    detail:
      "For shops, offices, clinics, schools and other commercial establishments.",
    cta: "Explore a Business Enquiry",
  },
  {
    id: "industrial",
    icon: "factory",
    title: "Industrial Solar",
    label: "Factories & warehouses",
    status: "Discuss feasibility",
    description:
      "Assess your rooftop against energy demand, structural conditions and operational needs.",
    detail:
      "Share your load profile and safety requirements for an initial scope review.",
    cta: "Discuss Industrial Solar",
  },
  {
    id: "institutional",
    icon: "institution",
    title: "Institutional Solar",
    label: "Institutions & organisations",
    status: "Discuss feasibility",
    description:
      "Evaluate suitable rooftops for educational, healthcare, charitable and other institutions.",
    detail:
      "Begin with consumption, property permissions and project objectives.",
    cta: "Discuss Institutional Solar",
  },
];
const propertyOptions = [
  ["residential", "Home or villa"],
  ["apartments", "Apartment association/community"],
  ["shop", "Shop or office"],
  ["commercial", "Commercial establishment"],
  ["industrial", "Factory or warehouse"],
  ["institutional", "Institution"],
  ["support", "Existing customer/support"],
  ["other", "Other"],
];
const billRanges = [
  "Below ₹2,000",
  "₹2,000 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹20,000",
  "Above ₹20,000",
];
const serviceAreas = [
  "Anna Nagar",
  "Adyar",
  "Velachery",
  "Porur",
  "Tambaram",
  "Medavakkam",
  "OMR",
  "ECR",
  "Perungudi",
  "Sholinganallur",
  "Chromepet",
];
const services = [
  [
    "Consultation & bill analysis",
    "Understand electricity usage, sanctioned load, goals and budget.",
  ],
  [
    "Site survey & feasibility",
    "Review roof space, shadows, access, structure and cable routes.",
  ],
  [
    "Engineering & system design",
    "Plan capacity, layout, protection and the electrical approach.",
  ],
  [
    "Equipment & proposal",
    "Set out components, specifications, assumptions and exclusions.",
  ],
  [
    "Installation & electrical work",
    "Coordinate mounting, wiring, earthing and protection work.",
  ],
  [
    "Testing & commissioning",
    "Check the installation and explain the system at handover.",
  ],
  [
    "Applicable subsidy guidance",
    "Help eligible customers understand documentation and scheme steps.",
  ],
  [
    "Utility & net-meter coordination",
    "Assist with TANGEDCO/TNEB documentation and applicable meter steps.",
  ],
  [
    "Monitoring & performance support",
    "Set up monitoring and help you understand system performance.",
  ],
  [
    "Maintenance & warranty coordination",
    "Explain care requirements and coordinate manufacturer claims where applicable.",
  ],
];
const processSteps = [
  [
    "Understand the requirement",
    "Review your bills, property type, sanctioned load, roof, goals and budget.",
  ],
  [
    "Survey and design",
    "Assess orientation, shadows, structure, safety and cable routing before sizing.",
  ],
  [
    "Present a clear proposal",
    "Review components, generation assumptions, cost, warranties and exclusions.",
  ],
  [
    "Install and commission",
    "Complete agreed structural, electrical, protection, testing and handover work.",
  ],
  [
    "Coordinate activation and support",
    "Assist with applicable approvals, net-meter steps, monitoring and service enquiries.",
  ],
];
const trustPoints = [
  [
    "Usage-led recommendations",
    "Your bills and roof guide the design, rather than a one-size-fits-all package.",
  ],
  [
    "A proposal you can examine",
    "Review itemised scope, named equipment, warranty terms and exclusions before deciding.",
  ],
  [
    "Safety in the details",
    "Roof conditions, earthing, electrical protection and commissioning checks form part of project planning.",
  ],
  [
    "A clear handover",
    "Understand monitoring, system care, documentation and who to contact afterwards.",
  ],
];
// Add only owner-verified projects with permission to publish. No illustrative images here.
// { title, category, area, capacity, objective, engineering, status, image, alt, width, height }
const projects = [];
const socialLinks = [];
const faqs = [
  [
    "What types of properties does Vishan Solar serve?",
    "Vishan Solar provides residential rooftop solar in Chennai. Apartment associations, businesses, industries and institutions can enquire for a feasibility and scope review. Project acceptance depends on the property, technical requirements and available service scope.",
  ],
  [
    "How is the appropriate system size determined?",
    "We review electricity bills, consumption patterns, sanctioned load, usable roof area, shading and future loads. Final design, cost, generation, savings and payback require a property-specific assessment.",
  ],
  [
    "Is a site survey required?",
    "Yes. A survey helps assess roof conditions, structure, shadow, access, orientation and electrical routes before finalising the design and proposal.",
  ],
  [
    "Does Vishan Solar handle installation?",
    "Yes. Vishan Solar coordinates system design, equipment recommendations, installation, electrical and safety work, testing and commissioning within the agreed project scope.",
  ],
  [
    "Do you assist with TANGEDCO/TNEB and net-meter requirements?",
    "We assist with applicable documentation and coordination with the electricity distribution utility, currently TNPDCL. Customers must complete required identity, ownership, banking and consent steps. Approvals and meter arrangements remain subject to the relevant authority.",
  ],
  [
    "Is government subsidy available for every project?",
    "No. PM Surya Ghar residential assistance has consumer-category, system and scheme conditions. Eligible community common facilities may have separate conditions. Eligibility and scheme rules can change; confirm the current rules through the official portal before committing.",
  ],
  [
    "Can commercial and industrial properties receive the residential subsidy?",
    "Commercial and industrial connections do not qualify for the residential consumer subsidy under PM Surya Ghar. Evaluate these projects on their own consumption, tariff and economics.",
  ],
  [
    "Does an on-grid system work during a power cut?",
    "A standard grid-connected system shuts down when the grid fails for anti-islanding safety. Backup requires a specifically designed compatible system and equipment.",
  ],
  [
    "How long does physical installation take?",
    "The installation schedule depends on capacity, roof work, access, equipment readiness and safety requirements. We discuss a project-specific schedule in the proposal.",
  ],
  [
    "How long do approvals and net-meter steps take?",
    "Timelines depend on documentation, inspections and the relevant authority. Vishan Solar coordinates the agreed steps but cannot guarantee government or utility timelines.",
  ],
  [
    "What warranties are included?",
    "Manufacturer warranties vary by product and model. Your proposal should state the applicable equipment and workmanship coverage, exclusions and claim process. Vishan Solar coordinates manufacturer claims where included.",
  ],
  [
    "Who provides support after commissioning?",
    "Vishan Solar remains your point of contact for monitoring guidance, installation enquiries and agreed warranty coordination. Exact service and maintenance inclusions are set out in your proposal.",
  ],
  [
    "Do you offer hybrid or battery-backed systems?",
    "Tell us which loads need backup and for how long. We will review whether an appropriate solution is within our available scope before making a recommendation; battery backup is not included in a standard on-grid proposal.",
  ],
  [
    "How can I request a consultation?",
    "Complete the enquiry form with your property type, Chennai location and approximate monthly bill, or call or WhatsApp +91 63855 47200. Existing customers can select the support option.",
  ],
];
const events = {
  consultation: "consultation_cta_click",
  formStart: "form_start",
  lead: "generate_lead",
  phone: "phone_click",
  whatsapp: "whatsapp_click",
  category: "customer_category_select",
  residential: "residential_offer_click",
  project: "project_view",
  process: "process_view",
};
// Dated scheme status, verified on the official portal. Update or set to null when slots reopen.
const schemeNotice = {
  date: "21 December 2026",
  text: "New PM Surya Ghar applications are temporarily paused on the national portal while MNRE clears inactive applications. Slots will reopen in batches, and the scheme currently runs to 31 March 2027. Your free report and site plan do not need to wait. We will help you apply when slots reopen.",
  source: "https://pmsuryaghar.gov.in/",
};
module.exports = {
  schemeNotice,
  contact,
  icpDestinations,
  categories,
  propertyOptions,
  billRanges,
  serviceAreas,
  services,
  processSteps,
  trustPoints,
  projects,
  socialLinks,
  faqs,
  events,
};
