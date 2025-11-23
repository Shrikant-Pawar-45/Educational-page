import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Brain,
  Cpu,
  Bot,
  Atom,
  Network,
  Database,
  Zap,
  Eye,
  Microscope,
  Rocket,
  Award,
  Users,
  FileText,
  TrendingUp,
  ExternalLink,
  Calendar,
  MapPin
} from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

const ResearchPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const researchStats = [
    { icon: FileText, value: 1250, label: 'Research Publications', suffix: '+' },
    { icon: Award, value: 89, label: 'Patents Filed', suffix: '' },
    { icon: Users, value: 45, label: 'Active Research Labs', suffix: '' },
    { icon: TrendingUp, value: 98, label: 'Industry Collaborations', suffix: '%' },
  ];

  const researchCategories = [
    { id: 'all', name: 'All Research', color: 'accent' },
    { id: 'ai', name: 'Artificial Intelligence', color: 'accent' },
    { id: 'ml', name: 'Machine Learning', color: 'secondary' },
    { id: 'robotics', name: 'Robotics', color: 'primary' },
    { id: 'quantum', name: 'Quantum Computing', color: 'accent' },
    { id: 'vision', name: 'Computer Vision', color: 'secondary' },
    { id: 'nlp', name: 'Natural Language Processing', color: 'primary' }
  ];

  const researchProjects = [
    {
      id: 1,
      title: 'Quantum Neural Networks',
      category: 'quantum',
      description: 'Developing hybrid quantum-classical neural networks for exponential speedup in machine learning tasks.',
      image: '/api/placeholder/400/300',
      lead: 'Dr. Sarah Chen',
      lab: 'Quantum AI Lab',
      status: 'Active',
      funding: '$2.5M',
      publications: 15,
      team: 8,
      duration: '2022-2025',
      tags: ['Quantum Computing', 'Neural Networks', 'Machine Learning'],
      height: 'tall'
    },
    {
      id: 2,
      title: 'Autonomous Swarm Intelligence',
      category: 'robotics',
      description: 'Creating self-organizing robotic swarms for disaster response and environmental monitoring.',
      image: '/api/placeholder/350/250',
      lead: 'Prof. Michael Rodriguez',
      lab: 'Robotics Research Center',
      status: 'Active',
      funding: '$1.8M',
      publications: 22,
      team: 12,
      duration: '2021-2024',
      tags: ['Robotics', 'Swarm Intelligence', 'Autonomous Systems'],
      height: 'medium'
    },
    {
      id: 3,
      title: 'Explainable AI for Healthcare',
      category: 'ai',
      description: 'Developing interpretable AI models for medical diagnosis with transparent decision-making processes.',
      image: '/api/placeholder/300/400',
      lead: 'Dr. Emma Thompson',
      lab: 'Medical AI Institute',
      status: 'Active',
      funding: '$3.2M',
      publications: 31,
      team: 15,
      duration: '2023-2026',
      tags: ['Healthcare AI', 'Explainable AI', 'Medical Diagnosis'],
      height: 'tall'
    },
    {
      id: 4,
      title: 'Real-time Object Detection',
      category: 'vision',
      description: 'Ultra-fast computer vision algorithms for real-time object detection in autonomous vehicles.',
      image: '/api/placeholder/320/200',
      lead: 'Dr. Alex Kumar',
      lab: 'Computer Vision Lab',
      status: 'Completed',
      funding: '$1.5M',
      publications: 18,
      team: 6,
      duration: '2020-2023',
      tags: ['Computer Vision', 'Object Detection', 'Autonomous Vehicles'],
      height: 'short'
    },
    {
      id: 5,
      title: 'Conversational AI Agents',
      category: 'nlp',
      description: 'Building advanced conversational AI with emotional intelligence and context awareness.',
      image: '/api/placeholder/380/320',
      lead: 'Prof. Lisa Wang',
      lab: 'Natural Language Lab',
      status: 'Active',
      funding: '$2.1M',
      publications: 26,
      team: 10,
      duration: '2022-2025',
      tags: ['Natural Language Processing', 'Conversational AI', 'Emotional Intelligence'],
      height: 'medium'
    },
    {
      id: 6,
      title: 'Federated Learning Systems',
      category: 'ml',
      description: 'Privacy-preserving machine learning across distributed networks without centralized data.',
      image: '/api/placeholder/300/250',
      lead: 'Dr. James Park',
      lab: 'Distributed AI Lab',
      status: 'Active',
      funding: '$1.9M',
      publications: 20,
      team: 9,
      duration: '2021-2024',
      tags: ['Federated Learning', 'Privacy', 'Distributed Systems'],
      height: 'medium'
    },
    {
      id: 7,
      title: 'Brain-Computer Interfaces',
      category: 'ai',
      description: 'Direct neural interfaces for controlling AI systems through thought patterns and brain signals.',
      image: '/api/placeholder/350/450',
      lead: 'Dr. Maria Gonzalez',
      lab: 'Neural Interface Lab',
      status: 'Active',
      funding: '$4.1M',
      publications: 12,
      team: 18,
      duration: '2023-2027',
      tags: ['Brain-Computer Interface', 'Neural Networks', 'Biomedical Engineering'],
      height: 'tall'
    },
    {
      id: 8,
      title: 'Quantum Cryptography',
      category: 'quantum',
      description: 'Unbreakable quantum encryption methods for securing AI communications and data.',
      image: '/api/placeholder/280/180',
      lead: 'Prof. David Chen',
      lab: 'Quantum Security Lab',
      status: 'Active',
      funding: '$2.8M',
      publications: 14,
      team: 7,
      duration: '2022-2025',
      tags: ['Quantum Cryptography', 'Security', 'Quantum Computing'],
      height: 'short'
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? researchProjects 
    : researchProjects.filter(project => project.category === selectedCategory);

  const getHeightClass = (height) => {
    switch (height) {
      case 'short': return 'row-span-1';
      case 'medium': return 'row-span-2';
      case 'tall': return 'row-span-3';
      default: return 'row-span-2';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-500/20 text-green-400 border-green-400/30';
      case 'Completed': return 'bg-blue-500/20 text-blue-400 border-blue-400/30';
      case 'Planning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-400/30';
    }
  };

  // Animated Counter Component
  const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
    const [count, setCount] = useState(0);
    const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

    useEffect(() => {
      if (inView) {
        let startTime;
        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
          
          setCount(Math.floor(progress * value));
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };
        requestAnimationFrame(animate);
      }
    }, [inView, value, duration]);

    return (
      <span ref={ref} className="text-4xl md:text-5xl font-bold text-accent-500 animate-neon-glow">
        {count}{suffix}
      </span>
    );
  };

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-space-dark via-space-blue to-primary-900 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-16 grid-rows-12 h-full w-full">
              {[...Array(192)].map((_, i) => (
                <motion.div
                  key={i}
                  className="border border-accent-500/30 animate-cyber-flicker"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: (i * 0.01) % 3,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 animate-neon-glow"
            >
              RESEARCH
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-accent-400 font-mono mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              [ Pioneering the Future of Artificial Intelligence ]
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Research Stats */}
      <section className="py-20 bg-gradient-to-b from-primary-900 to-space-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {researchStats.map(({ icon: Icon, value, label, suffix }, index) => (
              <motion.div
                key={index}
                className="text-center p-8 bg-gradient-to-r from-glass-light to-glass-dark backdrop-blur-lg rounded-2xl border border-accent-500/30 animate-glow-pulse"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-accent-500 to-secondary-900 rounded-2xl flex items-center justify-center animate-float"
                >
                  <Icon className="h-8 w-8 text-white" />
                </motion.div>
                <div className="mb-2">
                  <AnimatedCounter value={value} suffix={suffix} />
                </div>
                <div className="text-white/80 font-medium text-lg">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Research Categories Filter */}
      <section className="py-12 bg-gradient-to-b from-space-dark to-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {researchCategories.map((category, index) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-accent-500 to-secondary-900 text-white animate-glow-pulse'
                    : 'bg-glass-light backdrop-blur-lg text-accent-400 border border-accent-500/30 hover:bg-accent-500/10'
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Research Projects Masonry Grid */}
      <section className="py-20 bg-gradient-to-b from-primary-900 to-space-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Active Research Projects
            </h2>
            <p className="text-xl text-accent-400 font-mono">
              [ Breakthrough Innovations in Progress ]
            </p>
          </motion.div>

          {/* Masonry Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[200px]"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`${getHeightClass(project.height)} bg-gradient-to-br from-glass-light to-glass-dark backdrop-blur-lg rounded-2xl border border-accent-500/30 overflow-hidden cursor-pointer group animate-glow-pulse`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                layout
              >
                {/* Project Image/Background */}
                <div className="relative h-full p-6 flex flex-col justify-between">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                      {[...Array(64)].map((_, i) => (
                        <div
                          key={i}
                          className="border border-accent-500/20 animate-cyber-flicker"
                          style={{ animationDelay: `${i * 0.02}s` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Status Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                      <motion.div
                        animate={{ rotate: hoveredProject === project.id ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ExternalLink className="h-5 w-5 text-accent-500" />
                      </motion.div>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-lg md:text-xl font-heading font-bold text-white mb-3 line-clamp-2">
                      {project.title}
                    </h3>

                    {/* Project Description */}
                    <p className="text-white/80 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-accent-500/20 text-accent-400 rounded-lg text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 2 && (
                        <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-lg text-xs">
                          +{project.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between text-sm text-accent-400">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{project.team} members</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FileText className="h-4 w-4" />
                        <span>{project.publications} papers</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Lead: {project.lead}</span>
                      <span className="text-accent-500 font-semibold">{project.funding}</span>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-accent-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Research Labs Section */}
      <section className="py-20 bg-gradient-to-b from-space-dark to-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Research Laboratories
            </h2>
            <p className="text-xl text-accent-400 font-mono">
              [ State-of-the-Art Research Facilities ]
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Quantum AI Lab', icon: Atom, focus: 'Quantum Computing & AI', projects: 12 },
              { name: 'Neural Interface Lab', icon: Brain, focus: 'Brain-Computer Interfaces', projects: 8 },
              { name: 'Robotics Research Center', icon: Bot, focus: 'Autonomous Systems', projects: 15 },
              { name: 'Computer Vision Lab', icon: Eye, focus: 'Visual AI & Recognition', projects: 18 },
              { name: 'Natural Language Lab', icon: Network, focus: 'NLP & Conversational AI', projects: 14 },
              { name: 'Distributed AI Lab', icon: Database, focus: 'Federated Learning', projects: 10 }
            ].map((lab, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-r from-glass-light to-glass-dark backdrop-blur-lg rounded-2xl border border-accent-500/30 p-6 animate-glow-pulse"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-accent-500 to-secondary-900 rounded-2xl flex items-center justify-center mb-4 animate-float"
                >
                  <lab.icon className="h-8 w-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-heading font-bold text-white mb-2">
                  {lab.name}
                </h3>
                
                <p className="text-accent-400 mb-4 font-mono text-sm">
                  {lab.focus}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">
                    {lab.projects} Active Projects
                  </span>
                  <motion.div
                    className="text-accent-500"
                    whileHover={{ x: 5 }}
                  >
                    <ExternalLink className="h-5 w-5" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default ResearchPage;
