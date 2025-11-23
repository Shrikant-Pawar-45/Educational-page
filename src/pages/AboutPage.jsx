import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users,
  Award,
  BookOpen,
  Globe,
  Target,
  Eye,
  TrendingUp,
  CheckCircle,
  Heart,
  Lightbulb,
  Shield,
  Zap,
  Compass,
  Brain,
  GraduationCap
} from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

const AboutPage = () => {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const stats = [
    { icon: Users, value: "10K+", label: "Global Students" },
    { icon: Award, value: "500+", label: "Awards Won" },
    { icon: BookOpen, value: "100+", label: "Programs" },
    { icon: Globe, value: "50+", label: "Countries" }
  ];

  const values = [
    {
      icon: Brain,
      title: "Innovation",
      description: "We strive for the highest standards in everything we do, ensuring quality education opportunities for all.",
      color: "primary"
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We operate with honesty, transparency, and ethical practices in all our interactions.",
      color: "red"
    },
    {
      icon: Lightbulb,
      title: "Creativity",
      description: "We embrace new technologies and methodologies to enhance the educational experience.",
      color: "yellow"
    },
    {
      icon: Shield,
      title: "Trust",
      description: "We build lasting relationships based on reliability, confidentiality, and mutual respect.",
      color: "blue"
    },
    {
      icon: Zap,
      title: "Impact",
      description: "We measure our success by the positive impact we create in students' lives and careers.",
      color: "purple"
    },
    {
      icon: Compass,
      title: "Guidance",
      description: "We provide personalized guidance to help students navigate their educational journey.",
      color: "green"
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Executive Officer",
      bio: "Former Dean at Harvard with 20+ years in educational leadership.",
      image: "/images/team/sarah.jpg",
      expertise: ["Educational Leadership", "Strategic Planning", "Global Education"]
    },
    {
      name: "Michael Chen",
      role: "Chief Technology Officer",
      bio: "Tech innovator with expertise in educational technology and AI.",
      image: "/images/team/michael.jpg",
      expertise: ["EdTech", "AI/ML", "Platform Development"]
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Head of Academic Affairs",
      bio: "PhD in Education with focus on curriculum development and assessment.",
      image: "/images/team/emily.jpg",
      expertise: ["Curriculum Design", "Academic Assessment", "Student Success"]
    },
    {
      name: "David Thompson",
      role: "Director of Partnerships",
      bio: "Former university admissions director with global network connections.",
      image: "/images/team/david.jpg",
      expertise: ["University Relations", "International Programs", "Admissions"]
    }
  ];

  const milestones = [
    {
      year: "2018",
      title: "Founded",
      description: "EduExplore was founded with a mission to democratize access to quality education."
    },
    {
      year: "2019",
      title: "First 100K Users",
      description: "Reached our first major milestone of helping 100,000 students find their perfect programs."
    },
    {
      year: "2020",
      title: "Global Expansion",
      description: "Expanded to serve students in 25+ countries worldwide."
    },
    {
      year: "2021",
      title: "AI Integration",
      description: "Launched AI-powered matching system for personalized program recommendations."
    },
    {
      year: "2022",
      title: "Partnership Network",
      description: "Established partnerships with 500+ universities and educational institutions."
    },
    {
      year: "2023",
      title: "1M+ Students",
      description: "Celebrated helping over 1 million students achieve their educational goals."
    }
  ];

  return (
    
    <PageWrapper>
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-accent-600 via-accent-500 to-secondary-600 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-[repeat(16,1fr)] grid-rows-[repeat(12,1fr)] h-full w-full">
              {[...Array(192)].map((_, i) => (
                <motion.div
                  key={i}
                  className="border border-white/30 animate-cyber-flicker"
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
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Heart className="h-4 w-4 mr-2" />
              Our Story
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              About
              <span className="block ">EduExplore</span>
            </h1>

            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to make quality education accessible to everyone, everywhere.
              Discover how we're transforming the way students find and pursue their educational dreams.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-2xl flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-neutral-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-xl flex items-center justify-center mr-4">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-primary-900">Our Mission</h2>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-6">
                To democratize access to quality education by connecting students with the world's best
                educational institutions and programs. We believe that everyone deserves the opportunity
                to pursue their educational dreams, regardless of their background or circumstances.
              </p>
              <div className="space-y-3">
                {[
                  "Make education accessible to all",
                  "Connect students with opportunities",
                  "Provide personalized guidance",
                  "Foster global educational community"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-neutral-600" />
                    <span className="text-primary-900">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-xl flex items-center justify-center mr-4">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-primary-900">Our Vision</h2>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-6">
                To create a world where geographical, financial, and social barriers no longer limit
                access to quality education. We envision a future where every student can find their
                perfect educational path and achieve their full potential.
              </p>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-custom-palePurple/20">
                <div className="flex items-center space-x-3 mb-2">
                  <TrendingUp className="h-5 w-5 text-custom-palePurple" />
                  <span className="font-semibold text-white">2030 Goal</span>
                </div>
                <p className="text-primary-900 text-sm">
                  Help 10 million students worldwide access quality education and achieve their career goals.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape how we serve our community.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-500 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-primary-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              From a small startup to a global platform serving millions of students worldwide.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent-500 to-secondary-500 rounded-full"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
                      <div className="text-2xl font-bold text-accent-600 mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-heading font-semibold text-primary-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-neutral-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-custom-palePurple border-4 border-custom-darkPurple rounded-full"></div>
                  </div>

                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Passionate educators and innovators dedicated to transforming education worldwide.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 text-center hover:transform hover:scale-105 transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-24 h-24 bg-gradient-to-r bg-custom-softGray  rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-heading font-semibold text-primary-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-accent-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-neutral-600 text-sm mb-4">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.expertise.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-accent-100 text-accent-700 px-2 py-1 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-accent-600 via-accent-500 to-secondary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Ready to Start Your Educational Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join millions of students who have found their perfect educational path with EduExplore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/programs"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/20 border border-white/20"
              >
                <span className="relative">Explore Programs</span>
              </Link>
              <Link
                to="/contact"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-white/20 backdrop-blur-sm px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/30 border border-white/30"
              >
                <span className="relative">Contact Us</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default AboutPage;
