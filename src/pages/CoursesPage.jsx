import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Clock, 
  Brain,
  Cpu,
  Bot,
  Atom,
  ChevronDown,
  Award
} from 'lucide-react';

const CoursesPage = () => {
  const [activeCategory, setActiveCategory] = React.useState(null);
  const [flippedCards, setFlippedCards] = React.useState(new Set());

  const courseCategories = [
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      icon: Brain,
      description: 'Master the fundamentals and advanced concepts of AI',
      color: 'from-accent-600 to-secondary-600',
      courses: [
        {
          id: 'ai-1',
          title: 'Introduction to AI',
          level: 'Beginner',
          duration: '12 weeks',
          students: '2,500+',
          rating: 4.8,
          description: 'Learn the fundamentals of artificial intelligence, including search algorithms, knowledge representation, and basic machine learning concepts.',
          prerequisites: 'Basic programming knowledge',
          skills: ['Python', 'Problem Solving', 'Algorithm Design'],
          instructor: 'Dr. Sarah Chen'
        },
        {
          id: 'ai-2',
          title: 'Advanced AI Systems',
          level: 'Advanced',
          duration: '16 weeks',
          students: '1,200+',
          rating: 4.8,
          description: 'Deep dive into advanced AI systems, neural networks, and cutting-edge research in artificial intelligence.',
          prerequisites: 'Introduction to AI, Linear Algebra',
          skills: ['TensorFlow', 'PyTorch', 'Research Methods'],
          instructor: 'Prof. Michael Rodriguez'
        },
        {
          id: 'ai-3',
          title: 'AI Ethics & Philosophy',
          level: 'Intermediate',
          duration: '8 weeks',
          students: '1,800+',
          rating: 4.7,
          description: 'Explore the ethical implications of AI, bias in algorithms, and the philosophical questions surrounding artificial intelligence.',
          prerequisites: 'Introduction to AI',
          skills: ['Critical Thinking', 'Ethics', 'Policy Analysis'],
          instructor: 'Dr. Emma Thompson'
        }
      ]
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      icon: Cpu,
      description: 'Deep dive into machine learning algorithms and applications',
      color: 'from-secondary-600 to-accent-500',
      courses: [
        {
          id: 'ml-1',
          title: 'Machine Learning Fundamentals',
          level: 'Beginner',
          duration: '14 weeks',
          students: '3,200+',
          rating: 4.9,
          description: 'Comprehensive introduction to machine learning including supervised, unsupervised, and reinforcement learning.',
          prerequisites: 'Statistics, Python Programming',
          skills: ['Scikit-learn', 'Data Analysis', 'Model Evaluation'],
          instructor: 'Dr. Alex Kumar'
        },
        {
          id: 'ml-2',
          title: 'Deep Learning',
          level: 'Advanced',
          duration: '18 weeks',
          students: '2,100+',
          rating: 4.8,
          description: 'Master deep neural networks, CNNs, RNNs, and transformer architectures for complex AI applications.',
          prerequisites: 'Machine Learning Fundamentals, Calculus',
          skills: ['TensorFlow', 'Keras', 'Computer Vision', 'NLP'],
          instructor: 'Prof. Lisa Wang'
        },
        {
          id: 'ml-3',
          title: 'MLOps & Production',
          level: 'Intermediate',
          duration: '10 weeks',
          students: '1,500+',
          rating: 4.7,
          description: 'Learn to deploy, monitor, and maintain machine learning models in production environments.',
          prerequisites: 'Machine Learning Fundamentals',
          skills: ['Docker', 'Kubernetes', 'CI/CD', 'Model Monitoring'],
          instructor: 'Dr. James Park'
        }
      ]
    },
    {
      id: 'robotics',
      title: 'Robotics',
      icon: Bot,
      description: 'Build and program intelligent robotic systems',
      color: 'from-accent-500 to-secondary-600',
      courses: [
        {
          id: 'rob-1',
          title: 'Introduction to Robotics',
          level: 'Beginner',
          duration: '12 weeks',
          students: '1,800+',
          rating: 4.8,
          description: 'Learn robotics fundamentals including kinematics, dynamics, and basic control systems.',
          prerequisites: 'Physics, Basic Programming',
          skills: ['ROS', 'C++', 'Control Systems'],
          instructor: 'Dr. Robert Martinez'
        },
        {
          id: 'rob-2',
          title: 'Autonomous Systems',
          level: 'Advanced',
          duration: '16 weeks',
          students: '900+',
          rating: 4.9,
          description: 'Design and implement autonomous robotic systems with advanced perception and decision-making capabilities.',
          prerequisites: 'Introduction to Robotics, Machine Learning',
          skills: ['SLAM', 'Path Planning', 'Computer Vision'],
          instructor: 'Prof. Anna Petrov'
        }
      ]
    },
    {
      id: 'quantum',
      title: 'Quantum Computing',
      icon: Atom,
      description: 'Explore the future of computing with quantum systems',
      color: 'from-secondary-600 to-accent-600',
      courses: [
        {
          id: 'qc-1',
          title: 'Quantum Computing Basics',
          level: 'Intermediate',
          duration: '10 weeks',
          students: '1,200+',
          rating: 4.6,
          description: 'Introduction to quantum mechanics principles and quantum computing algorithms.',
          prerequisites: 'Linear Algebra, Physics',
          skills: ['Qiskit', 'Quantum Algorithms', 'Quantum Gates'],
          instructor: 'Dr. David Chen'
        },
        {
          id: 'qc-2',
          title: 'Quantum Machine Learning',
          level: 'Advanced',
          duration: '14 weeks',
          students: '600+',
          rating: 4.7,
          description: 'Combine quantum computing with machine learning for next-generation AI applications.',
          prerequisites: 'Quantum Computing Basics, Machine Learning',
          skills: ['Quantum ML', 'Variational Circuits', 'NISQ Algorithms'],
          instructor: 'Prof. Maria Gonzalez'
        }
      ]
    }
  ];

  const toggleCategory = (categoryId) => {
    setActiveCategory(activeCategory === categoryId ? null : categoryId);
  };

  const toggleCardFlip = (courseId) => {
    const newFlippedCards = new Set(flippedCards);
    if (newFlippedCards.has(courseId)) {
      newFlippedCards.delete(courseId);
    } else {
      newFlippedCards.add(courseId);
    }
    setFlippedCards(newFlippedCards);
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-green-400 bg-green-400/20';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/20';
      case 'Advanced': return 'text-red-400 bg-red-400/20';
      default: return 'text-accent-500 bg-accent-500/20';
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-accent-600 to-secondary-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-primary-900">EduExplore</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="font-medium text-neutral-700 hover:text-accent-600">Home</Link>
              <Link to="/about" className="font-medium text-neutral-700 hover:text-accent-600">About</Link>
              <Link to="/courses" className="font-medium text-accent-600">Courses</Link>
              <Link to="/admissions" className="font-medium text-neutral-700 hover:text-accent-600">Admissions</Link>
              <Link to="/research" className="font-medium text-neutral-700 hover:text-accent-600">Research</Link>
              <Link to="/events" className="font-medium text-neutral-700 hover:text-accent-600">Events</Link>
              <Link to="/gallery" className="font-medium text-neutral-700 hover:text-accent-600">Gallery</Link>
              <Link to="/contact" className="font-medium text-neutral-700 hover:text-accent-600">Contact</Link>
            </nav>
            
            <button className="bg-gradient-to-r from-accent-600 to-secondary-600 text-white px-6 py-2 rounded-lg font-medium">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-accent-600 via-accent-500 to-secondary-600 overflow-hidden pt-24">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              Our Courses
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Master the Technologies Shaping Tomorrow
            </p>
            <motion.button
              className="bg-white text-accent-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <BookOpen className="h-5 w-5" />
              <span>Explore Programs</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {courseCategories.map((category, index) => (
              <motion.button
                key={category.id}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 inline-flex items-center space-x-2 ${
                  activeCategory === category.id
                    ? 'bg-accent-600 text-white shadow-md'
                    : 'bg-white text-neutral-700 hover:bg-accent-50 hover:text-accent-600 shadow-sm'
                }`}
                onClick={() => toggleCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <category.icon className="h-5 w-5" />
                <span>{category.title}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {courseCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.id}
                className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {/* Category Header - Accordion Trigger */}
                <motion.button
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-neutral-50 transition-all duration-300"
                  onClick={() => toggleCategory(category.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center space-x-5">
                    <motion.div
                      className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}
                      
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <category.icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl md:text-xl font-heading font-bold text-primary-900 mb-2">
                        {category.title}
                      </h3>
                      <p className="text-neutral-600">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: activeCategory === category.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-8 w-8 text-neutral-400" />
                  </motion.div>
                </motion.button>

                {/* Category Content - Accordion Panel */}
                <AnimatePresence>
                  {activeCategory === category.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0">
                        <motion.div
                          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.5 }}
                        >
                          {category.courses.map((course, courseIndex) => (
                            <motion.div
                              key={course.id}
                              className="relative h-80 perspective-1000"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: courseIndex * 0.1, duration: 0.6 }}
                              whileHover={{ y: -10 }}
                            >
                              {/* 3D Flip Card */}
                              <motion.div
                                className="relative w-full h-full transform-style-preserve-3d cursor-pointer"
                                animate={{ 
                                  rotateY: flippedCards.has(course.id) ? 180 : 0 
                                }}
                                transition={{ duration: 0.6 }}
                                onClick={() => toggleCardFlip(course.id)}
                              >
                                {/* Front of Card */}
                                <div className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-xl border border-neutral-200 p-6 flex flex-col justify-between shadow-sm">
                                  <div>
                                    <div className="flex items-center justify-between mb-4">
                                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(course.level)}`}>
                                        {course.level}
                                      </span>
                                      <div className="flex items-center space-x-1">
                                        <Award className="h-4 w-4 text-yellow-400" />
                                        <span className="text-neutral-900 text-sm">{course.rating}</span>
                                      </div>
                                    </div>
                                    
                                    <h4 className="text-xl font-heading font-bold text-primary-900 mb-3">
                                      {course.title}
                                    </h4>
                                    
                                    <p className="text-neutral-600 text-sm mb-4 line-clamp-3">
                                      {course.description}
                                    </p>
                                  </div>
                                  
                                  <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm text-neutral-500">
                                      <div className="flex items-center space-x-1">
                                        <Clock className="h-4 w-4" />
                                        <span>{course.duration}</span>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <Users className="h-4 w-4" />
                                        <span>{course.students}</span>
                                      </div>
                                    </div>
                                    
                                    <div className="text-center">
                                      <span className="text-accent-600 text-sm">
                                        Click to flip →
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* Back of Card */}
                                <div className="absolute inset-0 w-full h-full backface-hidden backdrop-blur-md bg-white/95 rounded-xl border border-neutral-200 p-6 flex flex-col justify-between transform rotateY-180">
                                  <div>
                                    <h4 className="text-xl font-heading font-bold text-primary-900 mb-4">
                                      Course Details
                                    </h4>
                                    
                                    <div className="space-y-3 text-sm">
                                      <div>
                                        <span className="text-accent-600 font-semibold">Instructor:</span>
                                        <p className="text-neutral-700">{course.instructor}</p>
                                      </div>
                                      
                                      <div>
                                        <span className="text-accent-600 font-semibold">Prerequisites:</span>
                                        <p className="text-neutral-700">{course.prerequisites}</p>
                                      </div>
                                      
                                      <div>
                                        <span className="text-accent-600 font-semibold">Skills You'll Learn:</span>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                          {course.skills.map((skill, index) => (
                                            <span
                                              key={index}
                                              className="px-2 py-1 bg-accent-100 text-accent-700 rounded-lg text-xs"
                                            >
                                              {skill}
                                            </span>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex gap-2">
                                    <motion.button
                                      className="flex-1 bg-gradient-to-r from-accent-600 to-secondary-600 text-white py-3 rounded-lg font-semibold hover:shadow-md transition-all duration-300 inline-flex items-center justify-center space-x-2"
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                    >
                                      <GraduationCap className="h-5 w-5" />
                                      <span>Enroll Now</span>
                                    </motion.button>
                                    <motion.button
                                      className="p-3 text-neutral-600 hover:text-accent-600 transition-colors bg-neutral-100 rounded-lg"
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                    >
                                      <Share2 className="h-5 w-5" />
                                    </motion.button>
                                  </div>
                                </div>
                              </motion.div>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {[
              { icon: BookOpen, value: '500+', label: 'Courses' },
              { icon: Users, value: '50K+', label: 'Students' },
              { icon: Award, value: '100+', label: 'Awards' },
              { icon: GraduationCap, value: '98%', label: 'Success Rate' }
            ].map(({ icon: Icon, value, label }, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-neutral-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-accent-600 to-secondary-600 rounded-xl flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="h-8 w-8 text-white" />
                </motion.div>
                <div className="text-4xl font-bold text-primary-900 mb-2">{value}</div>
                <div className="text-neutral-600 font-medium">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;
