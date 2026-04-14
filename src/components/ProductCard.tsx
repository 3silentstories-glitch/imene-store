import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  index: number;
  onOrder: (product: Product) => void;
}

export default function ProductCard({ product, index, onOrder }: ProductCardProps) {
  const { settings, likeProduct } = useStore();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(product.likes);

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLiked) {
      likeProduct(product.id);
      setLikesCount((prev: number) => prev + 1);
      setIsLiked(true);
    }
  };

  const handleOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onOrder(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`}>
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {product.isNew && (
              <span 
                className="text-xs font-bold px-3 py-1 text-black"
                style={{ backgroundColor: settings.primaryColor }}
              >
                جديد
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1">
                الأكثر مبيعاً
              </span>
            )}
            {discount > 0 && (
              <motion.span 
                className="bg-red-600 text-white text-xs font-bold px-3 py-1"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                -{discount}%
              </motion.span>
            )}
          </div>

          {/* Like Button */}
          <motion.button
            onClick={handleLike}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${
              isLiked 
                ? 'bg-red-500 text-white' 
                : 'bg-white/90 backdrop-blur text-neutral-700 hover:bg-red-500 hover:text-white'
            }`}
          >
            <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
          </motion.button>

          {/* Likes Count */}
          <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur px-2 py-1 rounded text-xs text-white flex items-center gap-1">
            <Heart size={12} fill="red" className="text-red-500" />
            <span>{likesCount}</span>
          </div>

          {/* Quick View */}
          <motion.div
            className="absolute left-3 top-16 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0"
          >
            <Link
              to={`/product/${product.id}`}
              className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-blue-500 hover:text-white transition-colors"
            >
              <Eye size={18} />
            </Link>
          </motion.div>

          {/* Order Button */}
          <motion.button
            onClick={handleOrder}
            className="absolute bottom-3 right-3 left-16 py-3 flex items-center justify-center gap-2 text-sm font-bold text-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300"
            style={{ backgroundColor: settings.primaryColor }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ShoppingBag size={16} />
            <span>اطلبي الآن</span>
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="text-center">
          <h3 className="text-white font-bold mb-2 group-hover:text-gold transition-colors" style={{ color: 'white' }}>
            {product.name}
          </h3>
          <div className="flex items-center justify-center gap-3">
            <motion.span 
              className="text-xl font-bold"
              style={{ color: settings.primaryColor }}
              animate={discount > 0 ? { scale: [1, 1.03, 1] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {product.price.toLocaleString()} د.ج
            </motion.span>
            {product.originalPrice && (
              <span className="text-sm text-white/40 line-through">
                {product.originalPrice.toLocaleString()} د.ج
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
