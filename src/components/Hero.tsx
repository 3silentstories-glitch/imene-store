import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Logo from './Logo';

export default function Hero() {
  const { settings } = useStore();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      style={{ paddingTop: '132px' }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={settings.heroImage}
          alt="Hero"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: settings.primaryColor,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 1, 0],
              scale: [0, 2, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Center Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          {settings.logoCenter ? (
            <motion.img
              src={settings.logoCenter}
              alt={settings.storeNameAr}
              className="h-32 mx-auto object-contain"
              animate={{
                filter: [
                  'drop-shadow(0 0 10px rgba(212, 175, 55, 0.5))',
                  'drop-shadow(0 0 30px rgba(212, 175, 55, 0.9))',
                  'drop-shadow(0 0 10px rgba(212, 175, 55, 0.5))',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          ) : (
            <Logo size="lg" showGlow={true} />
          )}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: 'Noto Kufi Arabic, serif' }}
        >
          {settings.heroTitle}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl text-white/60 mb-10 max-w-2xl mx-auto"
        >
          {settings.heroSubtitle}
        </motion.p>

        {/* CTA Button with Pulse */}
        <motion.a
          href="#products"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-black rounded-none overflow-hidden"
          style={{ backgroundColor: settings.primaryColor }}
        >
          <motion.span
            className="absolute inset-0"
            style={{ backgroundColor: settings.primaryColor }}
            animate={{
              boxShadow: [
                `0 0 0 0 ${settings.primaryColor}80`,
                `0 0 0 20px ${settings.primaryColor}00`,
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
          <span className="relative z-10">تسوقي الآن</span>
        </motion.a>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={28} style={{ color: settings.primaryColor }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
