import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Search, 
  Users, 
  Award, 
  BookOpen, 
  Microscope,
  Beaker,
  Cpu,
  Brain,
  Atom,
  Zap,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const ResearchPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const researchAreas = [
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      icon: Brain,
      description: 'Cutting-edge AI research and development',
      projects: 15,
      color: 'from-accent-600 to-secondary-600'
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      icon: Cpu,
      description: 'Advanced machine learning algorithms',
      projects: 12,
      color: 'from-secondary-600 to-accent-500'
    },
    {
      id: 'quantum',
      title: 'Quantum Computing',
      icon: Atom,
      description: 'Next-generation quantum technologies',
      projects: 8,
      color: 'from-accent-500 to-secondary-500'
    },
    {
      id: 'biotech',
      title: 'Biotechnology',
      icon: Beaker,
      description: 'Bio-inspired computing solutions',
      projects: 10,
      color: 'from-secondary-500 to-accent-600'
    }
  ];

  const featuredProjects = [
    {
      id: 1,
      title: 'Neural Network Optimization',
      description: 'Advanced optimization techniques for deep neural networks',
      lead: 'Dr. Sarah Chen',
      status: 'Active',
      funding: '$2.5M',
      publications: 15
    },
    {
      id: 2,
      title: 'Quantum Machine Learning',
      description: 'Exploring quantum algorithms for machine learning applications',
      lead: 'Prof. Michael Zhang',
      status: 'Active',
      funding: '$3.2M',
      publications: 22
    },
    {
      id: 3,
      title: 'AI Ethics Framework',
      description: 'Developing ethical guidelines for AI deployment',
      lead: 'Dr. Emma Johnson',
      status: 'Completed',
      funding: '$1.8M',
      publications: 18
    }
  ];

  const stats = [
    { icon: BookOpen, value: '250+', label: 'Research Papers', delay: 0.2 },
    { icon: Users, value: '50+', label: 'Research Faculty', delay: 0.4 },
    { icon: Award, value: '35+', label: 'Patents Filed', delay: 0.6 },
    { icon: Zap, value: '$15M+', label: 'Research Funding', delay: 0.8 }
  ];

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
              <Link to="/courses" className="font-medium text-neutral-700 hover:text-accent-600">Courses</Link>
              <Link to="/admissions" className="font-medium text-neutral-700 hover:text-accent-600">Admissions</Link>
              <Link to="/research" className="font-medium text-accent-600">Research</Link>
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
              Research Excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Pioneering breakthrough research in AI, machine learning, and emerging technologies
            </p>
            <motion.button
              className="bg-white text-accent-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Microscope className="h-5 w-5" />
              <span>Explore Research</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {stats.map(({ icon: Icon, value, label, delay }, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-neutral-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay, duration: 0.6 }}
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

      {/* Research Areas */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-900 mb-6">
              Research Areas
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Explore our diverse research portfolio spanning multiple cutting-edge domains
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {researchAreas.map((area, index) => (
              <motion.div
                key={area.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-neutral-200 overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className={`h-2 bg-gradient-to-r ${area.color}`}></div>
                <div className="p-6">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${area.color} rounded-xl flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <area.icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-primary-900 mb-2 text-center">{area.title}</h3>
                  <p className="text-neutral-600 text-center mb-4">{area.description}</p>
                  <div className="text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-100 text-accent-700 text-sm font-medium">
                      {area.projects} Projects
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-900 mb-6">
              Featured Projects
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Discover our most impactful research initiatives driving innovation forward
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-neutral-200 p-6 group"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {project.status}
                  </span>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="p-2 rounded-lg bg-accent-100 text-accent-600"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </motion.div>
                </div>
                
                <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-accent-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-600 mb-4">{project.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Lead Researcher:</span>
                    <span className="font-medium text-neutral-700">{project.lead}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Funding:</span>
                    <span className="font-medium text-neutral-700">{project.funding}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Publications:</span>
                    <span className="font-medium text-neutral-700">{project.publications}</span>
                  </div>
                </div>
                
                <motion.button
                  className="w-full mt-6 bg-gradient-to-r from-accent-600 to-secondary-600 text-white py-3 rounded-lg font-medium hover:shadow-md transition-all duration-300 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResearchPage;
