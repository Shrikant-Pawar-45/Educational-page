import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Image as ImageIcon, 
  Play, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Camera,
  Video,
  Award,
  Users,
  Calendar,
  Download,
  Heart,
  Share2,
  Filter
} from 'lucide-react';

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All Media', count: 48 },
    { id: 'campus', name: 'Campus Life', count: 15 },
    { id: 'events', name: 'Events', count: 12 },
    { id: 'graduation', name: 'Graduation', count: 8 },
    { id: 'research', name: 'Research Labs', count: 7 },
    { id: 'sports', name: 'Sports', count: 6 }
  ];

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      category: 'campus',
      title: 'Modern Campus Architecture',
      description: 'Our state-of-the-art campus buildings designed for collaborative learning',
      image: 'https://i.postimg.cc/nrJVSdKn/undefined.jpg',
      thumbnail: 'https://i.postimg.cc/nrJVSdKn/undefined.jpg',
      date: '2024-03-15',
      likes: 124,
      featured: true
    },
    {
      id: 2,
      type: 'video',
      category: 'events',
      title: 'AI Innovation Summit Highlights',
      description: 'Key moments from our annual AI Innovation Summit',
      image: 'https://i.postimg.cc/rwMT60rX/2025ai-summit-web-249.webp',
      thumbnail: 'https://i.postimg.cc/qv4rfh3r/The-AI-Summit-London-2024-2122.webp',
      date: '2024-03-10',
      likes: 89,
      duration: '3:45'
    },
    {
      id: 3,
      type: 'image',
      category: 'graduation',
      title: 'Class of 2024 Ceremony',
      description: 'Celebrating our graduates and their achievements',
      image: 'https://i.postimg.cc/ZqPJBPzC/20250511b-commencement444-1024x683.jpg',
      thumbnail: 'https://i.postimg.cc/dtFmGwC7/2024-COMMENCEMENT-1200-800.png',
      date: '2024-03-08',
      likes: 256,
      featured: true
    },
    {
      id: 4,
      type: 'image',
      category: 'research',
      title: 'Quantum Computing Lab',
      description: 'Students working on cutting-edge quantum research',
      image: 'https://i.postimg.cc/nrNLYHRF/istockphoto-1455925126-612x612.jpg',
      thumbnail: 'https://i.postimg.cc/SN59D42f/istockphoto-2211414345-612x612.jpg',
      date: '2024-03-05',
      likes: 67
    },
    {
      id: 5,
      type: 'image',
      category: 'campus',
      title: 'Student Collaboration Space',
      description: 'Modern study areas designed for teamwork and innovation',
      image: 'https://i.postimg.cc/Bn1kY2pp/gettyimages-2094340406-612x612.jpg',
      thumbnail: 'https://i.postimg.cc/WbrZWKMx/how-to-equip-your-higher-education-collaboration-spaces-for-student-success-header.webp',
      date: '2024-03-03',
      likes: 98
    },
    {
      id: 6,
      type: 'video',
      category: 'sports',
      title: 'Annual Sports Tournament',
      description: 'Highlights from our inter-departmental sports competition',
      image: 'https://i.postimg.cc/HkCRNVNG/gettyimages-1360147763-612x612.jpg',
      thumbnail: 'https://i.postimg.cc/tTrBCgDV/unnamed.jpg',
      date: '2024-03-01',
      likes: 145,
      duration: '2:30'
    },
    {
      id: 7,
      type: 'image',
      category: 'events',
      title: 'Tech Career Fair 2024',
      description: 'Students networking with industry professionals',
      image: 'https://i.postimg.cc/Bn1kY2pp/gettyimages-2094340406-612x612.jpg',
      thumbnail: 'https://i.postimg.cc/T2Vr91nR/top-5-simple-networking-tips-for-students.png',
      date: '2024-02-28',
      likes: 178
    },
    {
      id: 8,
      type: 'image',
      category: 'research',
      title: 'AI Research Showcase',
      description: 'Faculty presenting breakthrough AI research findings',
      image: 'https://i.postimg.cc/MpVxcCh9/senior-female-professor.webp',
      thumbnail: 'https://i.postimg.cc/cCL4wFQT/Bid-Data.webp',
      date: '2024-02-25',
      likes: 134,
      featured: true
    },
    {
      id: 9,
      type: 'image',
      category: 'campus',
      title: 'Library Study Sessions',
      description: 'Students utilizing our 24/7 digital library resources',
      image: 'https://i.postimg.cc/TwzvYQtf/free-photo-of-students-studying-in-new-york-public-library.webp',
      thumbnail: 'https://i.postimg.cc/Bn0ZCZc3/senate-house-library-960.jpg',
      date: '2024-02-22',
      likes: 87
    }
  ];

  const stats = [
    { icon: ImageIcon, value: '1000+', label: 'Photos', delay: 0.2 },
    { icon: Video, value: '150+', label: 'Videos', delay: 0.4 },
    { icon: Award, value: '50+', label: 'Events Covered', delay: 0.6 },
    { icon: Users, value: '5K+', label: 'People Featured', delay: 0.8 }
  ];

  const filteredItems = galleryItems.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  const openLightbox = (item, index) => {
    setSelectedImage(item);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const newIndex = direction === 'next' 
      ? (currentImageIndex + 1) % filteredItems.length
      : (currentImageIndex - 1 + filteredItems.length) % filteredItems.length;
    
    setCurrentImageIndex(newIndex);
    setSelectedImage(filteredItems[newIndex]);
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
              <Link to="/events" className="font-medium text-neutral-700 hover:text-accent-600">Events</Link>
              <Link to="/gallery" className="font-medium text-accent-600">Gallery</Link>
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
              Photo Gallery
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Explore moments that capture the essence of our vibrant campus community
            </p>
            <motion.button
              className="bg-white text-accent-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Camera className="h-5 w-5" />
              <span>View Collection</span>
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

      {/* Category Filter */}
      <section className="py-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {categories.map((category, index) => (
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

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="break-inside-avoid bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-neutral-200 overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onClick={() => openLightbox(item, index)}
              >
                <div className="relative overflow-hidden">
                  {item.featured && (
                    <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-accent-600 to-secondary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                      ⭐ Featured
                    </div>
                  )}
                  
                  {item.type === 'video' && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.div
                        className="bg-white/90 rounded-full p-4"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Play className="h-8 w-8 text-accent-600" />
                      </motion.div>
                    </div>
                  )}
                  
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {item.type === 'video' && (
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs">
                      {item.duration}
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className=" text-xl font-bold text-primary-900 mb-2 group-hover:text-accent-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-3 w-3" />
                      <span>{item.likes}</span>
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
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-4xl max-h-full bg-white rounded-xl overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </button>
              
              <button
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                onClick={() => navigateImage('prev')}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              <button
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                onClick={() => navigateImage('next')}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary-900 mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-neutral-600 mb-4">
                  {selectedImage.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-neutral-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(selectedImage.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span>{selectedImage.likes} likes</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-neutral-600 hover:text-accent-600 transition-colors">
                      <Share2 className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-neutral-600 hover:text-accent-600 transition-colors">
                      <Download className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;
