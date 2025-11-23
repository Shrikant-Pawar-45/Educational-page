export const topInstitutesData = [
  {
    id: 1,
    name: "Massachusetts Institute of Technology",
    shortName: "MIT",
    category: "Technology",
    location: "Cambridge, Massachusetts",
    description: "World's leading institute for technology and innovation research.",
    logo: "/images/institutes/mit-logo.jpg",
    cover: "/images/institutes/mit-cover.jpg",
    ranking: 1,
    specialties: [
      "Artificial Intelligence",
      "Robotics", 
      "Computer Science",
      "Engineering",
      "Physics"
    ],
    stats: {
      students: "11,934",
      faculty: "3,000+",
      researchBudget: "$800M",
      nobelPrizes: 97
    },
    achievements: [
      "Top ranked engineering school globally",
      "97 Nobel Prize winners",
      "Leading AI and robotics research",
      "Highest startup creation rate"
    ]
  },
  {
    id: 2,
    name: "Stanford University",
    shortName: "Stanford",
    category: "Research University",
    location: "Stanford, California",
    description: "Premier research university driving Silicon Valley innovation.",
    logo: "/images/institutes/stanford-logo.jpg",
    cover: "/images/institutes/stanford-cover.jpg",
    ranking: 2,
    specialties: [
      "Computer Science",
      "Entrepreneurship",
      "Medicine",
      "Business",
      "Engineering"
    ],
    stats: {
      students: "17,249",
      faculty: "2,240",
      researchBudget: "$1.2B",
      nobelPrizes: 84
    },
    achievements: [
      "Birthplace of Silicon Valley",
      "84 Nobel Prize winners", 
      "Highest venture capital funding",
      "Top entrepreneurship programs"
    ]
  },
  {
    id: 3,
    name: "Harvard University",
    shortName: "Harvard",
    category: "Ivy League",
    location: "Cambridge, Massachusetts",
    description: "America's oldest and most prestigious higher education institution.",
    logo: "/images/institutes/harvard-logo.jpg",
    cover: "/images/institutes/harvard-cover.jpg",
    ranking: 3,
    specialties: [
      "Medicine",
      "Law",
      "Business",
      "Liberal Arts",
      "Public Policy"
    ],
    stats: {
      students: "23,731",
      faculty: "2,400",
      researchBudget: "$900M",
      nobelPrizes: 161
    },
    achievements: [
      "Oldest university in the US",
      "161 Nobel Prize winners",
      "Largest academic library system",
      "Most US Presidents as alumni"
    ]
  },
  {
    id: 4,
    name: "California Institute of Technology",
    shortName: "Caltech",
    category: "Science & Technology",
    location: "Pasadena, California",
    description: "Elite science and engineering institute with cutting-edge research.",
    logo: "/images/institutes/caltech-logo.jpg",
    cover: "/images/institutes/caltech-cover.jpg",
    ranking: 4,
    specialties: [
      "Physics",
      "Chemistry",
      "Astronomy",
      "Engineering",
      "Mathematics"
    ],
    stats: {
      students: "2,397",
      faculty: "300",
      researchBudget: "$400M",
      nobelPrizes: 76
    },
    achievements: [
      "Manages NASA's JPL",
      "76 Nobel Prize winners",
      "Highest faculty-to-student ratio",
      "Leading space exploration research"
    ]
  },
  {
    id: 5,
    name: "University of Oxford",
    shortName: "Oxford",
    category: "Ancient University",
    location: "Oxford, England",
    description: "World's oldest English-speaking university with 900+ years of excellence.",
    logo: "/images/institutes/oxford-logo.jpg",
    cover: "/images/institutes/oxford-cover.jpg",
    ranking: 5,
    specialties: [
      "Philosophy",
      "Literature",
      "Medicine",
      "History",
      "Politics"
    ],
    stats: {
      students: "24,515",
      faculty: "7,000",
      researchBudget: "$600M",
      nobelPrizes: 72
    },
    achievements: [
      "Oldest English-speaking university",
      "72 Nobel Prize winners",
      "28 UK Prime Ministers as alumni",
      "Leading humanities research"
    ]
  },
  {
    id: 6,
    name: "University of Cambridge",
    shortName: "Cambridge",
    category: "Ancient University", 
    location: "Cambridge, England",
    description: "Historic university renowned for scientific breakthroughs and academic excellence.",
    logo: "/images/institutes/cambridge-logo.jpg",
    cover: "/images/institutes/cambridge-cover.jpg",
    ranking: 6,
    specialties: [
      "Mathematics",
      "Physics",
      "Engineering",
      "Medicine",
      "Natural Sciences"
    ],
    stats: {
      students: "24,450",
      faculty: "6,000",
      researchBudget: "$550M",
      nobelPrizes: 121
    },
    achievements: [
      "Second-oldest English university",
      "121 Nobel Prize winners",
      "Birthplace of modern physics",
      "Leading scientific research"
    ]
  }
];

export const getInstituteById = (id) => {
  return topInstitutesData.find(institute => institute.id === id);
};

export const getInstitutesByCategory = (category) => {
  return topInstitutesData.filter(institute => institute.category === category);
};

export const getTopRankedInstitutes = (limit = 3) => {
  return topInstitutesData
    .sort((a, b) => a.ranking - b.ranking)
    .slice(0, limit);
};
