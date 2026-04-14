import { motion } from 'framer-motion';
import { Truck, Banknote, RefreshCw, Gift, Search, Shield } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>> = {
  truck: Truck,
  banknote: Banknote,
  refresh: RefreshCw,
  gift: Gift,
  search: Search,
  shield: Shield,
};

export default function Features() {
  const { features, settings } = useStore();

  return (
    <section id="features" className="py-20 bg-neutral-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, ${settings.primaryColor} 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: settings.primaryColor, fontFamily: 'Noto Kufi Arabic, serif' }}
          >
            لماذا تختارين لمسة لؤلؤة؟
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            نقدم لكِ تجربة تسوق استثنائية مع أفضل الخدمات
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Shield;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="relative group cursor-pointer"
              >
                <div 
                  className="relative p-6 lg:p-8 border transition-all duration-500 overflow-hidden"
                  style={{ 
                    borderColor: `${feature.color}30`,
                    background: `linear-gradient(135deg, ${feature.color}08 0%, transparent 100%)`,
                  }}
                >
                  {/* Hover Glow */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${feature.color}15 0%, transparent 70%)`,
                    }}
                  />

                  {/* Border Glow on Hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ border: `2px solid ${feature.color}` }}
                  />

                  {/* Icon */}
                  <motion.div
                    className="mb-4 relative z-10"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <Icon size={40} style={{ color: feature.color }} />
                  </motion.div>

                  {/* Title */}
                  <h3 
                    className="text-lg font-bold mb-2 relative z-10"
                    style={{ color: feature.color }}
                  >
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm relative z-10">
                    {feature.description}
                  </p>

                  {/* Corner Accent */}
                  <div 
                    className="absolute top-0 right-0 w-16 h-16 opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color} 0%, transparent 100%)`,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
