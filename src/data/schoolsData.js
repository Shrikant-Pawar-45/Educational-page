export const schoolsData = [
  {
    id: 1,
    name: "Harvard University",
    type: "University",
    location: "Cambridge, MA",
    description: "World-renowned private research university with exceptional academic programs.",
    logo: "/images/schools/harvard.jpg",
    rating: 4.9,
    students: "23,000+",
    programs: [
      "Computer Science",
      "Business Administration", 
      "Medicine",
      "Law",
      "Engineering"
    ],
    tuition: "$54,000/year",
    established: 1636,
    website: "https://harvard.edu"
  },
  {
    id: 2,
    name: "Stanford University",
    type: "University",
    location: "Stanford, CA",
    description: "Leading research university known for innovation and entrepreneurship.",
    logo: "/images/schools/stanford.jpg",
    rating: 4.8,
    students: "17,000+",
    programs: [
      "Computer Science",
      "Engineering",
      "Business",
      "Medicine",
      "Design"
    ],
    tuition: "$56,000/year",
    established: 1885,
    website: "https://stanford.edu"
  },
  {
    id: 3,
    name: "MIT",
    type: "Institute",
    location: "Cambridge, MA",
    description: "Premier technological institute focusing on science and engineering.",
    logo: "/images/schools/mit.jpg",
    rating: 4.9,
    students: "11,000+",
    programs: [
      "Computer Science",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Physics",
      "Mathematics"
    ],
    tuition: "$53,000/year",
    established: 1861,
    website: "https://mit.edu"
  },
  {
    id: 4,
    name: "Oxford University",
    type: "University",
    location: "Oxford, UK",
    description: "Historic university with centuries of academic excellence.",
    logo: "/images/schools/oxford.jpg",
    rating: 4.8,
    students: "24,000+",
    programs: [
      "Philosophy",
      "Literature",
      "Medicine",
      "Law",
      "History"
    ],
    tuition: "$45,000/year",
    established: 1096,
    website: "https://ox.ac.uk"
  },
  {
    id: 5,
    name: "Carnegie Mellon",
    type: "University",
    location: "Pittsburgh, PA",
    description: "Top-tier university renowned for computer science and engineering.",
    logo: "/images/schools/cmu.jpg",
    rating: 4.7,
    students: "14,000+",
    programs: [
      "Computer Science",
      "Robotics",
      "Engineering",
      "Business",
      "Fine Arts"
    ],
    tuition: "$58,000/year",
    established: 1900,
    website: "https://cmu.edu"
  },
  {
    id: 6,
    name: "UC Berkeley",
    type: "University",
    location: "Berkeley, CA",
    description: "Public research university with outstanding academic programs.",
    logo: "/images/schools/berkeley.jpg",
    rating: 4.6,
    students: "45,000+",
    programs: [
      "Computer Science",
      "Engineering",
      "Business",
      "Public Policy",
      "Environmental Science"
    ],
    tuition: "$44,000/year",
    established: 1868,
    website: "https://berkeley.edu"
  }
];

export const getSchoolById = (id) => {
  return schoolsData.find(school => school.id === id);
};

export const getSchoolsByType = (type) => {
  return schoolsData.filter(school => school.type === type);
};

export const searchSchools = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return schoolsData.filter(school => 
    school.name.toLowerCase().includes(lowercaseQuery) ||
    school.location.toLowerCase().includes(lowercaseQuery) ||
    school.programs.some(program => program.toLowerCase().includes(lowercaseQuery))
  );
};
