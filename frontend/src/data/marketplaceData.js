export const SERVICE_CATEGORIES = [
  {
    name: "Plumbing",
    description: "Pipes, leaks & fixtures",
    image: "/images/service-plumbing.jpg",
  },
  {
    name: "Electrical",
    description: "Wiring, repairs & installs",
    image: "/images/service-electrical.jpg",
  },
  {
    name: "Repair & Renovation",
    description: "Walls, ceilings & more",
    image: "/images/service-renovation.jpg",
  },
  {
    name: "Appliance Repairs",
    description: "AC, washers & more",
    image: "/images/service-appliance.jpg",
  },
];

export const FEATURED_PROVIDERS = [
  {
    id: "ramesh-karki",
    name: "Ramesh Karki",
    initials: "RK",
    trade: "Plumber",
    area: "Ward 10, Baneshwor",
    rating: 4.9,
    reviewCount: 42,
    completedJobs: 68,
    experience: "6 years",
    onTime: "94%",
    labourRate: 650,
    visitFee: 350,
    bio: "I repair everyday plumbing problems across Baneshwor. Clear estimates, tidy work and no surprise extras.",
    skills: [
      "Leak repairs",
      "Tap installation",
      "Drain clearing",
      "Water tanks",
    ],
    recentWork: [
      {
        title: "Sink repair · Ward 10",
        image: "/images/service-plumbing.jpg",
      },
      {
        title: "Tap fitting · Ward 31",
        image: "/images/hero-plumber.jpg",
      },
    ],
    reviews: [
      {
        author: "Anita Maharjan",
        rating: "5.0",
        comment:
          "Arrived on time, explained the leak and left the kitchen clean. The final cost matched his quote.",
        job: "Completed tap repair · 28 Sep 2026",
      },
    ],
    availableSlots: ["10 AM–12 PM", "2 PM–5 PM"],
  },
  {
    id: "suman-tamang",
    name: "Suman Tamang",
    initials: "ST",
    trade: "Plumber & Pipe Fitter",
    area: "Ward 31, Shantinagar",
    rating: 4.8,
    reviewCount: 31,
    completedJobs: 51,
    experience: "5 years",
    onTime: "91%",
    labourRate: 700,
    visitFee: 300,
    bio: "Specializing in residential plumbing, bathroom fixtures, and emergency leak detection across Kathmandu.",
    skills: ["Pipe fitting", "Leak repairs", "Bathroom fixtures", "Pump repair"],
    recentWork: [
      {
        title: "Pipe replacement · Ward 31",
        image: "/images/service-plumbing.jpg",
      },
      {
        title: "Kitchen sink fit · Ward 10",
        image: "/images/hero-plumber.jpg",
      },
    ],
    reviews: [
      {
        author: "Bikash Shrestha",
        rating: "4.8",
        comment:
          "Quick response and very clear about parts cost before starting work.",
        job: "Completed pipe repair · 15 Sep 2026",
      },
    ],
    availableSlots: ["9 AM–11 AM", "1 PM–4 PM"],
  },
];

export const SAMPLE_JOB = {
  id: "SP-1042",
  category: "Plumbing",
  title: "Fix kitchen sink leak",
  description:
    "Water leaks from the pipe under my kitchen sink when the tap runs. Please replace the joint and check the drain.",
  area: "Ward 10 · New Baneshwor",
  visit: "Tue, 6 Oct · 10:00 AM–12:00 PM",
  budget: "Rs 1,000–2,000",
  postedAt: "3 Oct, 9:20 AM",
  quotesCloseAt: "4 Oct, 6:00 PM",
  customer: "Maya Shrestha",
  distance: "0.8 km away · 2 photos",
  latestUpdate: {
    time: "10:05 AM",
    text: '"I\'ve checked the leak. Replacing the PVC joint now; the quoted price stays the same."',
    meta: "Work started · Tue, 6 Oct",
  },
  quotes: [
    {
      id: "q1",
      providerId: "ramesh-karki",
      providerName: "Ramesh Karki",
      initials: "RK",
      rating: 4.9,
      completedJobs: 68,
      labour: 900,
      parts: 350,
      visitFee: 200,
      total: 1450,
      scope: "Replace leaking joint, seal & test drain; clean up.",
      visit: "10 AM–12 PM",
      guarantee: "7 days",
    },
    {
      id: "q2",
      providerId: "suman-tamang",
      providerName: "Suman Tamang",
      initials: "ST",
      rating: 4.8,
      completedJobs: 51,
      labour: 1100,
      parts: 350,
      visitFee: 200,
      total: 1650,
      scope: "Replace leaking joint, seal & test drain; clean up.",
      visit: "10 AM–12 PM",
      guarantee: "7 days",
    },
  ],
};

export const INCOMING_REQUESTS = [
  {
    id: "SP-1042",
    age: "New · 15 min ago",
    title: "Fix kitchen sink leak",
    customer: "Maya Shrestha",
    ward: "Ward 10",
    distance: "0.8 km away · 2 photos",
    visit: "Tue, 6 Oct · 10 AM–12 PM",
    budget: "Rs 1,000–2,000",
    image: "/images/service-plumbing.jpg",
    status: "new",
    primary: true,
  },
  {
    id: "SP-1048",
    age: "New · 1 hour ago",
    title: "Replace water tank valve",
    customer: "Bikash Shrestha",
    ward: "Ward 31, Shantinagar",
    distance: "1.6 km away",
    visit: "Wed, 7 Oct",
    budget: "Rs 2,000–3,500",
    image: null,
    status: "new",
    primary: false,
  },
];
