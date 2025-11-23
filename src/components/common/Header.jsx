import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X, Search } from 'lucide-react';
// import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Courses', href: '/courses' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Research', href: '/research' },
    { name: 'Events', href: '/events' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' }
  ];

  const isActive = (href) => {
    return location.pathname === href;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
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
  );
};

export default Header;
