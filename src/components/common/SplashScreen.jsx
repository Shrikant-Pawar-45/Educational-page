import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Cpu, 
  Zap, 
  Network,
  Bot,
  Atom,
  Binary,
  CircuitBoard,
  Database
} from 'lucide-react';

const SplashScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Progressive loading animation
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const timer1 = setTimeout(() => setCurrentStep(1), 300);
    const timer2 = setTimeout(() => setCurrentStep(2), 800);
    const timer3 = setTimeout(() => setCurrentStep(3), 1400);
    const timer4 = setTimeout(() => setCurrentStep(4), 2000);
    const timer5 = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 600);
    }, 3800);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [onComplete]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: { 
      opacity: 0,
      scale: 1.1,
      transition: { duration: 0.5 }
    }
  };

  const logoVariants = {
    hidden: { 
      scale: 0,
      rotate: -180,
      opacity: 0
    },
    visible: { 
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const textVariants = {
    hidden: { 
      y: 50,
      opacity: 0
    },
    visible: { 
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        delay: 0.3
      }
    }
  };

  const iconVariants = {
    hidden: { 
      scale: 0,
      opacity: 0
    },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.8 + i * 0.1,
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    })
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: { 
      width: "100%",
      transition: { 
        duration: 2.5,
        ease: "easeInOut"
      }
    }
  };

  const aiIcons = [
    { Icon: Cpu, delay: 0, x: -140, y: -80, color: 'accent' },
    { Icon: Network, delay: 0.2, x: 140, y: -60, color: 'secondary' },
    { Icon: Bot, delay: 0.4, x: -120, y: 90, color: 'accent' },
    { Icon: Atom, delay: 0.6, x: 160, y: 100, color: 'secondary' },
    { Icon: Binary, delay: 0.8, x: 0, y: -140, color: 'accent' },
    { Icon: CircuitBoard, delay: 1.0, x: -80, y: -110, color: 'secondary' },
    { Icon: Database, delay: 1.2, x: 100, y: 130, color: 'accent' },
    { Icon: Zap, delay: 1.4, x: -160, y: 60, color: 'secondary' },
  ];

  const aiStats = [
    { label: "AI Models", value: "50+", delay: 0.5 },
    { label: "Research Labs", value: "12", delay: 0.7 },
    { label: "Innovation Rate", value: "99%", delay: 0.9 },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-space-dark via-space-blue to-primary-900 overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* AI Neural Network Background */}
          <div className="absolute inset-0">
            {/* Pulsing AI Brain Network */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-accent-500/30 to-secondary-900/30 rounded-full blur-3xl animate-brain-pulse"
              animate={{
                scale: [1, 1.4, 1],
                rotate: [0, 360],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-secondary-900/40 to-accent-500/40 rounded-full blur-2xl animate-glow-pulse"
              animate={{
                scale: [1.3, 0.7, 1.3],
                rotate: [360, 0],
                opacity: [0.4, 0.9, 0.4],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />

            {/* Neural Network Connections */}
            <div className="absolute inset-0">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-px h-20 bg-gradient-to-b from-accent-500/60 to-transparent"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scaleY: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: Math.random() * 4,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>

            {/* Data Stream Lines */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-px w-32 bg-gradient-to-r from-transparent via-accent-500/80 to-transparent animate-data-stream"
                  style={{
                    top: `${20 + i * 10}%`,
                    left: `-10%`,
                  }}
                  animate={{
                    x: ['0%', '120vw'],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "linear"
                  }}
                />
              ))}
            </div>

            {/* Cyber Grid */}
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
                      delay: (i * 0.005) % 3,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
            {/* AI Brain Logo Section */}
            <motion.div
              className="mb-12"
              variants={logoVariants}
              initial="hidden"
              animate={currentStep >= 0 ? "visible" : "hidden"}
            >
              <div className="relative">
                {/* Main AI Brain Container */}
                <motion.div
                  className="w-40 h-40 mx-auto bg-gradient-to-r from-glass-light to-glass-dark backdrop-blur-lg rounded-full flex items-center justify-center mb-6 border-2 border-accent-500/50 animate-glow-pulse"
                  animate={{
                    boxShadow: [
                      "0 0 40px rgba(0, 255, 255, 0.6)",
                      "0 0 80px rgba(138, 43, 226, 0.6)",
                      "0 0 40px rgba(0, 255, 255, 0.6)"
                    ],
                    scale: [1, 1.08, 1]
                  }}
                  transition={{
                    boxShadow: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    scale: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <Brain className="h-20 w-20 text-accent-500 animate-brain-pulse" />
                  </motion.div>
                </motion.div>

                {/* Orbiting AI Icons */}
                {aiIcons.map(({ Icon, delay, x, y, color }, index) => {
                  const getColorClass = (colorName) => {
                    const colors = {
                      primary: 'from-primary-400 to-primary-600',
                      secondary: 'from-secondary-900 to-secondary-700',
                      accent: 'from-accent-500 to-accent-400'
                    };
                    return colors[colorName] || colors.accent;
                  };

                  return (
                    <motion.div
                      key={index}
                      className={`absolute w-14 h-14 bg-gradient-to-r ${getColorClass(color)} rounded-2xl flex items-center justify-center shadow-2xl border-2 border-accent-500/30 animate-glow-pulse`}
                      style={{
                        left: '50%',
                        top: '50%',
                      }}
                      initial={{ 
                        x: -28, 
                        y: -28, 
                        scale: 0,
                        opacity: 0
                      }}
                      animate={currentStep >= 1 ? {
                        x: x - 28,
                        y: y - 28,
                        scale: 1,
                        opacity: 1,
                        rotate: [0, 360]
                      } : {}}
                      transition={{
                        delay: delay,
                        duration: 1.5,
                        type: "spring",
                        stiffness: 150,
                        damping: 12,
                        rotate: {
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear"
                        }
                      }}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </motion.div>
                  );
                })}

                {/* Neural Network Connections */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={currentStep >= 1 ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 1.5, duration: 1 }}
                >
                  {aiIcons.slice(0, 6).map((_, index) => (
                    <motion.div
                      key={index}
                      className="absolute w-px h-20 bg-gradient-to-b from-accent-500/60 to-transparent"
                      style={{
                        left: '50%',
                        top: '50%',
                        transform: `rotate(${index * 60}deg)`,
                        transformOrigin: '0 0'
                      }}
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        scaleY: [0.8, 1.2, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* AI University Brand & Tagline */}
            <motion.div
              variants={textVariants}
              initial="hidden"
              animate={currentStep >= 1 ? "visible" : "hidden"}
              className="mb-8"
            >
              <motion.h1 
                className="text-5xl md:text-6xl lg:text-8xl font-heading font-bold text-white mb-4 animate-neon-glow"
                animate={{
                  backgroundImage: [
                    "linear-gradient(45deg, #00ffff, #ffffff)",
                    "linear-gradient(45deg, #ffffff, #8a2be2)",
                    "linear-gradient(45deg, #8a2be2, #00ffff)",
                    "linear-gradient(45deg, #00ffff, #ffffff)"
                  ]
                }}
                style={{
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                NEXUS AI
              </motion.h1>
              
              <motion.h2
                className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-accent-500 mb-4 animate-cyber-flicker"
                initial={{ opacity: 0, y: 20 }}
                animate={currentStep >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.2 }}
              >
                UNIVERSITY
              </motion.h2>
              
              <motion.p
                className="text-xl md:text-2xl text-white/90 font-medium mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={currentStep >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
              >
                Engineering the Future
              </motion.p>

              <motion.p
                className="text-lg text-accent-400 font-mono animate-hologram"
                initial={{ opacity: 0 }}
                animate={currentStep >= 2 ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.6 }}
              >
                [ Artificial Intelligence • Machine Learning • Robotics ]
              </motion.p>

              {/* AI Stats */}
              <motion.div
                className="flex justify-center space-x-8 mt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={currentStep >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.8 }}
              >
                {aiStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ scale: 0 }}
                    animate={currentStep >= 2 ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: stat.delay, type: "spring", stiffness: 200 }}
                  >
                    <div className="text-3xl md:text-4xl font-bold text-accent-500 animate-glow-pulse">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/70 font-mono">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Professional Loading Section */}
            <motion.div
              className="w-full max-w-md mx-auto"
              initial={{ opacity: 0 }}
              animate={currentStep >= 3 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.8 }}
            >
              {/* AI Loading Text */}
              <motion.p
                className="text-accent-400 text-lg mb-6 font-mono animate-cyber-flicker"
                initial={{ opacity: 0 }}
                animate={currentStep >= 3 ? { opacity: 1 } : { opacity: 0 }}
              >
                Initializing Neural Networks...
              </motion.p>

              {/* Futuristic Progress Bar */}
              <div className="relative">
                <div className="w-full bg-space-dark/60 rounded-full h-3 overflow-hidden backdrop-blur-sm border border-accent-500/30">
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent-500 via-secondary-900 to-accent-500 rounded-full animate-glow-pulse"
                    initial={{ width: 0 }}
                    animate={{ width: `${loadingProgress}%` }}
                    transition={{ duration: 0.1, ease: "easeOut" }}
                    style={{
                      boxShadow: "0 0 20px rgba(0, 255, 255, 0.6)"
                    }}
                  />
                </div>
                
                {/* Progress Percentage */}
                <motion.div
                  className="absolute -top-8 right-0 text-accent-500 text-sm font-mono animate-neon-glow"
                  initial={{ opacity: 0 }}
                  animate={currentStep >= 3 ? { opacity: 1 } : { opacity: 0 }}
                >
                  {Math.round(loadingProgress)}%
                </motion.div>
              </div>

              {/* AI Loading Steps */}
              <motion.div
                className="mt-6 space-y-2"
                initial={{ opacity: 0 }}
                animate={currentStep >= 4 ? { opacity: 1 } : { opacity: 0 }}
              >
                {[
                  "Connecting to AI mainframe...",
                  "Loading neural network models...",
                  "Calibrating quantum processors...",
                  "System ready for deployment!"
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3 text-white/70 text-sm font-mono"
                    initial={{ opacity: 0, x: -20 }}
                    animate={loadingProgress > (index + 1) * 25 ? { opacity: 1, x: 0 } : { opacity: 0.3, x: -20 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <motion.div
                      className={`w-2 h-2 rounded-full ${
                        loadingProgress > (index + 1) * 25 ? 'bg-accent-500 animate-glow-pulse' : 'bg-white/30'
                      }`}
                      animate={loadingProgress > (index + 1) * 25 ? { scale: [1, 1.3, 1] } : {}}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="animate-cyber-flicker">{step}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Futuristic Corner Decorations */}
          <motion.div
            className="absolute top-8 left-8"
            initial={{ opacity: 0, scale: 0, rotate: -45 }}
            animate={{ opacity: 0.8, scale: 1, rotate: 0 }}
            transition={{ delay: 2, duration: 0.8, type: "spring" }}
          >
            <div className="w-24 h-24 border-2 border-accent-500/60 rounded-2xl flex items-center justify-center backdrop-blur-sm animate-glow-pulse">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-secondary-900 rounded-xl animate-rotate-slow"></div>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-8 right-8"
            initial={{ opacity: 0, scale: 0, rotate: 45 }}
            animate={{ opacity: 0.8, scale: 1, rotate: 0 }}
            transition={{ delay: 2.2, duration: 0.8, type: "spring" }}
          >
            <div className="w-20 h-20 border-2 border-secondary-900/60 rounded-full rotate-45 flex items-center justify-center backdrop-blur-sm animate-brain-pulse">
              <div className="w-10 h-10 bg-gradient-to-r from-secondary-900 to-accent-500 rounded-lg animate-hologram"></div>
            </div>
          </motion.div>

          <motion.div
            className="absolute top-1/3 right-12"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{ delay: 2.4, duration: 0.6 }}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-accent-500/70 to-secondary-900/70 rounded-full backdrop-blur-sm animate-float border border-accent-500/40"></div>
          </motion.div>

          <motion.div
            className="absolute bottom-1/3 left-12"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ delay: 2.6, duration: 0.6 }}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-secondary-900/60 to-accent-500/60 rounded-full backdrop-blur-sm animate-cyber-flicker border border-secondary-900/40"></div>
          </motion.div>

          {/* Additional AI Elements */}
          <motion.div
            className="absolute top-16 right-1/4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 3, duration: 1 }}
          >
            <div className="w-1 h-16 bg-gradient-to-b from-accent-500/60 to-transparent animate-data-stream"></div>
          </motion.div>

          <motion.div
            className="absolute bottom-16 left-1/4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 3.2, duration: 1 }}
          >
            <div className="w-1 h-12 bg-gradient-to-t from-secondary-900/60 to-transparent animate-data-stream"></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
