import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, MapPin, Phone, User, Package } from 'lucide-react';
import { wilayas } from '../data/algeria';
import { useStore } from '../context/StoreContext';
import type { Product } from '../context/StoreContext';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct: Product | null;
}

export default function OrderModal({ isOpen, onClose, selectedProduct }: OrderModalProps) {
  const { products, settings, addOrder } = useStore();
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedWilaya, setSelectedWilaya] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    quantity: 1,
    notes: '',
  });

  useEffect(() => {
    if (selectedProduct) {
      setSelectedProductId(selectedProduct.id);
    }
  }, [selectedProduct]);

  const communes = selectedWilaya
    ? wilayas.find(w => w.name === selectedWilaya)?.communes || []
    : [];

  const currentProduct = products.find(p => p.id === selectedProductId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct) return;

    addOrder({
      productId: currentProduct.id,
      productName: currentProduct.name,
      productImage: currentProduct.images[0],
      customerName: formData.name,
      phone: formData.phone,
      wilaya: selectedWilaya,
      commune: selectedCommune,
      address: formData.address,
      quantity: formData.quantity,
      totalPrice: currentProduct.price * formData.quantity,
      notes: formData.notes,
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      setFormData({ name: '', phone: '', address: '', quantity: 1, notes: '' });
      setSelectedWilaya('');
      setSelectedCommune('');
      setSelectedProductId('');
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-neutral-900 border border-gold/30"
          style={{ borderColor: `${settings.primaryColor}30` }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div 
            className="sticky top-0 z-10 flex items-center justify-between p-4 border-b bg-neutral-900"
            style={{ borderColor: `${settings.primaryColor}30` }}
          >
            <h2 
              className="text-xl font-bold"
              style={{ color: settings.primaryColor }}
            >
              نموذج الطلب السريع
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="inline-block mb-6"
                  >
                    <CheckCircle size={80} style={{ color: settings.primaryColor }} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    تم استلام طلبك بنجاح!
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
                  className="space-y-5"
                >
                  {/* Product Selection */}
                  <div>
                    <label className="block text-white/80 mb-2 font-medium text-sm">
                      <Package size={16} className="inline ml-2" style={{ color: settings.primaryColor }} />
                      المنتج
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      required
                      className="w-full p-3 bg-black/50 border border-white/10 text-white focus:outline-none focus:border-gold transition-colors"
                      style={{ borderColor: selectedProductId ? settings.primaryColor : '' }}
                    >
                      <option value="">-- اختاري المنتج --</option>
                      {products.map(product => (
                        <option key={product.id} value={product.id} className="bg-neutral-900">
                          {product.name} - {product.price.toLocaleString()} د.ج
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Selected Product Preview */}
                  {currentProduct && (
                    <div 
                      className="flex items-center gap-4 p-3 border"
                      style={{ borderColor: `${settings.primaryColor}30`, backgroundColor: `${settings.primaryColor}10` }}
                    >
                      <img
                        src={currentProduct.images[0]}
                        alt={currentProduct.name}
                        className="w-16 h-16 object-cover"
                      />
                      <div>
                        <h4 className="text-white font-medium">{currentProduct.name}</h4>
                        <p style={{ color: settings.primaryColor }} className="font-bold">
                          {currentProduct.price.toLocaleString()} د.ج
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Name & Phone */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 mb-2 font-medium text-sm">
                        <User size={16} className="inline ml-2" style={{ color: settings.primaryColor }} />
                        الاسم الكامل
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="أدخلي اسمك الكامل"
                        className="w-full p-3 bg-black/50 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2 font-medium text-sm">
                        <Phone size={16} className="inline ml-2" style={{ color: settings.primaryColor }} />
                        رقم الهاتف
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        placeholder="0555123456"
                        className="w-full p-3 bg-black/50 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  {/* Wilaya & Commune */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 mb-2 font-medium text-sm">
                        <MapPin size={16} className="inline ml-2" style={{ color: settings.primaryColor }} />
                        الولاية
                      </label>
                      <select
                        value={selectedWilaya}
                        onChange={(e) => {
                          setSelectedWilaya(e.target.value);
                          setSelectedCommune('');
                        }}
                        required
                        className="w-full p-3 bg-black/50 border border-white/10 text-white focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="">-- اختاري الولاية --</option>
                        {wilayas.map(wilaya => (
                          <option key={wilaya.id} value={wilaya.name} className="bg-neutral-900">
                            {wilaya.id}. {wilaya.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2 font-medium text-sm">
                        <MapPin size={16} className="inline ml-2" style={{ color: settings.primaryColor }} />
                        البلدية
                      </label>
                      <select
                        value={selectedCommune}
                        onChange={(e) => setSelectedCommune(e.target.value)}
                        required
                        disabled={!selectedWilaya}
                        className="w-full p-3 bg-black/50 border border-white/10 text-white focus:outline-none focus:border-gold transition-colors disabled:opacity-50"
                      >
                        <option value="">
                          {selectedWilaya ? '-- اختاري البلدية --' : '-- اختاري الولاية أولاً --'}
                        </option>
                        {communes.map(commune => (
                          <option key={commune} value={commune} className="bg-neutral-900">
                            {commune}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-white/80 mb-2 font-medium text-sm">
                      <MapPin size={16} className="inline ml-2" style={{ color: settings.primaryColor }} />
                      العنوان بالتفصيل
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      rows={2}
                      placeholder="الحي، الشارع، رقم المنزل..."
                      className="w-full p-3 bg-black/50 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative w-full py-4 text-black font-bold text-lg flex items-center justify-center gap-3 overflow-hidden"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    <motion.span
                      className="absolute inset-0"
                      style={{ backgroundColor: settings.primaryColor }}
                      animate={{
                        boxShadow: [
                          `0 0 0 0 ${settings.primaryColor}80`,
                          `0 0 0 10px ${settings.primaryColor}00`,
                        ],
                      }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="relative z-10 flex items-center gap-3">
                      <Send size={20} />
                      <span>تأكيد الطلب</span>
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
