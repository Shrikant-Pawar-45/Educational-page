import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '#home' },
        { name: 'Schools', href: '#schools' },
        { name: 'Top Institutes', href: '#institutes' },
        { name: 'Programs', href: '#programs' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Study Guides', href: '#guides' },
        { name: 'Scholarships', href: '#scholarships' },
        { name: 'Career Advice', href: '#career' },
        { name: 'Blog', href: '#blog' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '#help' },
        { name: 'Contact Us', href: '#contact' },
        { name: 'FAQ', href: '#faq' },
        { name: 'Privacy Policy', href: '#privacy' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    // <footer className="bg-slate-900 text-white">
    //   {/* Main Footer Content */}
    //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
    //       {/* Brand Section */}
    //       <motion.div
    //         className="lg:col-span-1"
    //         initial={{ opacity: 0, y: 20 }}
    //         whileInView={{ opacity: 1, y: 0 }}
    //         transition={{ duration: 0.5 }}
    //         viewport={{ once: true }}
    //       >
    //         <div className="flex items-center space-x-2 mb-4">
    //           <div className="bg-gradient-to-r from-primary-600 to-secondary-500 p-2 rounded-xl">
    //             <GraduationCap className="h-6 w-6 text-white" />
    //           </div>
    //           <span className="text-xl font-heading font-bold">EduExplore</span>
    //         </div>
    //         <p className="text-slate-300 mb-6 leading-relaxed">
    //           Discover the world's top educational institutions and find your perfect academic path. 
    //           Your journey to excellence starts here.
    //         </p>
            
    //         {/* Contact Info */}
    //         <div className="space-y-3">
    //           <div className="flex items-center space-x-3 text-slate-300">
    //             <Mail className="h-4 w-4 text-primary-400" />
    //             <span className="text-sm">info@eduexplore.com</span>
    //           </div>
    //           <div className="flex items-center space-x-3 text-slate-300">
    //             <Phone className="h-4 w-4 text-primary-400" />
    //             <span className="text-sm">+1 (555) 123-4567</span>
    //           </div>
    //           <div className="flex items-center space-x-3 text-slate-300">
    //             <MapPin className="h-4 w-4 text-primary-400" />
    //             <span className="text-sm">San Francisco, CA</span>
    //           </div>
    //         </div>
    //       </motion.div>

    //       {/* Footer Links */}
    //       {footerSections.map((section, index) => (
    //         <motion.div
    //           key={section.title}
    //           initial={{ opacity: 0, y: 20 }}
    //           whileInView={{ opacity: 1, y: 0 }}
    //           transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
    //           viewport={{ once: true }}
    //         >
    //           <h3 className="text-lg font-heading font-semibold mb-4 text-white">
    //             {section.title}
    //           </h3>
    //           <ul className="space-y-3">
    //             {section.links.map((link) => (
    //               <li key={link.name}>
    //                 <motion.a
    //                   href={link.href}
    //                   className="text-slate-300 hover:text-primary-400 transition-colors duration-200 text-sm"
    //                   whileHover={{ x: 5 }}
    //                 >
    //                   {link.name}
    //                 </motion.a>
    //               </li>
    //             ))}
    //           </ul>
    //         </motion.div>
    //       ))}
    //     </div>

    //     {/* Newsletter Signup */}
    //     <motion.div
    //       className="mt-12 pt-8 border-t border-slate-700"
    //       initial={{ opacity: 0, y: 20 }}
    //       whileInView={{ opacity: 1, y: 0 }}
    //       transition={{ duration: 0.5, delay: 0.4 }}
    //       viewport={{ once: true }}
    //     >
    //       <div className="max-w-md">
    //         <h3 className="text-lg font-heading font-semibold mb-2 text-white">
    //           Stay Updated
    //         </h3>
    //         <p className="text-slate-300 text-sm mb-4">
    //           Get the latest updates on new schools, programs, and educational opportunities.
    //         </p>
    //         <div className="flex space-x-2">
    //           <input
    //             type="email"
    //             placeholder="Enter your email"
    //             className="flex-1 px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
    //           />
    //           <motion.button
    //             className="btn-primary whitespace-nowrap"
    //             whileHover={{ scale: 1.05 }}
    //             whileTap={{ scale: 0.95 }}
    //           >
    //             Subscribe
    //           </motion.button>
    //         </div>
    //       </div>
    //     </motion.div>
    //   </div>

    //   {/* Bottom Footer */}
    //   <div className="border-t border-slate-700">
    //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    //       <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
    //         {/* Copyright */}
    //         <motion.p
    //           className="text-slate-400 text-sm"
    //           initial={{ opacity: 0 }}
    //           whileInView={{ opacity: 1 }}
    //           transition={{ duration: 0.5 }}
    //           viewport={{ once: true }}
    //         >
    //           © 2024 EduExplore. All rights reserved.
    //         </motion.p>

    //         {/* Social Links */}
    //         <motion.div
    //           className="flex space-x-4"
    //           initial={{ opacity: 0 }}
    //           whileInView={{ opacity: 1 }}
    //           transition={{ duration: 0.5, delay: 0.2 }}
    //           viewport={{ once: true }}
    //         >
    //           {socialLinks.map((social, index) => (
    //             <motion.a
    //               key={social.label}
    //               href={social.href}
    //               className="text-slate-400 hover:text-primary-400 transition-colors duration-200"
    //               whileHover={{ scale: 1.2, y: -2 }}
    //               whileTap={{ scale: 0.9 }}
    //               initial={{ opacity: 0, y: 20 }}
    //               animate={{ opacity: 1, y: 0 }}
    //               transition={{ delay: index * 0.1 }}
    //               aria-label={social.label}
    //             >
    //               <social.icon className="h-5 w-5" />
    //             </motion.a>
    //           ))}
    //         </motion.div>

    //         {/* Scroll to Top */}
    //         <motion.button
    //           onClick={scrollToTop}
    //           className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400 hover:text-primary-400 transition-all duration-200"
    //           whileHover={{ scale: 1.1, y: -2 }}
    //           whileTap={{ scale: 0.9 }}
    //           initial={{ opacity: 0 }}
    //           whileInView={{ opacity: 1 }}
    //           transition={{ duration: 0.5, delay: 0.4 }}
    //           viewport={{ once: true }}
    //           aria-label="Scroll to top"
    //         >
    //           <ArrowUp className="h-4 w-4" />
    //         </motion.button>
    //       </div>
    //     </div>
    //   </div>
    // </footer>
    <>
    </>
  );
};

export default Footer;
