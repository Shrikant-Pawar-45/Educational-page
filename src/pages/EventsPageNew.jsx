import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Star,
  ArrowRight,
  Filter,
  Search,
  Ticket,
  Video,
  Coffee,
  Award,
  Mic
} from 'lucide-react';

const EventsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('all');

  const eventCategories = [
    { id: 'all', name: 'All Events', count: 24 },
    { id: 'conference', name: 'Conferences', count: 8 },
    { id: 'workshop', name: 'Workshops', count: 6 },
    { id: 'seminar', name: 'Seminars', count: 5 },
    { id: 'competition', name: 'Competitions', count: 5 }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'AI Innovation Summit 2024',
      date: '2024-04-15',
      time: '09:00 AM',
      location: 'Main Auditorium',
      category: 'conference',
      attendees: 500,
      price: 'Free',
      featured: true,
      description: 'Join leading AI researchers and industry experts for a day of cutting-edge presentations.',
      speaker: 'Dr. Sarah Chen',
      image: '/api/placeholder/400/200'
    },
    {
      id: 2,
      title: 'Machine Learning Workshop',
      date: '2024-04-20',
      time: '02:00 PM',
      location: 'Tech Lab 101',
      category: 'workshop',
      attendees: 50,
      price: '$25',
      featured: false,
      description: 'Hands-on workshop covering fundamental ML algorithms and practical applications.',
      speaker: 'Prof. Michael Zhang',
      image: '/api/placeholder/400/200'
    },
    {
      id: 3,
      title: 'Student Research Showcase',
      date: '2024-04-25',
      time: '10:00 AM',
      location: 'Exhibition Hall',
      category: 'competition',
      attendees: 200,
      price: 'Free',
      featured: true,
      description: 'Students present their latest research projects and compete for awards.',
      speaker: 'Various Students',
      image: '/api/placeholder/400/200'
    },
    {
      id: 4,
      title: 'Quantum Computing Seminar',
      date: '2024-05-05',
      time: '11:00 AM',
      location: 'Room 205',
      category: 'seminar',
      attendees: 75,
      price: 'Free',
      featured: false,
      description: 'Exploring the future of quantum computing and its applications.',
      speaker: 'Dr. Emma Johnson',
      image: '/api/placeholder/400/200'
    },
    {
      id: 5,
      title: 'Tech Career Fair',
      date: '2024-05-10',
      time: '09:00 AM',
      location: 'Campus Center',
      category: 'conference',
      attendees: 1000,
      price: 'Free',
      featured: true,
      description: 'Connect with top tech companies and explore career opportunities.',
      speaker: 'Industry Representatives',
      image: '/api/placeholder/400/200'
    },
    {
      id: 6,
      title: 'Data Science Bootcamp',
      date: '2024-05-15',
      time: '09:00 AM',
      location: 'Computer Lab',
      category: 'workshop',
      attendees: 30,
      price: '$50',
      featured: false,
      description: 'Intensive 3-day bootcamp covering data science fundamentals.',
      speaker: 'Dr. Alex Kumar',
      image: '/api/placeholder/400/200'
    }
  ];

  const stats = [
    { icon: Calendar, value: '50+', label: 'Events This Year', delay: 0.2 },
    { icon: Users, value: '10K+', label: 'Total Attendees', delay: 0.4 },
    { icon: Mic, value: '100+', label: 'Expert Speakers', delay: 0.6 },
    { icon: Award, value: '25+', label: 'Awards Given', delay: 0.8 }
  ];

  const filteredEvents = upcomingEvents.filter(event => 
    selectedCategory === 'all' || event.category === selectedCategory
  );

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'conference': return Mic;
      case 'workshop': return Coffee;
      case 'seminar': return Video;
      case 'competition': return Award;
      default: return Calendar;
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
              <Link to="/courses" className="font-medium text-neutral-700 hover:text-accent-600">Courses</Link>
              <Link to="/admissions" className="font-medium text-neutral-700 hover:text-accent-600">Admissions</Link>
              <Link to="/research" className="font-medium text-neutral-700 hover:text-accent-600">Research</Link>
              <Link to="/events" className="font-medium text-accent-600">Events</Link>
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
              Upcoming Events
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join our vibrant community at conferences, workshops, and networking events
            </p>
            <motion.button
              className="bg-white text-accent-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar className="h-5 w-5" />
              <span>View Calendar</span>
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

      {/* Event Categories Filter */}
      <section className="py-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {eventCategories.map((category, index) => (
              <motion.button
                key={category.id}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-accent-600 text-white shadow-md'
                    : 'bg-white text-neutral-700 hover:bg-accent-50 hover:text-accent-600 shadow-sm'
                }`}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                {category.name} ({category.count})
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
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
              Featured Events
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Don't miss these exciting opportunities to learn, network, and grow
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => {
              const CategoryIcon = getCategoryIcon(event.category);
              return (
                <motion.div
                  key={event.id}
                  className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border overflow-hidden group ${
                    event.featured ? 'border-accent-200 ring-2 ring-accent-100' : 'border-neutral-200'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  {event.featured && (
                    <div className="bg-gradient-to-r from-accent-600 to-secondary-600 text-white text-center py-2 text-sm font-medium">
                      ⭐ Featured Event
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <motion.div
                        className="flex items-center space-x-2 text-accent-600"
                        whileHover={{ scale: 1.05 }}
                      >
                        <CategoryIcon className="h-5 w-5" />
                        <span className="text-sm font-medium capitalize">{event.category}</span>
                      </motion.div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.price === 'Free' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {event.price}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-accent-600 transition-colors">
                      {event.title}
                    </h3>
                    
                    <p className="text-neutral-600 mb-4 line-clamp-2">{event.description}</p>

                    <div className="space-y-2 text-sm text-neutral-500 mb-6">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-neutral-600">
                        Speaker: <span className="font-medium">{event.speaker}</span>
                      </div>
                      <motion.button
                        className="bg-gradient-to-r from-accent-600 to-secondary-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-md transition-all duration-300 flex items-center space-x-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Ticket className="h-4 w-4" />
                        <span>Register</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;
