import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  FileText, 
  Calendar, 
  CheckCircle, 
  User, 
  Mail, 
  Phone, 
  Upload,
  Clock,
  Award,
  ArrowRight,
  Star,
  Users,
  BookOpen,
  Target,
  Send,
  Menu,
  X
} from 'lucide-react';

const AdmissionsPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    program: '',
    experience: '',
    motivation: '',
    documents: []
  });
  const [focusedField, setFocusedField] = useState(null);

  const admissionSteps = [
    {
      id: 1,
      title: 'Submit Application',
      icon: FileText,
      color: 'from-accent-600 to-secondary-600',
      details: 'Fill out the online application form with your personal information and academic background.',
      duration: '30-45 mins',
      status: 'pending'
    },
    {
      id: 2,
      title: 'Document Upload',
      icon: Upload,
      color: 'from-accent-500 to-secondary-500',
      details: 'Upload required documents including transcripts, recommendation letters, and test scores.',
      duration: '1-2 days',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Application Review',
      icon: CheckCircle,
      color: 'from-secondary-600 to-accent-600',
      details: 'Our admissions team will review your application and documents.',
      duration: '2-3 weeks',
      status: 'pending'
    },
    {
      id: 4,
      title: 'Interview',
      icon: User,
      color: 'from-secondary-500 to-accent-500',
      details: 'Selected candidates will be invited for an online or in-person interview.',
      duration: '1 hour',
      status: 'pending'
    },
    {
      id: 5,
      title: 'Final Decision',
      icon: Star,
      color: 'from-accent-600 to-secondary-600',
      details: 'Receive your admissions decision and next steps.',
      duration: '1-2 weeks',
      status: 'pending'
    }
  ];

  const programs = [
    'Artificial Intelligence & Machine Learning',
    'Data Science & Analytics',
    'Robotics Engineering',
    'Computer Vision & Image Processing',
    'Natural Language Processing',
    'Quantum Computing',
    'Cybersecurity & AI Ethics'
  ];

  const getStepStatus = (step) => {
    if (step.id < currentStep) return 'completed';
    if (step.id === currentStep) return 'current';
    return 'pending';
  };

  const getStepColor = (status) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-500/20';
      case 'current':
        return 'border-accent-500 bg-accent-500/20';
      default:
        return 'border-gray-500 bg-gray-500/20';
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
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
              <Link to="/admissions" className="font-medium text-accent-600">Admissions</Link>
              <Link to="/research" className="font-medium text-neutral-700 hover:text-accent-600">Research</Link>
              <Link to="/events" className="font-medium text-neutral-700 hover:text-accent-600">Events</Link>
              <Link to="/gallery" className="font-medium text-neutral-700 hover:text-accent-600">Gallery</Link>
              <Link to="/contact" className="font-medium text-neutral-700 hover:text-accent-600">Contact</Link>
            </nav>
            
            <Link
              to="/contact"
              className="bg-gradient-to-r from-accent-600 to-secondary-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:from-accent-700 hover:to-secondary-700"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </header>
      {/* Hero Section */}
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
              Join Our Community
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Begin your journey towards academic excellence and innovation
            </p>
            <motion.button
              className="bg-white text-accent-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="h-5 w-5" />
              <span>Start Application</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Admission Process Steps */}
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
            {[
              { icon: Users, value: '5K+', label: 'Students' },
              { icon: Award, value: '95%', label: 'Success Rate' },
              { icon: Target, value: '80+', label: 'Countries' },
              { icon: BookOpen, value: '100+', label: 'Programs' }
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

      {/* Admission Process Steps */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-900 mb-4">
              Admission Process
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Your path to joining our innovative learning community
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="relative mb-16">
            <div className="flex justify-between items-center">
              {admissionSteps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center relative z-10">
                  <motion.div
                    className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mb-4 ${getStepColor(getStepStatus(step))}`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <step.icon className="h-8 w-8 text-accent-600" />
                  </motion.div>
                  <span className="text-primary-900 text-sm font-medium text-center">
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Connecting Line */}
            <div className="absolute top-8 left-8 right-8 h-0.5 bg-neutral-200">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-500 to-secondary-500"
                initial={{ width: '0%' }}
                whileInView={{ width: `${(currentStep / (admissionSteps.length - 1)) * 100}%` }}
                transition={{ duration: 2, delay: 0.5 }}
                viewport={{ once: true }}
              />
            </div>
          </div>

          {/* Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {admissionSteps.map((step, index) => (
              <motion.div
                key={step.id}
                className="bg-white shadow-sm hover:shadow-md transition-all duration-300 rounded-xl p-6 border border-neutral-200"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <motion.div
                  className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mb-4`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <step.icon className="h-6 w-6 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-heading font-bold text-primary-900 mb-2">
                  Step {step.id}: {step.title}
                </h3>
                
                <p className="text-neutral-600 mb-4">
                  {step.details}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-accent-600 font-medium inline-flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {step.duration}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    getStepStatus(step) === 'completed' 
                      ? 'bg-green-100 text-green-700' 
                      : getStepStatus(step) === 'current'
                      ? 'bg-accent-100 text-accent-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}>
                    {getStepStatus(step) === 'completed' ? 'Completed' : getStepStatus(step) === 'current' ? 'In Progress' : 'Pending'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-900 mb-4">
              Start Your Application
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Take the first step towards your future in innovation
            </p>
          </motion.div>

          <motion.form
            className="bg-white shadow-lg rounded-2xl border border-neutral-200 p-8"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Personal Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-heading font-bold text-primary-900 mb-6 flex items-center">
                <User className="h-6 w-6 text-accent-600 mr-3" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                >
                  <input
                    type="text"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    onFocus={() => setFocusedField('firstName')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 placeholder-neutral-500 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300"
                  />
                  <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                    First Name
                  </label>
                </motion.div>

                {/* Last Name */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                >
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    onFocus={() => setFocusedField('lastName')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 placeholder-neutral-500 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300"
                  />
                  <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                    Last Name
                  </label>
                </motion.div>

                {/* Email */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                >
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 placeholder-neutral-500 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300"
                  />
                  <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                    Email Address
                  </label>
                </motion.div>

                {/* Phone */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                >
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 placeholder-neutral-500 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300"
                  />
                  <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                    Phone Number
                  </label>
                </motion.div>
              </div>
            </div>

            {/* Program Selection */}
            <div className="mb-8">
              <h3 className="text-2xl font-heading font-bold text-primary-900 mb-6 flex items-center">
                <GraduationCap className="h-6 w-6 text-accent-600 mr-3" />
                Program Selection
              </h3>
              
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
              >
                <select
                  value={formData.program}
                  onChange={(e) => handleInputChange('program', e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300"
                >
                  <option value="">Select a Program</option>
                  {programs.map((program, index) => (
                    <option key={index} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
                <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                  Choose Program
                </label>
              </motion.div>
            </div>

            {/* Experience & Motivation */}
            <div className="mb-8 space-y-6">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.01 }}
              >
                <textarea
                  placeholder="Tell us about your relevant experience..."
                  value={formData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  rows={4}
                  className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 placeholder-neutral-500 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300 resize-none"
                />
                <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                  Relevant Experience
                </label>
              </motion.div>

              <motion.div
                className="relative"
                whileHover={{ scale: 1.01 }}
              >
                <textarea
                  placeholder="Why do you want to join our institution?"
                  value={formData.motivation}
                  onChange={(e) => handleInputChange('motivation', e.target.value)}
                  rows={4}
                  className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-3 text-primary-900 placeholder-neutral-500 focus:border-accent-500 focus:ring-accent-500 focus:ring-1 outline-none transition-all duration-300 resize-none"
                />
                <label className="absolute left-4 -top-2.5 text-sm text-accent-600 bg-white px-2">
                  Motivation Statement
                </label>
              </motion.div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-accent-600 to-secondary-600 text-white py-4 rounded-xl font-semibold text-lg inline-flex items-center justify-center space-x-3 hover:from-accent-700 hover:to-secondary-700 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send className="h-5 w-5" />
              <span>Submit Application</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </motion.form>
        </div>
      </section>
    </div>
  );
};

export default AdmissionsPage;
