import { useEffect } from 'react';
import { motion } from 'framer-motion';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
import Header from './Header';
import Footer from './Footer';

const PageWrapper = ({ children }) => {
  // useEffect(() => {
  //   // Initialize AOS (Animate On Scroll)
  //   AOS.init({
  //     duration: 800,
  //     easing: 'ease-in-out',
  //     once: true,
  //     offset: 100,
  //   });

  //   // Refresh AOS on component mount
  //   AOS.refresh();

  //   // Cleanup function
  //   return () => {
  //     AOS.refresh();
  //   };
  // }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <motion.main
        className="pt-16" // Account for fixed header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default PageWrapper;
