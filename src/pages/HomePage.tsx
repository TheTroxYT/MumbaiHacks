import { motion } from 'motion/react';
import { Header } from './Header';
import { HeroSection } from './HeroSection';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-indigo-700 to-coral-600 relative overflow-hidden">
      {/* Animated background circles */}
      <motion.div 
        className="absolute top-20 left-10 w-96 h-96 bg-teal-400/40 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-coral-400/50 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.6, 0.4, 0.6],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cream-100/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <Header />
      <HeroSection />
    </div>
  );
}
