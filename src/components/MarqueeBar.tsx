import { motion } from 'framer-motion';
import { Truck, Banknote, Shield, Gift, RefreshCw } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const icons = [Truck, Banknote, Shield, Gift, RefreshCw];

export default function MarqueeBar() {
  const { settings } = useStore();

  return (
    <div 
      className="relative overflow-hidden py-3"
      style={{ 
        backgroundColor: '#000',
        borderTop: `2px solid ${settings.primaryColor}`,
        borderBottom: `2px solid ${settings.primaryColor}`,
      }}
    >
      {/* Gradient overlays */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-20 z-10"
        style={{ background: 'linear-gradient(to right, #000, transparent)' }}
      />
      <div 
        className="absolute right-0 top-0 bottom-0 w-20 z-10"
        style={{ background: 'linear-gradient(to left, #000, transparent)' }}
      />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 30,
            ease: 'linear',
          },
        }}
      >
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center">
            {settings.marqueeTexts.map((text, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div key={`${setIndex}-${i}`} className="flex items-center mx-8">
                  <Icon 
                    size={18} 
                    style={{ color: settings.primaryColor }}
                    className="ml-3"
                  />
                  <span 
                    className="text-sm font-medium"
                    style={{ color: settings.primaryColor }}
                  >
                    {text}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
