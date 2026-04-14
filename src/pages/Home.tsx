import { useState } from 'react';
import MarqueeBar from '../components/MarqueeBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductList from '../components/ProductList';
import Features from '../components/Features';
import OrderModal from '../components/OrderModal';
import Footer from '../components/Footer';
import type { Product } from '../context/StoreContext';

export default function Home() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOrder = (product: Product) => {
    setSelectedProduct(product);
    setIsOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black" dir="rtl">
      <MarqueeBar />
      <Navbar />
      <main>
        <Hero />
        <ProductList onOrder={handleOrder} />
        <Features />
        
        {/* Order Section */}
        <section id="order" className="py-20 bg-black">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gold mb-4" style={{ fontFamily: 'Noto Kufi Arabic, serif' }}>
              اطلبي الآن
            </h2>
            <p className="text-white/50 mb-8">
              اختاري منتجك المفضل واضغطي على "اطلبي الآن" لإتمام طلبك
            </p>
            <button
              onClick={() => setIsOrderModalOpen(true)}
              className="px-10 py-4 bg-gold text-black font-bold text-lg hover:bg-gold/90 transition-colors"
            >
              افتحي نموذج الطلب
            </button>
          </div>
        </section>
      </main>
      <Footer />

      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => {
          setIsOrderModalOpen(false);
          setSelectedProduct(null);
        }}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}
