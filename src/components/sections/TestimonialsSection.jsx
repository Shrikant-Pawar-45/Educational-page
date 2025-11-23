import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Computer Science Graduate",
      university: "MIT",
      image: "/images/testimonials/sarah.jpg",
      rating: 5,
      text: "EduExplore helped me find the perfect computer science program at MIT. The personalized guidance and comprehensive information made my decision easy. Now I'm working at Google!",
      achievement: "Software Engineer at Google"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "MBA Graduate",
      university: "Harvard Business School",
      image: "/images/testimonials/michael.jpg",
      rating: 5,
      text: "The platform's detailed program comparisons and admission guidance were invaluable. I got into Harvard Business School and now run my own startup valued at $10M.",
      achievement: "Startup Founder - $10M Valuation"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Medical Student",
      university: "Johns Hopkins",
      image: "/images/testimonials/emily.jpg",
      rating: 5,
      text: "Finding the right medical school was overwhelming until I discovered EduExplore. Their expert counselors helped me navigate the complex admission process successfully.",
      achievement: "Medical Resident at Johns Hopkins"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Engineering Graduate",
      university: "Stanford",
      image: "/images/testimonials/david.jpg",
      rating: 5,
      text: "The scholarship information and financial aid guidance saved me thousands. I graduated debt-free from Stanford and landed my dream job at SpaceX.",
      achievement: "Aerospace Engineer at SpaceX"
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "PhD Graduate",
      university: "Oxford",
      image: "/images/testimonials/lisa.jpg",
      rating: 5,
      text: "EduExplore's international program database is unmatched. They helped me secure a full scholarship for my PhD at Oxford. Forever grateful!",
      achievement: "Research Scientist at Oxford"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 overflow-hidden">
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
            className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <Star className="h-4 w-4 mr-2" />
            Student Success Stories
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-slate-800 dark:text-white mb-4">
            What Our Students Say
          </h2>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Join thousands of successful students who found their perfect educational path with EduExplore.
          </p>
        </motion.div>

        {/* Main Testimonial Card */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 dark:border-slate-700/20"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -50 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-lg">
                  <Quote className="h-6 w-6 text-white" />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* Student Info */}
                <div className="text-center md:text-left">
                  <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto md:mx-0 mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-bold text-white">
                      {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-heading font-bold text-slate-800 dark:text-white mb-1">
                    {currentTestimonial.name}
                  </h3>
                  
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {currentTestimonial.role}
                  </p>
                  
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-3">
                    {currentTestimonial.university}
                  </p>

                  {/* Rating */}
                  <div className="flex justify-center md:justify-start space-x-1 mb-3">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Achievement Badge */}
                  <div className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-xs font-medium">
                    {currentTestimonial.achievement}
                  </div>
                </div>

                {/* Testimonial Text */}
                <div className="md:col-span-2">
                  <blockquote className="text-lg md:text-xl text-slate-700 dark:text-slate-200 leading-relaxed italic">
                    "{currentTestimonial.text}"
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <motion.button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-full shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>

          <motion.button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-full shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary-600 w-8'
                  : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>

        {/* Auto-play Control */}
        <div className="text-center mt-6">
          <motion.button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
          >
            {isAutoPlaying ? 'Pause Auto-play' : 'Resume Auto-play'}
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
