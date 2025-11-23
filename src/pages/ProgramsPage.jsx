import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Award, 
  Filter,
  Search,
  Star,
  Calendar,
  DollarSign,
  Globe,
  Laptop,
  Microscope,
  Calculator,
  Palette,
  Briefcase,
  Heart
} from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

const ProgramsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const programCategories = [
    { name: 'All', icon: BookOpen, color: 'primary' },
    { name: 'Technology', icon: Laptop, color: 'blue' },
    { name: 'Science', icon: Microscope, color: 'green' },
    { name: 'Business', icon: Briefcase, color: 'purple' },
    { name: 'Arts', icon: Palette, color: 'pink' },
    { name: 'Mathematics', icon: Calculator, color: 'orange' },
    { name: 'Medicine', icon: Heart, color: 'red' }
  ];

  const programLevels = ['All', 'Bachelor', 'Master', 'PhD', 'Certificate'];

  const programs = [
    {
      id: 1,
      title: "Computer Science & Engineering",
      category: "Technology",
      level: "Bachelor",
      duration: "4 years",
      students: "2,500+",
      rating: 4.9,
      price: "$45,000/year",
      description: "Comprehensive program covering software development, AI, machine learning, and computer systems.",
      features: ["AI & Machine Learning", "Software Engineering", "Data Structures", "Web Development"],
      universities: ["MIT", "Stanford", "Carnegie Mellon"],
      image: "/images/programs/computer-science.jpg"
    },
    {
      id: 2,
      title: "Business Administration (MBA)",
      category: "Business",
      level: "Master",
      duration: "2 years",
      students: "1,800+",
      rating: 4.8,
      price: "$65,000/year",
      description: "Advanced business program focusing on leadership, strategy, and global business practices.",
      features: ["Strategic Management", "Finance", "Marketing", "Leadership"],
      universities: ["Harvard", "Wharton", "Stanford"],
      image: "/images/programs/mba.jpg"
    },
    {
      id: 3,
      title: "Biomedical Engineering",
      category: "Science",
      level: "Bachelor",
      duration: "4 years",
      students: "1,200+",
      rating: 4.7,
      price: "$52,000/year",
      description: "Interdisciplinary program combining engineering principles with biological sciences.",
      features: ["Medical Devices", "Biomaterials", "Tissue Engineering", "Bioinformatics"],
      universities: ["Johns Hopkins", "MIT", "Duke"],
      image: "/images/programs/biomedical.jpg"
    },
    {
      id: 4,
      title: "Digital Art & Design",
      category: "Arts",
      level: "Bachelor",
      duration: "3 years",
      students: "800+",
      rating: 4.6,
      price: "$38,000/year",
      description: "Creative program focusing on digital media, graphic design, and interactive experiences.",
      features: ["Graphic Design", "3D Modeling", "UI/UX Design", "Animation"],
      universities: ["RISD", "CalArts", "Parsons"],
      image: "/images/programs/digital-art.jpg"
    },
    {
      id: 5,
      title: "Data Science & Analytics",
      category: "Technology",
      level: "Master",
      duration: "2 years",
      students: "1,500+",
      rating: 4.8,
      price: "$55,000/year",
      description: "Advanced program in data analysis, machine learning, and statistical modeling.",
      features: ["Machine Learning", "Statistical Analysis", "Big Data", "Data Visualization"],
      universities: ["Berkeley", "CMU", "NYU"],
      image: "/images/programs/data-science.jpg"
    },
    {
      id: 6,
      title: "Medicine (MD)",
      category: "Medicine",
      level: "PhD",
      duration: "6 years",
      students: "600+",
      rating: 4.9,
      price: "$75,000/year",
      description: "Comprehensive medical program preparing students for clinical practice and research.",
      features: ["Clinical Medicine", "Research", "Surgery", "Patient Care"],
      universities: ["Harvard Medical", "Johns Hopkins", "UCSF"],
      image: "/images/programs/medicine.jpg"
    },
    {
      id: 7,
      title: "Applied Mathematics",
      category: "Mathematics",
      level: "Bachelor",
      duration: "4 years",
      students: "900+",
      rating: 4.5,
      price: "$42,000/year",
      description: "Mathematical program with applications in science, engineering, and finance.",
      features: ["Calculus", "Statistics", "Mathematical Modeling", "Numerical Analysis"],
      universities: ["MIT", "Caltech", "Princeton"],
      image: "/images/programs/mathematics.jpg"
    },
    {
      id: 8,
      title: "International Business",
      category: "Business",
      level: "Bachelor",
      duration: "4 years",
      students: "1,100+",
      rating: 4.4,
      price: "$48,000/year",
      description: "Global business program focusing on international markets and cross-cultural management.",
      features: ["Global Markets", "International Law", "Cross-Cultural Management", "Trade"],
      universities: ["Georgetown", "NYU", "USC"],
      image: "/images/programs/international-business.jpg"
    }
  ];

  const filteredPrograms = programs.filter(program => {
    const matchesCategory = selectedCategory === 'All' || program.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || program.level === selectedLevel;
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="pt-20 pb-16 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Explore Academic Programs
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Find Your Perfect
              <span className="block text-accent-400">Academic Program</span>
            </h1>
            
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Discover world-class academic programs from top universities. 
              Choose from hundreds of courses across multiple disciplines and start your journey to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-2xl p-6">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search programs, skills, or universities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {programCategories.map((category) => (
                  <motion.button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category.name
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <category.icon className="h-4 w-4" />
                    <span>{category.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Level Filters */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Level</h3>
                <div className="flex space-x-2">
                  {programLevels.map((level) => (
                    <motion.button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                        selectedLevel === level
                          ? 'bg-secondary-500 text-white'
                          : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {level}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="text-sm text-slate-600">
                <span className="font-semibold">{filteredPrograms.length}</span> programs found
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {filteredPrograms.map((program) => (
              <motion.div
                key={program.id}
                className="card group cursor-pointer overflow-hidden"
                variants={cardVariants}
                whileHover={{ y: -8 }}
              >
                {/* Program Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{program.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {program.level}
                  </div>
                </div>

                {/* Program Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-heading font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-2">
                      {program.description}
                    </p>
                  </div>

                  {/* Program Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary-500" />
                      <span className="text-slate-600">{program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-secondary-500" />
                      <span className="text-slate-600">{program.students}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2 mb-4">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="text-lg font-bold text-slate-800">{program.price}</span>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Key Features</h4>
                    <div className="flex flex-wrap gap-1">
                      {program.features.slice(0, 3).map((feature, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                      {program.features.length > 3 && (
                        <span className="text-xs text-slate-500 px-2 py-1">
                          +{program.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Universities */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Available at</h4>
                    <div className="flex items-center space-x-2">
                      <Globe className="h-4 w-4 text-accent-500" />
                      <span className="text-sm text-slate-600">
                        {program.universities.join(', ')}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <motion.button
                      className="flex-1 btn-primary"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Learn More
                    </motion.button>
                    <motion.button
                      className="px-4 py-2 border border-slate-300 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Award className="h-4 w-4 text-slate-600" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No Results */}
          {filteredPrograms.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <BookOpen className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">No programs found</h3>
              <p className="text-slate-600 mb-4">
                Try adjusting your search criteria or browse all programs.
              </p>
              <motion.button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedLevel('All');
                  setSearchTerm('');
                }}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear Filters
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
};

export default ProgramsPage;
