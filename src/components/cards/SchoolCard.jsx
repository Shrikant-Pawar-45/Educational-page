import { motion } from 'framer-motion';
import { 
  MapPin, 
  Users, 
  Star, 
  Calendar, 
  ExternalLink, 
  BookOpen,
  DollarSign
} from 'lucide-react';

const SchoolCard = ({ school, index = 0 }) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut"
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      className="card group cursor-pointer overflow-hidden"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, margin: "-50px" }}
    >
      {/* School Logo/Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-secondary-600/20"
          variants={imageVariants}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-600">
              {school.name.charAt(0)}
            </span>
          </div>
        </div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium text-slate-700">{school.rating}</span>
        </div>

        {/* Type Badge */}
        <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
          {school.type}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* School Name and Location */}
        <div className="mb-4">
          <h3 className="text-xl font-heading font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors duration-200">
            {school.name}
          </h3>
          <div className="flex items-center text-slate-600 text-sm">
            <MapPin className="h-4 w-4 mr-1 text-primary-500" />
            {school.location}
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {school.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-secondary-500" />
            <span className="text-sm text-slate-600">{school.students}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-accent-500" />
            <span className="text-sm text-slate-600">{school.established}</span>
          </div>
        </div>

        {/* Tuition */}
        <div className="flex items-center space-x-2 mb-4">
          <DollarSign className="h-4 w-4 text-green-500" />
          <span className="text-sm font-medium text-slate-700">{school.tuition}</span>
        </div>

        {/* Programs Preview */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen className="h-4 w-4 text-primary-500" />
            <span className="text-sm font-medium text-slate-700">Top Programs</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {school.programs.slice(0, 3).map((program, idx) => (
              <span
                key={idx}
                className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-xs"
              >
                {program}
              </span>
            ))}
            {school.programs.length > 3 && (
              <span className="text-xs text-slate-500 px-2 py-1">
                +{school.programs.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <motion.button
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>View Programs</span>
          </motion.button>
          <motion.a
            href={school.website}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 border border-slate-300 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-all duration-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink className="h-4 w-4 text-slate-600" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default SchoolCard;
