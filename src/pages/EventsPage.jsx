import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mic,
  Award,
  BookOpen,
  Zap,
  Brain,
  Rocket,
  Globe
} from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

const EventsPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [hoveredEvent, setHoveredEvent] = useState(null);
  const scrollRef = useRef(null);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const events = [
    {
      id: 1,
      title: 'AI Innovation Summit 2024',
      date: '2024-01-15',
      time: '09:00 AM',
      duration: '3 days',
      location: 'Main Auditorium',
      type: 'Conference',
      category: 'summit',
      featured: true,
      attendees: 500,
      speaker: 'Dr. Andrew Ng',
      description: 'Join leading AI researchers and industry experts for groundbreaking presentations on the future of artificial intelligence.',
      image: '/api/placeholder/400/250',
      tags: ['AI', 'Innovation', 'Research'],
      month: 0
    },
    {
      id: 2,
      title: 'Quantum Computing Workshop',
      date: '2024-01-22',
      time: '02:00 PM',
      duration: '4 hours',
      location: 'Quantum Lab',
      type: 'Workshop',
      category: 'workshop',
      featured: false,
      attendees: 50,
      speaker: 'Prof. Maria Gonzalez',
      description: 'Hands-on workshop exploring quantum algorithms and their applications in machine learning.',
      image: '/api/placeholder/350/200',
      tags: ['Quantum', 'Computing', 'Workshop'],
      month: 0
    },
    {
      id: 3,
      title: 'Robotics Demo Day',
      date: '2024-02-05',
      time: '10:00 AM',
      duration: '6 hours',
      location: 'Robotics Center',
      type: 'Demo',
      category: 'demo',
      featured: true,
      attendees: 300,
      speaker: 'Multiple Presenters',
      description: 'Showcase of cutting-edge robotics projects from our research labs and student teams.',
      image: '/api/placeholder/380/220',
      tags: ['Robotics', 'Demo', 'Innovation'],
      month: 1
    },
    {
      id: 4,
      title: 'Machine Learning Masterclass',
      date: '2024-02-18',
      time: '01:00 PM',
      duration: '2 days',
      location: 'Virtual + Campus',
      type: 'Masterclass',
      category: 'education',
      featured: false,
      attendees: 200,
      speaker: 'Dr. Yann LeCun',
      description: 'Deep dive into advanced machine learning techniques with hands-on coding sessions.',
      image: '/api/placeholder/320/180',
      tags: ['Machine Learning', 'Education', 'Coding'],
      month: 1
    },
    {
      id: 5,
      title: 'AI Ethics Symposium',
      date: '2024-03-10',
      time: '09:30 AM',
      duration: '1 day',
      location: 'Ethics Hall',
      type: 'Symposium',
      category: 'symposium',
      featured: true,
      attendees: 400,
      speaker: 'Panel Discussion',
      description: 'Critical discussions on the ethical implications of AI and responsible AI development.',
      image: '/api/placeholder/360/240',
      tags: ['Ethics', 'AI', 'Philosophy'],
      month: 2
    },
    {
      id: 6,
      title: 'Startup Pitch Competition',
      date: '2024-03-25',
      time: '06:00 PM',
      duration: '3 hours',
      location: 'Innovation Hub',
      type: 'Competition',
      category: 'competition',
      featured: false,
      attendees: 150,
      speaker: 'Venture Capitalists',
      description: 'Students and researchers pitch their AI startup ideas to leading venture capitalists.',
      image: '/api/placeholder/340/190',
      tags: ['Startup', 'Competition', 'Innovation'],
      month: 2
    },
    {
      id: 7,
      title: 'Neural Networks Deep Dive',
      date: '2024-04-08',
      time: '11:00 AM',
      duration: '5 hours',
      location: 'AI Research Lab',
      type: 'Workshop',
      category: 'workshop',
      featured: false,
      attendees: 80,
      speaker: 'Dr. Geoffrey Hinton',
      description: 'Advanced workshop on neural network architectures and optimization techniques.',
      image: '/api/placeholder/300/160',
      tags: ['Neural Networks', 'Deep Learning', 'Research'],
      month: 3
    },
    {
      id: 8,
      title: 'Global AI Conference 2024',
      date: '2024-04-20',
      time: '08:00 AM',
      duration: '5 days',
      location: 'Multiple Venues',
      type: 'Conference',
      category: 'conference',
      featured: true,
      attendees: 1000,
      speaker: 'International Speakers',
      description: 'The largest AI conference bringing together researchers, industry leaders, and innovators from around the world.',
      image: '/api/placeholder/420/280',
      tags: ['Global', 'AI', 'Conference', 'International'],
      month: 3
    }
  ];

  const getEventsByMonth = (monthIndex) => {
    return events.filter(event => event.month === monthIndex);
  };

  const getEventTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'conference': return Globe;
      case 'workshop': return BookOpen;
      case 'demo': return Rocket;
      case 'masterclass': return Brain;
      case 'symposium': return Mic;
      case 'competition': return Award;
      default: return Calendar;
    }
  };

  const getEventTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'conference': return 'from-blue-500 to-blue-600';
      case 'workshop': return 'from-green-500 to-green-600';
      case 'demo': return 'from-purple-500 to-purple-600';
      case 'masterclass': return 'from-red-500 to-red-600';
      case 'symposium': return 'from-yellow-500 to-yellow-600';
      case 'competition': return 'from-pink-500 to-pink-600';
      default: return 'from-accent-500 to-secondary-900';
    }
  };

  const scrollToMonth = (direction) => {
    const newMonth = direction === 'left' 
      ? Math.max(0, selectedMonth - 1)
      : Math.min(months.length - 1, selectedMonth + 1);
    setSelectedMonth(newMonth);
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
              EVENTS
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-accent-400 font-mono mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              [ Discover, Learn, and Network with AI Leaders ]
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Navigation */}
      <section className="py-12 bg-gradient-to-b from-primary-900 to-space-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Event Calendar 2024
            </h2>
            <p className="text-accent-400 font-mono">
              [ Navigate Through Upcoming Events ]
            </p>
          </motion.div>

          {/* Horizontal Month Scroller */}
          <div className="relative">
            {/* Navigation Arrows */}
            <motion.button
              onClick={() => scrollToMonth('left')}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-900 rounded-full flex items-center justify-center animate-glow-pulse border border-accent-500/30"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={selectedMonth === 0}
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </motion.button>

            <motion.button
              onClick={() => scrollToMonth('right')}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-900 rounded-full flex items-center justify-center animate-glow-pulse border border-accent-500/30"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={selectedMonth === months.length - 1}
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </motion.button>

            {/* Month Timeline */}
            <div className="overflow-hidden mx-16">
              <motion.div
                className="flex space-x-4"
                animate={{ x: -selectedMonth * 200 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {months.map((month, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedMonth(index)}
                    className={`flex-shrink-0 w-48 p-4 rounded-2xl border transition-all duration-300 ${
                      selectedMonth === index
                        ? 'bg-gradient-to-r from-accent-500 to-secondary-900 border-accent-400 animate-glow-pulse'
                        : 'bg-glass-light backdrop-blur-lg border-accent-500/30 hover:border-accent-500/50'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-center">
                      <h3 className={`text-lg font-heading font-bold mb-2 ${
                        selectedMonth === index ? 'text-white' : 'text-accent-400'
                      }`}>
                        {month}
                      </h3>
                      <p className={`text-sm ${
                        selectedMonth === index ? 'text-white/80' : 'text-white/60'
                      }`}>
                        {getEventsByMonth(index).length} Events
                      </p>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-gradient-to-b from-space-dark to-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
              {months[selectedMonth]} Events
            </h3>
            <p className="text-accent-400 font-mono">
              [ {getEventsByMonth(selectedMonth).length} Events Scheduled ]
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {getEventsByMonth(selectedMonth).map((event, index) => {
              const IconComponent = getEventTypeIcon(event.type);
              
              return (
                <motion.div
                  key={event.id}
                  className={`relative bg-gradient-to-br from-glass-light to-glass-dark backdrop-blur-lg rounded-2xl border border-accent-500/30 overflow-hidden cursor-pointer group ${
                    event.featured ? 'animate-glow-pulse' : ''
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  onHoverStart={() => setHoveredEvent(event.id)}
                  onHoverEnd={() => setHoveredEvent(null)}
                  layout
                >
                  {/* Featured Badge */}
                  {event.featured && (
                    <div className="absolute top-4 right-4 z-10">
                      <motion.div
                        className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Star className="h-3 w-3" />
                        <span>FEATURED</span>
                      </motion.div>
                    </div>
                  )}

                  {/* Event Image/Background */}
                  <div className="relative h-48 bg-gradient-to-br from-space-dark to-primary-900 overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                        {[...Array(48)].map((_, i) => (
                          <div
                            key={i}
                            className="border border-accent-500/30 animate-cyber-flicker"
                            style={{ animationDelay: `${i * 0.05}s` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Event Type Icon */}
                    <div className="absolute top-4 left-4">
                      <motion.div
                        className={`w-12 h-12 bg-gradient-to-r ${getEventTypeColor(event.type)} rounded-xl flex items-center justify-center animate-float`}
                      >
                        <IconComponent className="h-6 w-6 text-white" />
                      </motion.div>
                    </div>

                    {/* Hover Glow Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-accent-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      animate={{
                        opacity: hoveredEvent === event.id ? 0.3 : 0
                      }}
                    />
                  </div>

                  {/* Event Content */}
                  <div className="p-6">
                    {/* Event Title */}
                    <h4 className="text-xl font-heading font-bold text-white mb-3 line-clamp-2">
                      {event.title}
                    </h4>

                    {/* Event Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-accent-400 text-sm">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      
                      <div className="flex items-center text-accent-400 text-sm">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>{event.time} • {event.duration}</span>
                      </div>
                      
                      <div className="flex items-center text-accent-400 text-sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{event.location}</span>
                      </div>
                      
                      <div className="flex items-center text-accent-400 text-sm">
                        <Users className="h-4 w-4 mr-2" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>

                    {/* Event Description */}
                    <p className="text-white/80 text-sm mb-4 line-clamp-3">
                      {event.description}
                    </p>

                    {/* Speaker */}
                    <div className="mb-4">
                      <span className="text-accent-400 text-sm font-semibold">Speaker: </span>
                      <span className="text-white text-sm">{event.speaker}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {event.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-accent-500/20 text-accent-400 rounded-lg text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.button
                      className="w-full bg-gradient-to-r from-accent-500 to-secondary-900 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300 animate-glow-pulse"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Register Now</span>
                      <ExternalLink className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* No Events Message */}
          {getEventsByMonth(selectedMonth).length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-accent-500/20 to-secondary-900/20 rounded-full flex items-center justify-center">
                <Calendar className="h-12 w-12 text-accent-500/50" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white mb-2">
                No Events Scheduled
              </h3>
              <p className="text-white/60">
                Check back later for upcoming events in {months[selectedMonth]}.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Upcoming Highlights */}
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
              Featured Events
            </h2>
            <p className="text-xl text-accent-400 font-mono">
              [ Don't Miss These Highlights ]
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.filter(event => event.featured).slice(0, 2).map((event, index) => {
              const IconComponent = getEventTypeIcon(event.type);
              
              return (
                <motion.div
                  key={event.id}
                  className="bg-gradient-to-br from-glass-light to-glass-dark backdrop-blur-lg rounded-3xl border border-accent-500/30 p-8 animate-glow-pulse"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="flex items-start space-x-6">
                    <motion.div
                      className={`w-20 h-20 bg-gradient-to-r ${getEventTypeColor(event.type)} rounded-2xl flex items-center justify-center animate-float flex-shrink-0`}
                    >
                      <IconComponent className="h-10 w-10 text-white" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-2xl font-heading font-bold text-white">
                          {event.title}
                        </h3>
                        <motion.div
                          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Star className="h-3 w-3" />
                        </motion.div>
                      </div>
                      
                      <p className="text-white/80 mb-4">
                        {event.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-accent-400 text-sm">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center text-accent-400 text-sm">
                          <Users className="h-4 w-4 mr-2" />
                          <span>{event.attendees} attendees</span>
                        </div>
                        <div className="flex items-center text-accent-400 text-sm">
                          <Clock className="h-4 w-4 mr-2" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center text-accent-400 text-sm">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      
                      <motion.button
                        className="bg-gradient-to-r from-accent-500 to-secondary-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 animate-glow-pulse"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>Learn More</span>
                        <ExternalLink className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default EventsPage;
