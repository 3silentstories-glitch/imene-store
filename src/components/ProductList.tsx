import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';
import type { Product } from '../context/StoreContext';

interface ProductListProps {
  onOrder: (product: Product) => void;
}

export default function ProductList({ onOrder }: ProductListProps) {
  const { products, settings } = useStore();

  return (
    <section id="products" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div 
            className="inline-block px-4 py-1 mb-4"
            style={{ 
              border: `1px solid ${settings.primaryColor}`,
              color: settings.primaryColor 
            }}
          >
            <span className="text-sm font-medium">تشكيلة مميزة</span>
          </div>
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: settings.primaryColor, fontFamily: 'Noto Kufi Arabic, serif' }}
          >
            منتجاتنا الفاخرة
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            تشكيلة راقية من أجود الخامات وأحدث التصاميم العصرية
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index}
              onOrder={onOrder}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
