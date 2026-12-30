 export const history = [
  {
    date: "January 8, 2013",
    title: "The vision takes shape",
    description: "Pastor Rodrick L. Beard shared the church's name with the founding members, carrying forward a vision he had received years earlier in Alabama. The group completed the legal and administrative steps and began looking for a permanent place to worship.",
  },
  {
    date: "During the search",
    title: "Serving before settling",
    description: "Without a permanent building, the church put its faith into action. Members distributed hundreds of lunches, clothing and toiletries to unhoused neighbors, blankets to unhoused veterans and families, clothing to a women's shelter, coats and lunches to elementary schoolchildren, and Thanksgiving meal baskets.",
  },
  {
    date: "The upper room",
    title: "Faith finds a gathering place",
    description: "A young man offered the upper room of his auto garage, allowing the congregation to begin Tuesday evening Bible study while continuing its search for a church home.",
  },
  {
    date: "A home at last",
    title: "The doors begin to open",
    description: "After years of searching, Pastor Beard spotted a building. The congregation arranged a visit and received the keys that very same day.",
  },
  {
    date: "September 2017",
    title: "Our doors open",
    description: "Lighthouse Refuge Christian Church opened its doors for worship in its building, which dates to 1850. The congregation continues to give thanks for God's goodness, love and faithfulness.",
  },
];

export const pastor = {
  name: "Pastor Rodrick L. Beard",
  role: "Pastor of Lighthouse Refuge Christian Church",
  description: "Pastor Beard helped establish Lighthouse Refuge Christian Church in 2013, sharing a vision of a faith community that would serve others while seeking a permanent place to worship. The church's early outreach and Bible studies laid the foundation for the congregation that opened its doors in September 2017.",
  // Add the approved personal biography and Mrs. Beard's profile when supplied.
};

export const church = {
    name: "Lighthouse Refuge Christian Church",
    address: "1919 New Hope Church Road, Monroe, GA 30656",
    mailing: "PO Box 423, Bethlehem, GA 30620",
    phone: "(770) 267-5722",
    email: "lighthouserefuge@gmail.com",
    facebook: "https://www.facebook.com/LighthouseRefugeCC/",
    directions:
        "https://www.google.com/maps/search/?api=1&query=1919+New+Hope+Church+Road+Monroe+GA+30656",
    conference: "1 (681) 999-0207",
    access: "805097",
};

export const weeklyMinistries = [
  {
    id: "bible-study",
    title: "Bible Study",
    day: "Tuesday",
    time: "7:00 PM",
    description: "Explore Scripture together and grow in your understanding of God's Word.",
    existingZoom: true,
  },
  {
    id: "discipleship-class",
    title: "Discipleship Class",
    day: "Wednesday",
    time: "7:00 PM",
    description: "Explore what it means to follow Christ in everyday life.",
    // Confirm whether Wednesday uses the same Zoom meeting as Tuesday/Thursday.
    existingZoom: false,
  },
  {
    id: "youth-connect",
    title: "The Youth Connect",
    day: "Thursday",
    time: "7:00 PM",
    description: "A space for young people to connect, explore faith and grow together.",
    existingZoom: true,
  },
];

export const ministryGroups = [
  {
    title: "Serving others",
    items: [
      { title: "Community Outreach", description: "Put faith into action by serving neighbors and supporting community needs.", action: "Ask how to serve", href: "#contact" },
      { title: "Missions", description: "Learn how Lighthouse Refuge shares the love of Christ beyond its walls.", action: "Ask about missions", href: "#contact" },
    ],
  },
  {
    title: "Strengthening families",
    items: [
      { title: "Premarital Counseling", description: "Connect with the church to learn about guidance for couples preparing for marriage.", action: "Ask about premarital counseling", href: "#contact" },
      { title: "Marital Counseling", description: "Reach out to the church for information about support for married couples.", action: "Ask about marital counseling", href: "#contact" },
    ],
  },
];

export const anniversary = {
  title: "Church Anniversary",
  recurrence: "Third Sunday of September",
  description: "Join us in celebrating God's faithfulness, remembering the church's journey and giving thanks for the years of worship, fellowship and service.",
};


export const gatherings = [
 {
  day: "Sunday",
  time: "10:00 AM",
  title: "Sunday worship",
  description:
    "Gather with us for worship, preaching and fellowship. Communion is observed on the first Sunday.",
  call: false,
  zoom: false,
  inPerson: true,
  expectations: [
    "A welcoming church community",
    "Biblical teaching and preaching",
    "Praise and worship",
    "Christian fellowship",
  ],
  location: {
    address: "1919 New Hope Church Road",
    city: "Monroe, GA 30656",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=1919+New+Hope+Church+Road+Monroe+GA+30656",
  },
},
  {
    day: "Tuesday",
    time: "7:00 PM",
    title: "Bible study",
    description:
      "Explore Scripture together through Zoom or by phone.",
    call: true,
    zoom: true,
  },
  {
    day: "Thursday",
    time: "7:00 PM",
    title: "Young adult connect",
    description:
      "For ages 18–30, explore Scripture and grow in faith together.",
    call: true,
    zoom: true,
  },
];

export const zoom = {
  meetingId: "416 513 7086",
  passcode: "2Fv06C",
  url: "https://us04web.zoom.us/j/4165137086?pwd=S1VReXRDVWlteEhiWnVMOXNrTjNJUT09",
  phone: "(416) 513-7086",
  phoneHref: "tel:+14165137086",
};

export const refuge = {
  title: "What REFUGE means to us.",

  eyebrow: "More than a name. A way of life.",

  acronym:
    "Relationships Exemplify Fellowship Under God’s Empowerment",

  description:
    "A community where relationships are strengthened, fellowship is encouraged and lives are empowered through the love of God.",

  letters: [
    { letter: "R", word: "Relationships" },
    { letter: "E", word: "Exemplify" },
    { letter: "F", word: "Fellowship" },
    { letter: "U", word: "Under" },
    { letter: "G", word: "God’s" },
    { letter: "E", word: "Empowerment" },
  ],

  tagline:
    "A Place of Light. A Refuge of Hope. A Family in Christ.",
};

export function buildGatherings(existing, church) {
  const sunday = existing.find(g => g.day.toLowerCase() === "sunday") ?? {};
  return [
    {
      day: "Sunday",
      time: "10:00 AM",
      title: "Sunday worship",
      description: "Gather with us for worship, preaching and fellowship. Communion is observed on the first Sunday.",
      expectations: ["A welcoming church community", "Biblical teaching and preaching", "Praise and worship", "Christian fellowship"],
      location: {
        address: church.address.split(",")[0],
        city: church.address.split(",").slice(1).join(",").trim(),
        directionsUrl: church.directions,
      },
      ...sunday,
      id: "sunday-worship",
      inPerson: true,
    },
    ...weeklyMinistries.map(m => ({
      ...existing.find(g => g.day.toLowerCase() === m.day.toLowerCase()),
      ...m,
      inPerson: false,
      virtual: true,
      zoom: m.existingZoom,
      call: m.existingZoom,
    })),
    ...existing.filter(g => !["sunday", "tuesday", "wednesday", "thursday"].includes(g.day.toLowerCase())).map((g, i) => ({...g, id: g.id ?? "additional-" + i})),
  ];
}

// Set autoOpenWelcome to true only if the church wants a delayed welcome dialog.
export const sitePreferences = { autoOpenWelcome: false, welcomeDelayMs: 8000 };
