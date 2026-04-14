import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Package, MapPin, Phone, User } from 'lucide-react';
import { wilayas } from '../data/algeria';
import { useStore } from '../context/StoreContext';

export default function OrderForm() {
  const { products, settings } = useStore();
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedWilaya, setSelectedWilaya] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    quantity: '1',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const communes = selectedWilaya
    ? wilayas.find(w => w.name === selectedWilaya)?.communes || []
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Reset after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', address: '', quantity: '1', notes: '' });
      setSelectedProduct('');
      setSelectedWilaya('');
      setSelectedCommune('');
    }, 5000);
  };

  return (
    <section id="order" className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, ${settings.primaryColor} 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: settings.primaryColor }}
          >
            📦 نموذج الطلب السريع 📦
          </h2>
          <p className="text-white/60">
            املئي النموذج وسنتواصل معكِ خلال دقائق
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="inline-block mb-6"
              >
                <CheckCircle size={80} style={{ color: settings.primaryColor }} />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-4">
                🎉 تم استلام طلبك بنجاح! 🎉
              </h3>
              <p className="text-white/60">
                سنتواصل معكِ قريباً لتأكيد الطلب
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Product Selection */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <label className="block text-white/80 mb-2 font-medium">
                  <Package size={18} className="inline ml-2" style={{ color: settings.primaryColor }} />
                  اختاري المنتج
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  required
                  className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-neutral-900">-- اختاري المنتج --</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id} className="bg-neutral-900">
                      {product.name} - {product.price.toLocaleString()} د.ج
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Name & Phone */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block text-white/80 mb-2 font-medium">
                    <User size={18} className="inline ml-2" style={{ color: settings.primaryColor }} />
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="أدخلي اسمك الكامل"
                    className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block text-white/80 mb-2 font-medium">
                    <Phone size={18} className="inline ml-2" style={{ color: settings.primaryColor }} />
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    placeholder="0555123456"
                    className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </motion.div>
              </div>

              {/* Wilaya & Commune */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-white/80 mb-2 font-medium">
                    <MapPin size={18} className="inline ml-2" style={{ color: settings.primaryColor }} />
                    الولاية
                  </label>
                  <select
                    value={selectedWilaya}
                    onChange={(e) => {
                      setSelectedWilaya(e.target.value);
                      setSelectedCommune('');
                    }}
                    required
                    className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-neutral-900">-- اختاري الولاية --</option>
                    {wilayas.map(wilaya => (
                      <option key={wilaya.id} value={wilaya.name} className="bg-neutral-900">
                        {wilaya.id}. {wilaya.name}
                      </option>
                    ))}
                  </select>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-white/80 mb-2 font-medium">
                    <MapPin size={18} className="inline ml-2" style={{ color: settings.primaryColor }} />
                    البلدية
                  </label>
                  <select
                    value={selectedCommune}
                    onChange={(e) => setSelectedCommune(e.target.value)}
                    required
                    disabled={!selectedWilaya}
                    className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none cursor-pointer disabled:opacity-50"
                  >
                    <option value="" className="bg-neutral-900">
                      {selectedWilaya ? '-- اختاري البلدية --' : '-- اختاري الولاية أولاً --'}
                    </option>
                    {communes.map(commune => (
                      <option key={commune} value={commune} className="bg-neutral-900">
                        {commune}
                      </option>
                    ))}
                  </select>
                </motion.div>
              </div>

              {/* Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-white/80 mb-2 font-medium">
                  <MapPin size={18} className="inline ml-2" style={{ color: settings.primaryColor }} />
                  العنوان بالتفصيل
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                  rows={3}
                  placeholder="الحي، الشارع، رقم المنزل..."
                  className="w-full p-4 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                />
              </motion.div>

              {/* Submit Button with Pulse */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="pt-4"
              >
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative w-full py-5 rounded-xl text-black font-bold text-lg flex items-center justify-center gap-3 overflow-hidden"
                  style={{ backgroundColor: settings.primaryColor }}
                >
                  {/* Pulse Effect */}
                  <motion.span
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: settings.primaryColor }}
                    animate={{
                      boxShadow: [
                        `0 0 0 0 ${settings.primaryColor}80`,
                        `0 0 0 15px ${settings.primaryColor}00`,
                      ],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    <Send size={22} />
                    <span>🎯 أنقري هنا لتأكيد الطلب 🎯</span>
                  </span>
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
