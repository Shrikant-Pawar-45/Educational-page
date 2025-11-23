import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  User,
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Navigation,
  Building,
  Car,
  Coffee,
  Wifi,
  Shield,
  Zap,
  Brain,
  Cpu,
  Bot,
  Atom,
  Network,
  Database
} from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });
  const [focusedField, setFocusedField] = useState(null);
  const [selectedMapLocation, setSelectedMapLocation] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          inquiryType: 'general'
        });
      }, 3000);
    }, 2000);
  };

  // Campus map locations
  const campusLocations = [
    {
      id: 1,
      name: 'Main Building',
      icon: Building,
      position: { x: 40, y: 30 },
      description: 'Administrative offices, lecture halls, and student services',
      color: 'from-accent-500 to-secondary-900'
    },
    {
      id: 2,
      name: 'AI Research Labs',
      icon: Brain,
      position: { x: 60, y: 45 },
      description: 'State-of-the-art AI and machine learning research facilities',
      color: 'from-secondary-900 to-accent-500'
    },
    {
      id: 3,
      name: 'Quantum Computing Center',
      icon: Atom,
      position: { x: 25, y: 60 },
      description: 'Advanced quantum computing research and development',
      color: 'from-primary-600 to-accent-500'
    },
    {
      id: 4,
      name: 'Robotics Workshop',
      icon: Bot,
      position: { x: 75, y: 25 },
      description: 'Robotics engineering and autonomous systems lab',
      color: 'from-accent-500 to-primary-600'
    },
    {
      id: 5,
      name: 'Data Center',
      icon: Database,
      position: { x: 50, y: 70 },
      description: 'High-performance computing and data storage facility',
      color: 'from-secondary-900 to-primary-600'
    },
    {
      id: 6,
      name: 'Innovation Hub',
      icon: Zap,
      position: { x: 30, y: 40 },
      description: 'Student collaboration space and startup incubator',
      color: 'from-accent-500 to-secondary-900'
    },
    {
      id: 7,
      name: 'Student Cafeteria',
      icon: Coffee,
      position: { x: 45, y: 55 },
      description: 'Dining facilities and social gathering space',
      color: 'from-primary-600 to-secondary-900'
    },
    {
      id: 8,
      name: 'Parking Area',
      icon: Car,
      position: { x: 15, y: 75 },
      description: 'Secure parking facilities for students and staff',
      color: 'from-secondary-900 to-accent-500'
    }
  ];

  // Floating contact icons
  const floatingIcons = [
    { icon: Mail, delay: 0, position: { x: 10, y: 20 }, action: 'email' },
    { icon: Phone, delay: 0.2, position: { x: 85, y: 15 }, action: 'phone' },
    { icon: MapPin, delay: 0.4, position: { x: 15, y: 80 }, action: 'location' },
    { icon: MessageSquare, delay: 0.6, position: { x: 90, y: 75 }, action: 'chat' },
    { icon: Navigation, delay: 0.8, position: { x: 5, y: 50 }, action: 'directions' },
    { icon: Wifi, delay: 1.0, position: { x: 95, y: 45 }, action: 'wifi' }
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "info@nexusai.edu",
      subDetails: "admissions@nexusai.edu",
      color: "primary"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      subDetails: "+1 (555) 987-6543",
      color: "secondary"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "123 Education Street",
      subDetails: "San Francisco, CA 94102",
      color: "accent"
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: "Mon - Fri: 9:00 AM - 6:00 PM",
      subDetails: "Sat: 10:00 AM - 4:00 PM",
      color: "purple"
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "blue" },
    { icon: Twitter, href: "#", label: "Twitter", color: "sky" },
    { icon: Instagram, href: "#", label: "Instagram", color: "pink" },
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "indigo" }
  ];

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'admissions', label: 'Admissions' },
    { value: 'programs', label: 'Programs Information' },
    { value: 'partnerships', label: 'Partnerships' },
    { value: 'support', label: 'Technical Support' }
  ];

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
              <MessageCircle className="h-4 w-4 mr-2" />
              Get in Touch
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Contact
              <span className="block text-accent-400">EduExplore</span>
            </h1>
            
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Have questions about our programs or need guidance on your educational journey? 
              We're here to help you every step of the way.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="card text-center p-6 group hover:shadow-2xl"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-${info.color}-500 to-${info.color}-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-slate-800 mb-2">
                  {info.title}
                </h3>
                <p className="text-slate-600 font-medium">{info.details}</p>
                <p className="text-slate-500 text-sm">{info.subDetails}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-slate-50 rounded-2xl p-8">
                <h2 className="text-3xl font-heading font-bold text-slate-800 mb-6">
                  Send us a Message
                </h2>
                <p className="text-slate-600 mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  {/* Phone & Inquiry Type */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Inquiry Type
                      </label>
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        {inquiryTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="What's this about?"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                      isSubmitted
                        ? 'bg-green-500 text-white'
                        : isSubmitting
                        ? 'bg-slate-400 text-white cursor-not-allowed'
                        : 'btn-primary'
                    }`}
                    whileHover={!isSubmitting && !isSubmitted ? { scale: 1.02 } : {}}
                    whileTap={!isSubmitting && !isSubmitted ? { scale: 0.98 } : {}}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="h-5 w-5" />
                        <span>Message Sent!</span>
                      </>
                    ) : isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="bg-slate-100 rounded-2xl h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-600">Interactive Map</p>
                  <p className="text-sm text-slate-500">123 Education Street, San Francisco, CA</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 rounded-xl p-6 text-center">
                  <Users className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-primary-600">24/7</div>
                  <div className="text-sm text-slate-600">Support Available</div>
                </div>
                <div className="bg-secondary-50 rounded-xl p-6 text-center">
                  <Globe className="h-8 w-8 text-secondary-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-secondary-600">50+</div>
                  <div className="text-sm text-slate-600">Countries Served</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-slate-50 rounded-2xl p-6">
                <h3 className="text-lg font-heading font-semibold text-slate-800 mb-4">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      className={`w-12 h-12 bg-${social.color}-500 hover:bg-${social.color}-600 text-white rounded-xl flex items-center justify-center transition-colors duration-200`}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                </div>
                <p className="text-sm text-slate-600 mt-4">
                  Stay updated with the latest educational opportunities and news.
                </p>
              </div>

              {/* FAQ Link */}
              <div className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-heading font-semibold mb-2">
                  Frequently Asked Questions
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  Find quick answers to common questions about our programs and services.
                </p>
                <motion.button
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View FAQ
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default ContactPage;
