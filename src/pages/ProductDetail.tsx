import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, Truck, Shield, RefreshCw, Phone, MessageCircle } from 'lucide-react';
import MarqueeBar from '../components/MarqueeBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OrderModal from '../components/OrderModal';
import { useStore } from '../context/StoreContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, settings, likeProduct } = useStore();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">المنتج غير موجود</h1>
          <Link to="/" className="text-gold hover:underline">العودة للرئيسية</Link>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    if (!isLiked) {
      likeProduct(product.id);
      setIsLiked(true);
    }
  };

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-black" dir="rtl">
      <MarqueeBar />
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-white/50 mb-8">
            <Link to="/" className="hover:text-gold transition-colors">الرئيسية</Link>
            <ArrowRight size={14} />
            <Link to="/#products" className="hover:text-gold transition-colors">المنتجات</Link>
            <ArrowRight size={14} />
            <span className="text-white">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-[3/4] overflow-hidden bg-neutral-900"
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 overflow-hidden border-2 transition-all ${
                        selectedImage === idx ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              {/* Badges */}
              <div className="flex gap-2 mb-4">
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
              </div>

              {/* Title */}
              <h1 
                className="text-3xl lg:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: 'Noto Kufi Arabic, serif' }}
              >
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <motion.span 
                  className="text-3xl font-bold"
                  style={{ color: settings.primaryColor }}
                  animate={discount > 0 ? { scale: [1, 1.02, 1] } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  {product.price.toLocaleString()} د.ج
                </motion.span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-white/40 line-through">
                      {product.originalPrice.toLocaleString()} د.ج
                    </span>
                    <span className="bg-red-600 text-white text-sm font-bold px-2 py-1">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-white/60 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Likes */}
              <div className="flex items-center gap-4 mb-8">
                <motion.button
                  onClick={handleLike}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2 border transition-all ${
                    isLiked 
                      ? 'bg-red-500/20 border-red-500 text-red-500' 
                      : 'border-white/20 text-white/60 hover:border-red-500 hover:text-red-500'
                  }`}
                >
                  <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                  <span>{product.likes + (isLiked ? 1 : 0)} إعجاب</span>
                </motion.button>
              </div>

              {/* Order Button */}
              <motion.button
                onClick={() => setIsOrderModalOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full py-5 text-black font-bold text-lg flex items-center justify-center gap-3 mb-8 overflow-hidden"
                style={{ backgroundColor: settings.primaryColor }}
              >
                <motion.span
                  className="absolute inset-0"
                  style={{ backgroundColor: settings.primaryColor }}
                  animate={{
                    boxShadow: [
                      `0 0 0 0 ${settings.primaryColor}80`,
                      `0 0 0 15px ${settings.primaryColor}00`,
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <ShoppingBag size={22} className="relative z-10" />
                <span className="relative z-10">اطلبي الآن</span>
              </motion.button>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 border border-white/10">
                  <Truck size={24} className="mx-auto mb-2" style={{ color: settings.primaryColor }} />
                  <span className="text-xs text-white/60">توصيل سريع</span>
                </div>
                <div className="text-center p-4 border border-white/10">
                  <Shield size={24} className="mx-auto mb-2" style={{ color: settings.primaryColor }} />
                  <span className="text-xs text-white/60">جودة مضمونة</span>
                </div>
                <div className="text-center p-4 border border-white/10">
                  <RefreshCw size={24} className="mx-auto mb-2" style={{ color: settings.primaryColor }} />
                  <span className="text-xs text-white/60">إمكانية التبديل</span>
                </div>
              </div>

              {/* Contact Section */}
              <div 
                className="p-6 border"
                style={{ borderColor: `${settings.primaryColor}30`, backgroundColor: `${settings.primaryColor}05` }}
              >
                <h3 
                  className="font-bold mb-4"
                  style={{ color: settings.primaryColor }}
                >
                  تواصلي معنا
                </h3>
                <div className="flex gap-3">
                  <a
                    href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=مرحبا، أريد الاستفسار عن ${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-medium hover:bg-[#25D366]/90 transition-colors"
                  >
                    <MessageCircle size={18} />
                    <span>واتساب</span>
                  </a>
                  <a
                    href={`tel:${settings.whatsappNumber}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
                  >
                    <Phone size={18} />
                    <span>اتصلي بنا</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        selectedProduct={product}
      />
    </div>
  );
}
