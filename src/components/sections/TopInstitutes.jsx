import { motion } from 'framer-motion';
import { 
  Trophy, 
  Users, 
  Award, 
  BookOpen, 
  ExternalLink,
  Star,
  MapPin,
  TrendingUp
} from 'lucide-react';
import { topInstitutesData } from '../../data/institutesData';
import Accordion from '../accordion/Accordion';

const TopInstitutes = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const topThreeInstitutes = topInstitutesData.slice(0, 3);

  // Accordion data for detailed information
  const accordionItems = topInstitutesData.map((institute, index) => ({
    id: institute.id,
    title: `${institute.ranking}. ${institute.name}`,
    icon: Trophy,
    defaultOpen: index === 0,
    content: (
      <div className="space-y-6">
        {/* Institute Overview */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-slate-800 mb-3">About</h4>
            <p className="text-slate-600 mb-4">{institute.description}</p>
            <div className="flex items-center space-x-4 text-sm text-slate-600">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-primary-500" />
                <span>{institute.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Award className="h-4 w-4 text-accent-500" />
                <span>Rank #{institute.ranking}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-800 mb-3">Key Statistics</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-lg">
                <div className="text-lg font-bold text-primary-600">{institute.stats.students}</div>
                <div className="text-sm text-slate-600">Students</div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg">
                <div className="text-lg font-bold text-secondary-600">{institute.stats.faculty}</div>
                <div className="text-sm text-slate-600">Faculty</div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg">
                <div className="text-lg font-bold text-accent-600">{institute.stats.researchBudget}</div>
                <div className="text-sm text-slate-600">Research Budget</div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg">
                <div className="text-lg font-bold text-green-600">{institute.stats.nobelPrizes}</div>
                <div className="text-sm text-slate-600">Nobel Prizes</div>
              </div>
            </div>
          </div>
        </div>

        {/* Specialties */}
        <div>
          <h4 className="font-semibold text-slate-800 mb-3">Specialties</h4>
          <div className="flex flex-wrap gap-2">
            {institute.specialties.map((specialty, idx) => (
              <span
                key={idx}
                className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h4 className="font-semibold text-slate-800 mb-3">Key Achievements</h4>
          <ul className="space-y-2">
            {institute.achievements.map((achievement, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <Star className="h-4 w-4 text-accent-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600 text-sm">{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }));

  return (
    <section id="institutes" className="py-20 bg-white">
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
            className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <Trophy className="h-4 w-4 mr-2" />
            World Rankings
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-slate-800 mb-4">
            Top Global <span className="text-gradient">Institutes</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover the world's most prestigious educational institutions that have shaped 
            generations of leaders, innovators, and Nobel Prize winners.
          </p>
        </motion.div>

        {/* Top 3 Institutes Showcase */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {topThreeInstitutes.map((institute, index) => (
            <motion.div
              key={institute.id}
              className="relative group"
              variants={cardVariants}
              whileHover={{ y: -8 }}
            >
              {/* Ranking Badge */}
              <div className="absolute -top-4 -left-4 z-10">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                  index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                  'bg-gradient-to-r from-amber-600 to-amber-800'
                }`}>
                  #{institute.ranking}
                </div>
              </div>

              <div className="card h-full p-6 pt-8">
                {/* Institute Header */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-slate-800 mb-2">
                    {institute.shortName}
                  </h3>
                  <p className="text-slate-600 text-sm">{institute.location}</p>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary-600">{institute.stats.students}</div>
                    <div className="text-xs text-slate-600">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-secondary-600">{institute.stats.nobelPrizes}</div>
                    <div className="text-xs text-slate-600">Nobel Prizes</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {institute.description}
                </p>

                {/* Top Specialties */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-slate-800 mb-2">Top Specialties</h4>
                  <div className="flex flex-wrap gap-1">
                    {institute.specialties.slice(0, 3).map((specialty, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <motion.button
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Learn More</span>
                  <ExternalLink className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Information Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-slate-800 mb-4">
              Complete Rankings & Details
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Explore comprehensive information about each institute, including statistics, 
              specialties, and achievements that make them world leaders in education.
            </p>
          </div>

          <Accordion items={accordionItems} />
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-8 text-white">
            <TrendingUp className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-heading font-bold mb-4">
              Ready to Join the Elite?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Take the first step towards your academic excellence. Get personalized guidance 
              to find the perfect program at these world-renowned institutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-white text-primary-600 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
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

export default TopInstitutes;
