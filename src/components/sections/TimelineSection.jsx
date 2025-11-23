import { motion } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Send, 
  CheckCircle, 
  GraduationCap,
  Briefcase,
  ArrowRight
} from 'lucide-react';

const TimelineSection = () => {
  const timelineSteps = [
    {
      id: 1,
      icon: Search,
      title: "Discover Programs",
      description: "Explore thousands of programs from top universities worldwide",
      details: "Use our advanced filters to find programs that match your interests, budget, and career goals.",
      color: "primary",
      duration: "1-2 weeks"
    },
    {
      id: 2,
      icon: FileText,
      title: "Prepare Application",
      description: "Get personalized guidance on application requirements",
      details: "Our experts help you prepare documents, essays, and meet all admission requirements.",
      color: "secondary",
      duration: "2-4 weeks"
    },
    {
      id: 3,
      icon: Send,
      title: "Submit Applications",
      description: "Apply to multiple universities with confidence",
      details: "Submit applications through our streamlined process with deadline tracking.",
      color: "accent",
      duration: "1 week"
    },
    {
      id: 4,
      icon: CheckCircle,
      title: "Get Accepted",
      description: "Receive acceptance letters from your dream schools",
      details: "Track application status and receive notifications about admission decisions.",
      color: "green",
      duration: "2-6 months"
    },
    {
      id: 5,
      icon: GraduationCap,
      title: "Start Learning",
      description: "Begin your educational journey at your chosen university",
      details: "Get pre-arrival support and connect with fellow students in your program.",
      color: "purple",
      duration: "Ongoing"
    },
    {
      id: 6,
      icon: Briefcase,
      title: "Launch Career",
      description: "Graduate and start your dream career",
      details: "Access our alumni network and career services for job placement assistance.",
      color: "blue",
      duration: "Lifetime"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const stepVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const getColorClasses = (color) => {
    const colorMap = {
      primary: 'from-primary-500 to-primary-600',
      secondary: 'from-secondary-500 to-secondary-600',
      accent: 'from-accent-500 to-accent-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600',
      blue: 'from-blue-500 to-blue-600'
    };
    return colorMap[color] || colorMap.primary;
  };

  return (
    <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <GraduationCap className="h-4 w-4 mr-2" />
            Your Academic Journey
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-slate-800 dark:text-white mb-4">
            From Dream to
            <span className="block text-gradient">Reality</span>
          </h2>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Follow our proven 6-step process to transform your educational aspirations into academic success.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-500 rounded-full opacity-30"></div>

          <div className="space-y-12">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={step.id}
                className={`flex items-center ${
                  index % 2 === 0 
                    ? 'md:flex-row' 
                    : 'md:flex-row-reverse'
                } flex-col md:flex-row`}
                variants={stepVariants}
              >
                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${
                  index % 2 === 0 
                    ? 'md:pr-8 md:text-right' 
                    : 'md:pl-8 md:text-left'
                } mb-8 md:mb-0`}>
                  <motion.div
                    className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-shadow duration-300"
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    {/* Duration Badge */}
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${
                      index % 2 === 0 ? 'md:float-right md:ml-4' : 'md:float-left md:mr-4'
                    } bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300`}>
                      {step.duration}
                    </div>

                    <h3 className="text-xl md:text-2xl font-heading font-bold text-slate-800 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {step.details}
                    </p>

                    {/* Action Arrow */}
                    <motion.div
                      className={`flex items-center mt-4 text-primary-600 dark:text-primary-400 ${
                        index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                      } justify-center`}
                      whileHover={{ x: index % 2 === 0 ? -5 : 5 }}
                    >
                      {index % 2 === 0 && <ArrowRight className="h-4 w-4 md:order-2 md:ml-2" />}
                      <span className="text-sm font-medium">
                        {index === timelineSteps.length - 1 ? 'Success!' : 'Next Step'}
                      </span>
                      {index % 2 !== 0 && <ArrowRight className="h-4 w-4 ml-2" />}
                    </motion.div>
                  </motion.div>
                </div>

                {/* Timeline Node */}
                <div className="relative z-10 flex-shrink-0 order-first md:order-none">
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${getColorClasses(step.color)} rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-900`}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <step.icon className="h-8 w-8 text-white" />
                  </motion.div>

                  {/* Step Number */}
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                      {step.id}
                    </span>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Join thousands of successful students who have achieved their educational dreams with our guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-white text-primary-600 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Journey
              </motion.button>
              <motion.button
                className="border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:border-white/50 hover:bg-white/10 transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;
