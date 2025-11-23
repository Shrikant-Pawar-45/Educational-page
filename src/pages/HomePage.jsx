import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/common/Header';
import { 
  ArrowRight,
  Play,
  Search,
  Users,
  Award,
  BookOpen,
  Globe,
  GraduationCap,
  Menu
} from 'lucide-react';

const HomePage = () => {
  const stats = [
    { icon: Users, value: '1M+', label: 'Students Helped', delay: 0.2 },
    { icon: Globe, value: '50+', label: 'Countries', delay: 0.4 },
    { icon: BookOpen, value: '500+', label: 'Universities', delay: 0.6 },
    { icon: Award, value: '98%', label: 'Success Rate', delay: 0.8 },
  ];
  return (
    <div>
      {/* Simple Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-accent-600 to-secondary-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-primary-900">
                EduExplore
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="font-medium text-accent-600">Home</Link>
              <Link to="/about" className="font-medium text-neutral-700 hover:text-accent-600">About</Link>
              <Link to="/courses" className="font-medium text-neutral-700 hover:text-accent-600">Courses</Link>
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

      {/* Hero Section - EduExplore Style */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-accent-600 via-accent-500 to-secondary-600 pt-16">
        {/* Simple Background Decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-10 w-24 h-24 bg-white/10 rounded-full blur-lg"></div>
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          {/* Badge */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium" style={{ marginTop: '1rem' }}>
              🎓 Discover World's Top Educational Institutions
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              Explore Top
            </h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-yellow-300 mb-6">
              Schools & Colleges
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              Find your perfect educational path from the world's most prestigious institutions. 
              Discover programs, compare universities, and take the next step in your academic journey.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            className="mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex flex-col sm:flex-row gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-2">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60" />
                <input
                  type="text"
                  placeholder="Search universities, programs, or locations..."
                  className="w-full bg-transparent text-white placeholder-white/60 pl-12 pr-4 py-3 rounded-xl focus:outline-none"
                />
              </div>
              <motion.button
                className="bg-secondary-500 hover:bg-secondary-500 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Search</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="bg-secondary-500 hover:bg-secondary-500 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-3 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Programs</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
            
            <motion.button
              className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-3 backdrop-blur-lg hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="h-5 w-5" />
              <span>Watch Demo</span>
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
                >
                  <Icon className="h-8 w-8 text-white" />
                </motion.div>
                <div className="text-4xl font-bold text-primary-900 mb-2">
                  {value}
                </div>
                <div className="text-neutral-600 font-medium">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className=" text-white py-12" style={{backgroundColor:'black'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-accent-600 to-secondary-600 p-2 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-heading font-bold">EduExplore</span>
              </div>
              <p className="text-white/80">
                Find your perfect educational path from the world's most prestigious institutions.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-white/80 hover:text-white">About</Link></li>
                <li><Link to="/courses" className="text-white/80 hover:text-white">Courses</Link></li>
                <li><Link to="/admissions" className="text-white/80 hover:text-white">Admissions</Link></li>
                <li><Link to="/research" className="text-white/80 hover:text-white">Research</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link to="/events" className="text-white/80 hover:text-white">Events</Link></li>
                <li><Link to="/gallery" className="text-white/80 hover:text-white">Gallery</Link></li>
                <li><Link to="/contact" className="text-white/80 hover:text-white">Contact</Link></li>
                <li><a href="#" className="text-white/80 hover:text-white">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-white/80">
                <li>📧 info@eduexplore.com</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>📍 123 Education Street, CA</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60" style={{display:'flex',justifyContent:'space-around'}}>
            <p>&copy; 2025 EduExplore. All rights reserved.</p>
            <p>Developed by 🤍 Shrikant Pawar</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
