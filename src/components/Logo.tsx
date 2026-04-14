import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showGlow?: boolean;
}

export default function Logo({ size = 'md', showGlow = true }: LogoProps) {
  const { settings } = useStore();
  
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  return (
    <motion.div
      className="flex flex-col items-center"
      animate={showGlow ? {
        filter: [
          'drop-shadow(0 0 8px rgba(212, 175, 55, 0.4))',
          'drop-shadow(0 0 20px rgba(212, 175, 55, 0.8))',
          'drop-shadow(0 0 8px rgba(212, 175, 55, 0.4))',
        ],
      } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {settings.logoTop ? (
        <img 
          src={settings.logoTop} 
          alt={settings.storeNameAr}
          className={`h-12 ${size === 'lg' ? 'h-20' : size === 'sm' ? 'h-8' : 'h-12'} object-contain`}
        />
      ) : (
        <>
          <span 
            className={`font-bold ${sizeClasses[size]} tracking-wide`}
            style={{ 
              color: settings.primaryColor,
              fontFamily: 'Noto Kufi Arabic, serif',
            }}
          >
            {settings.storeNameAr}
          </span>
          <span 
            className="text-xs tracking-[0.3em] text-white/60 uppercase mt-1"
          >
            {settings.storeName}
          </span>
        </>
      )}
    </motion.div>
  );
}
