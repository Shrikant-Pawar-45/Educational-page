import { motion } from 'framer-motion';
import AccordionItem from './AccordionItem';

const Accordion = ({ items, className = "" }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <motion.div
      className={`space-y-4 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.id || index}
          title={item.title}
          defaultOpen={item.defaultOpen}
          icon={item.icon}
        >
          {item.content}
        </AccordionItem>
      ))}
    </motion.div>
  );
};

export default Accordion;
