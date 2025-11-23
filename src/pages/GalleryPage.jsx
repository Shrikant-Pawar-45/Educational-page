import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Eye,
  Calendar,
  Tag,
  Camera,
  Video,
  Image as ImageIcon,
  Play
} from 'lucide-react';
import PageWrapper from '../components/common/PageWrapper';

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All Media', count: 48 },
    { id: 'campus', name: 'Campus Life', count: 15 },
    { id: 'labs', name: 'Research Labs', count: 12 },
    { id: 'events', name: 'Events', count: 18 },
    { id: 'graduation', name: 'Graduation', count: 8 },
    { id: 'innovation', name: 'Innovation', count: 10 },
    { id: 'videos', name: 'Videos', count: 6 }
  ];

  const galleryItems = [
    {
      id: 1,
      title: 'AI Research Lab',
      category: 'labs',
      type: 'image',
      image: '/api/placeholder/400/300',
      description: 'Students working on cutting-edge AI research projects in our state-of-the-art laboratory.',
      date: '2024-01-15',
      tags: ['Research', 'AI', 'Laboratory'],
      size: 'large',
      featured: true
    },
    {
      id: 2,
      title: 'Campus Innovation Hub',
      category: 'campus',
      type: 'image',
      image: '/api/placeholder/300/400',
      description: 'The heart of innovation where students collaborate on breakthrough technologies.',
      date: '2024-01-20',
      tags: ['Campus', 'Innovation', 'Collaboration'],
      size: 'tall',
      featured: false
    },
    {
      id: 3,
      title: 'Quantum Computing Demo',
      category: 'events',
      type: 'video',
      image: '/api/placeholder/500/300',
      description: 'Live demonstration of quantum computing applications in machine learning.',
      date: '2024-02-05',
      tags: ['Quantum', 'Computing', 'Demo'],
      duration: '5:32',
      size: 'wide',
      featured: true
    },
    {
      id: 4,
      title: 'Robotics Workshop',
      category: 'events',
      type: 'image',
      image: '/api/placeholder/350/250',
      description: 'Hands-on robotics workshop with autonomous systems and AI integration.',
      date: '2024-02-12',
      tags: ['Robotics', 'Workshop', 'AI'],
      size: 'medium',
      featured: false
    },
    {
      id: 5,
      title: 'Graduation Ceremony 2024',
      category: 'graduation',
      type: 'image',
      image: '/api/placeholder/600/400',
      description: 'Celebrating our graduates as they embark on their AI careers.',
      date: '2024-03-15',
      tags: ['Graduation', 'Ceremony', 'Achievement'],
      size: 'large',
      featured: true
    },
    {
      id: 6,
      title: 'Neural Network Visualization',
      category: 'innovation',
      type: 'image',
      image: '/api/placeholder/300/300',
      description: 'Interactive visualization of deep neural network architectures.',
      date: '2024-02-28',
      tags: ['Neural Networks', 'Visualization', 'AI'],
      size: 'square',
      featured: false
    },
    {
      id: 7,
      title: 'Student Life at Nexus AI',
      category: 'campus',
      type: 'video',
      image: '/api/placeholder/400/300',
      description: 'A day in the life of students at Nexus AI University.',
      date: '2024-01-30',
      tags: ['Campus', 'Students', 'Life'],
      duration: '3:45',
      size: 'medium',
      featured: false
    },
    {
      id: 8,
      title: 'AI Ethics Symposium',
      category: 'events',
      type: 'image',
      image: '/api/placeholder/450/300',
      description: 'Panel discussion on the ethical implications of artificial intelligence.',
      date: '2024-03-10',
      tags: ['Ethics', 'AI', 'Symposium'],
      size: 'wide',
      featured: false
    },
    {
      id: 9,
      title: 'Computer Vision Lab',
      category: 'labs',
      type: 'image',
      image: '/api/placeholder/300/450',
      description: 'Advanced computer vision research with real-time object detection.',
      date: '2024-02-20',
      tags: ['Computer Vision', 'Research', 'Lab'],
      size: 'tall',
      featured: false
    },
    {
      id: 10,
      title: 'Innovation Showcase',
      category: 'innovation',
      type: 'image',
      image: '/api/placeholder/500/350',
      description: 'Students presenting their innovative AI solutions to industry leaders.',
      date: '2024-03-05',
      tags: ['Innovation', 'Showcase', 'Industry'],
      size: 'wide',
      featured: true
    },
    {
      id: 11,
      title: 'Virtual Reality Lab',
      category: 'labs',
      type: 'video',
      image: '/api/placeholder/400/400',
      description: 'Immersive VR experiences powered by AI and machine learning.',
      date: '2024-02-15',
      tags: ['VR', 'AI', 'Immersive'],
      duration: '4:20',
      size: 'square',
      featured: false
    },
    {
      id: 12,
      title: 'Campus Architecture',
      category: 'campus',
      type: 'image',
      image: 'https://i.postimg.cc/nrJVSdKn/undefined.jpg',
      description: 'Modern architectural design of our futuristic campus buildings.',
      date: '2024-01-10',
      tags: ['Architecture', 'Campus', 'Design'],
      size: 'tall',
      featured: false
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const getSizeClass = (size) => {
    switch (size) {
      case 'large': return 'col-span-2 row-span-2';
      case 'wide': return 'col-span-2 row-span-1';
      case 'tall': return 'col-span-1 row-span-2';
      case 'square': return 'col-span-1 row-span-1';
      case 'medium': return 'col-span-1 row-span-1';
      default: return 'col-span-1 row-span-1';
    }
  };

  const openLightbox = (item, index) => {
    setLightboxImage(item);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const navigateLightbox = (direction) => {
    const newIndex = direction === 'prev' 
      ? (currentImageIndex - 1 + filteredItems.length) % filteredItems.length
      : (currentImageIndex + 1) % filteredItems.length;
    
    setCurrentImageIndex(newIndex);
    setLightboxImage(filteredItems[newIndex]);
  };

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-custom-darkPurple via-custom-lightPurple to-custom-palePurple overflow-hidden">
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
              GALLERY
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-accent-400 font-mono mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              [ Capturing Innovation and Excellence ]
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-gradient-to-b from-custom-darkPurple to-custom-lightPurple">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-custom-darkPurple to-custom-lightPurple text-white animate-glow-pulse'
                    : 'bg-custom-lightGray backdrop-blur-lg text-custom-darkPurple border border-custom-lightPurple hover:bg-custom-palePurple/10'
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  selectedCategory === category.id ? 'bg-white/20' : 'bg-accent-500/20'
                }`}>
                  {category.count}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-20 bg-gradient-to-b from-space-dark to-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[200px]"
            layout
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className={`${getSizeClass(item.size)} relative bg-gradient-to-br from-glass-light to-glass-dark backdrop-blur-lg rounded-2xl border border-accent-500/30 overflow-hidden cursor-pointer group ${
                  item.featured ? 'animate-glow-pulse' : ''
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => openLightbox(item, index)}
                layout
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('${item.image}')`
                  }}
                />

                {/* Featured Badge */}
                {item.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <motion.div
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      FEATURED
                    </motion.div>
                  </div>
                )}

                {/* Media Type Icon */}
                <div className="absolute top-4 left-4 z-10">
                  <motion.div
                    className="w-10 h-10 bg-black/50 backdrop-blur-lg rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.type === 'video' ? (
                      <Video className="h-5 w-5 text-white" />
                    ) : (
                      <ImageIcon className="h-5 w-5 text-white" />
                    )}
                  </motion.div>
                </div>

                {/* Video Duration */}
                {item.type === 'video' && item.duration && (
                  <div className="absolute top-4 left-16 z-10">
                    <div className="bg-black/70 text-white px-2 py-1 rounded text-xs font-mono">
                      {item.duration}
                    </div>
                  </div>
                )}

                {/* Play Button for Videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <motion.div
                      className="w-16 h-16 bg-accent-500/80 backdrop-blur-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Play className="h-8 w-8 text-white ml-1" />
                    </motion.div>
                  </div>
                )}

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />

                  {/* Content */}
                  <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-heading font-bold text-white mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    
                    <p className="text-white/80 text-sm mb-3 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-accent-500/20 text-accent-400 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Date and View Icon */}
                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center text-white/60 text-xs">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                      <motion.div
                        className="w-8 h-8 bg-accent-500/80 rounded-full flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                      >
                        <ZoomIn className="h-4 w-4 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-200 z-10"
              onClick={closeLightbox}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-6 w-6" />
            </motion.button>

            {/* Navigation Buttons */}
            <motion.button
              className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-200 z-10"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox('prev');
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="h-6 w-6" />
            </motion.button>

            <motion.button
              className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-200 z-10"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox('next');
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="h-6 w-6" />
            </motion.button>

            {/* Lightbox Content */}
            <motion.div
              className="max-w-5xl w-full max-h-full flex flex-col"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image/Video Container */}
              <div className="relative bg-black rounded-2xl overflow-hidden mb-6">
                {lightboxImage.type === 'video' ? (
                  <div className="relative aspect-video bg-gradient-to-br from-space-dark to-primary-900 flex items-center justify-center">
                    <motion.div
                      className="w-24 h-24 bg-accent-500/80 backdrop-blur-lg rounded-full flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Play className="h-12 w-12 text-white ml-1" />
                    </motion.div>
                    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                      {lightboxImage.duration}
                    </div>
                  </div>
                ) : (
                  <img
                    src={lightboxImage.image}
                    alt={lightboxImage.title}
                    className="w-full h-auto max-h-[70vh] object-contain"
                  />
                )}
              </div>

              {/* Image Details */}
              <motion.div
                className="bg-gradient-to-r from-glass-light to-glass-dark backdrop-blur-lg rounded-2xl border border-accent-500/30 p-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-white mb-2">
                      {lightboxImage.title}
                    </h2>
                    <p className="text-white/80 mb-4">
                      {lightboxImage.description}
                    </p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <motion.button
                      className="w-10 h-10 bg-accent-500/20 backdrop-blur-lg rounded-full flex items-center justify-center text-accent-400 hover:bg-accent-500/30 transition-colors duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Download className="h-5 w-5" />
                    </motion.button>
                    <motion.button
                      className="w-10 h-10 bg-accent-500/20 backdrop-blur-lg rounded-full flex items-center justify-center text-accent-400 hover:bg-accent-500/30 transition-colors duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Share2 className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {lightboxImage.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-accent-500/20 text-accent-400 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center text-white/60 text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{new Date(lightboxImage.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default GalleryPage;
