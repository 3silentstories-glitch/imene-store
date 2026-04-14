import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, Package, ShoppingCart, Star, Save, Plus, Trash2, 
  Edit3, Check, X, Upload, Image, LogOut, Eye, Clock, CheckCircle,
  Truck, XCircle, Heart
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product, Order } from '../context/StoreContext';
import { Navigate } from 'react-router-dom';
import Logo from '../components/Logo';

type Tab = 'settings' | 'products' | 'orders' | 'features';

const statusColors: Record<Order['status'], string> = {
  pending: '#FFA500',
  confirmed: '#2196F3',
  shipped: '#9C27B0',
  delivered: '#4CAF50',
  cancelled: '#F44336',
};

const statusLabels: Record<Order['status'], string> = {
  pending: 'قيد الانتظار',
  confirmed: 'مؤكد',
  shipped: 'تم الشحن',
  delivered: 'تم التوصيل',
  cancelled: 'ملغي',
};

const statusIcons: Record<Order['status'], React.ComponentType<{ size?: number }>> = {
  pending: Clock,
  confirmed: CheckCircle,
  shipped: Truck,
  delivered: Check,
  cancelled: XCircle,
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const { 
    settings, products, orders, features, isAuthenticated,
    updateSettings, updateProduct, addProduct, deleteProduct,
    updateOrderStatus, deleteOrder, updateFeature, logout
  } = useStore();
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);

  const [newProduct, setNewProduct] = useState<Omit<Product, 'id' | 'createdAt' | 'likes'>>({
    name: '',
    description: '',
    price: 0,
    images: [],
    category: '',
    inStock: true,
  });

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const tabs = [
    { id: 'orders' as Tab, name: 'الطلبات', icon: ShoppingCart, count: orders.filter(o => o.status === 'pending').length },
    { id: 'products' as Tab, name: 'المنتجات', icon: Package },
    { id: 'settings' as Tab, name: 'الإعدادات', icon: Settings },
    { id: 'features' as Tab, name: 'المميزات', icon: Star },
  ];

  const showSaveMessage = () => {
    setSaveMessage('تم الحفظ بنجاح!');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, productId?: string) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      await new Promise<void>((resolve) => {
        reader.onload = (event) => {
          if (event.target?.result) {
            newImages.push(event.target.result as string);
          }
          resolve();
        };
        reader.readAsDataURL(file);
      });
    }

    if (productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
        updateProduct(productId, { images: [...product.images, ...newImages] });
      }
    } else {
      setNewProduct(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
    }
    setUploadingFor(null);
  };

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price > 0 && newProduct.images.length > 0) {
      addProduct(newProduct);
      setNewProduct({
        name: '',
        description: '',
        price: 0,
        images: [],
        category: '',
        inStock: true,
      });
      setShowAddProduct(false);
      showSaveMessage();
    }
  };

  const removeImage = (productId: string | null, index: number) => {
    if (productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
        const newImages = product.images.filter((_: string, i: number) => i !== index);
        updateProduct(productId, { images: newImages });
      }
    } else {
      setNewProduct(prev => ({
        ...prev,
        images: prev.images.filter((_: string, i: number) => i !== index)
      }));
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950" dir="rtl">
      {/* Header */}
      <header 
        className="sticky top-0 z-50 bg-black border-b px-4 py-4"
        style={{ borderColor: `${settings.primaryColor}30` }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo size="sm" showGlow={false} />
          <div className="flex items-center gap-4">
            <a 
              href="/" 
              target="_blank"
              className="flex items-center gap-2 text-white/60 hover:text-white text-sm"
            >
              <Eye size={16} />
              <span className="hidden sm:inline">معاينة المتجر</span>
            </a>
            <button
              onClick={logout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Save Message */}
        <AnimatePresence>
          {saveMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg text-black font-bold"
              style={{ backgroundColor: settings.primaryColor }}
            >
              {saveMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
              style={activeTab === tab.id ? { backgroundColor: settings.primaryColor } : {}}
            >
              <tab.icon size={18} />
              <span>{tab.name}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {tab.count}
                </span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {orders.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingCart size={60} className="mx-auto mb-4 text-white/20" />
                  <p className="text-white/50">لا توجد طلبات حتى الآن</p>
                </div>
              ) : (
                orders.map((order) => {
                  const StatusIcon = statusIcons[order.status];
                  return (
                    <motion.div
                      key={order.id}
                      layout
                      className="bg-white/5 rounded-xl p-4 border border-white/10"
                    >
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <img
                          src={order.productImage}
                          alt={order.productName}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-white font-bold">{order.productName}</h3>
                            <span 
                              className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                              style={{ backgroundColor: `${statusColors[order.status]}20`, color: statusColors[order.status] }}
                            >
                              <StatusIcon size={14} />
                              {statusLabels[order.status]}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                            <div><span className="text-white/50">الاسم:</span> <span className="text-white mr-1">{order.customerName}</span></div>
                            <div><span className="text-white/50">الهاتف:</span> <span className="text-white mr-1" dir="ltr">{order.phone}</span></div>
                            <div><span className="text-white/50">الولاية:</span> <span className="text-white mr-1">{order.wilaya}</span></div>
                            <div><span className="text-white/50">البلدية:</span> <span className="text-white mr-1">{order.commune}</span></div>
                          </div>
                          <div className="text-sm"><span className="text-white/50">العنوان:</span> <span className="text-white mr-1">{order.address}</span></div>
                          <div className="flex items-center justify-between">
                            <span style={{ color: settings.primaryColor }} className="font-bold">{order.totalPrice.toLocaleString()} د.ج</span>
                            <span className="text-white/40 text-xs">{new Date(order.createdAt).toLocaleString('ar-DZ')}</span>
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                            className="flex-1 p-2 bg-black/50 border border-white/10 rounded text-white text-sm focus:outline-none"
                          >
                            <option value="pending">قيد الانتظار</option>
                            <option value="confirmed">مؤكد</option>
                            <option value="shipped">تم الشحن</option>
                            <option value="delivered">تم التوصيل</option>
                            <option value="cancelled">ملغي</option>
                          </select>
                          <button onClick={() => deleteOrder(order.id)} className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </motion.div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <motion.div key="products" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <motion.button onClick={() => setShowAddProduct(true)} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="w-full py-4 rounded-xl border-2 border-dashed text-white/70 hover:text-white transition-all flex items-center justify-center gap-2" style={{ borderColor: `${settings.primaryColor}50` }}>
                <Plus size={22} /><span>إضافة منتج جديد</span>
              </motion.button>

              <AnimatePresence>
                {showAddProduct && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="bg-white/5 rounded-xl p-6 border border-white/10 overflow-hidden">
                    <h3 className="text-xl font-bold text-white mb-6">إضافة منتج جديد</h3>
                    <div className="mb-4">
                      <label className="block text-white/70 mb-2">صور المنتج (حتى 5 صور)</label>
                      <div className="flex flex-wrap gap-3">
                        {newProduct.images.map((img: string, idx: number) => (
                          <div key={idx} className="relative w-20 h-20">
                            <img src={img} alt="" className="w-full h-full object-cover rounded" />
                            <button onClick={() => removeImage(null, idx)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"><X size={14} /></button>
                          </div>
                        ))}
                        {newProduct.images.length < 5 && (
                          <label className="w-20 h-20 border-2 border-dashed border-white/20 rounded flex items-center justify-center cursor-pointer hover:border-gold transition-colors">
                            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleImageUpload(e)} />
                            <Upload size={24} className="text-white/40" />
                          </label>
                        )}
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input type="text" placeholder="اسم المنتج" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="p-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-gold" />
                      <input type="number" placeholder="السعر" value={newProduct.price || ''} onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })} className="p-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-gold" />
                      <textarea placeholder="الوصف" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className="p-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-gold resize-none" rows={2} />
                      <input type="text" placeholder="الفئة" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="p-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-gold" />
                    </div>
                    <div className="flex gap-3 mt-4">
                      <motion.button onClick={handleAddProduct} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 py-3 rounded-lg text-black font-bold flex items-center justify-center gap-2" style={{ backgroundColor: settings.primaryColor }}><Check size={18} /><span>إضافة</span></motion.button>
                      <motion.button onClick={() => setShowAddProduct(false)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="px-6 py-3 rounded-lg bg-white/10 text-white font-bold"><X size={18} /></motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid gap-4">
                {products.map((product) => (
                  <motion.div key={product.id} layout className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex gap-4">
                      <div className="relative">
                        <img src={product.images[0]} alt={product.name} className="w-24 h-24 object-cover rounded-lg" />
                        <button onClick={() => { setUploadingFor(product.id); fileInputRef.current?.click(); }} className="absolute -bottom-2 -right-2 w-8 h-8 bg-gold text-black rounded-full flex items-center justify-center"><Image size={14} /></button>
                      </div>
                      <div className="flex-1">
                        {editingProduct === product.id ? (
                          <div className="space-y-2">
                            <input type="text" value={product.name} onChange={(e) => updateProduct(product.id, { name: e.target.value })} className="w-full p-2 bg-black/50 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-gold" />
                            <input type="number" value={product.price} onChange={(e) => updateProduct(product.id, { price: Number(e.target.value) })} className="w-full p-2 bg-black/50 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-gold" />
                            <textarea value={product.description} onChange={(e) => updateProduct(product.id, { description: e.target.value })} className="w-full p-2 bg-black/50 border border-white/10 rounded text-white text-sm focus:outline-none focus:border-gold resize-none" rows={2} />
                          </div>
                        ) : (
                          <>
                            <h4 className="text-white font-bold">{product.name}</h4>
                            <p className="text-white/50 text-sm line-clamp-2">{product.description}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <span style={{ color: settings.primaryColor }} className="font-bold">{product.price.toLocaleString()} د.ج</span>
                              <span className="text-white/40 text-sm flex items-center gap-1"><Heart size={12} fill="red" className="text-red-500" />{product.likes}</span>
                            </div>
                          </>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => { if (editingProduct === product.id) { setEditingProduct(null); showSaveMessage(); } else { setEditingProduct(product.id); } }} className="p-2 rounded-lg bg-white/10 text-white hover:bg-gold hover:text-black transition-colors">
                          {editingProduct === product.id ? <Check size={18} /> : <Edit3 size={18} />}
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => deleteProduct(product.id)} className="p-2 rounded-lg bg-white/10 text-white hover:bg-red-500 transition-colors"><Trash2 size={18} /></motion.button>
                      </div>
                    </div>
                    {editingProduct === product.id && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-white/50 text-sm mb-2">صور المنتج:</p>
                        <div className="flex flex-wrap gap-2">
                          {product.images.map((img: string, idx: number) => (
                            <div key={idx} className="relative w-16 h-16">
                              <img src={img} alt="" className="w-full h-full object-cover rounded" />
                              <button onClick={() => removeImage(product.id, idx)} className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"><X size={12} /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => uploadingFor && handleImageUpload(e, uploadingFor)} />
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">معلومات المتجر</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-white/70 mb-2 text-sm">اسم المتجر (عربي)</label><input type="text" value={settings.storeNameAr} onChange={(e) => updateSettings({ storeNameAr: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" /></div>
                  <div><label className="block text-white/70 mb-2 text-sm">اسم المتجر (إنجليزي)</label><input type="text" value={settings.storeName} onChange={(e) => updateSettings({ storeName: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" /></div>
                  <div className="md:col-span-2"><label className="block text-white/70 mb-2 text-sm">وصف المتجر</label><input type="text" value={settings.storeDescription} onChange={(e) => updateSettings({ storeDescription: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" /></div>
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">نصوص الشريط العلوي</h3>
                <div className="space-y-3">
                  {settings.marqueeTexts.map((text, idx) => (
                    <input key={idx} type="text" value={text} onChange={(e) => { const newTexts = [...settings.marqueeTexts]; newTexts[idx] = e.target.value; updateSettings({ marqueeTexts: newTexts }); }} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" />
                  ))}
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">الألوان</h3>
                <div><label className="block text-white/70 mb-2 text-sm">اللون الرئيسي</label><div className="flex gap-2"><input type="color" value={settings.primaryColor} onChange={(e) => updateSettings({ primaryColor: e.target.value })} className="w-12 h-10 rounded cursor-pointer bg-transparent" /><input type="text" value={settings.primaryColor} onChange={(e) => updateSettings({ primaryColor: e.target.value })} className="flex-1 p-2 bg-black/50 border border-white/10 rounded text-white text-sm focus:outline-none" /></div></div>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">قسم البطل</h3>
                <div className="space-y-4">
                  <div><label className="block text-white/70 mb-2 text-sm">العنوان الرئيسي</label><input type="text" value={settings.heroTitle} onChange={(e) => updateSettings({ heroTitle: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" /></div>
                  <div><label className="block text-white/70 mb-2 text-sm">الوصف</label><textarea value={settings.heroSubtitle} onChange={(e) => updateSettings({ heroSubtitle: e.target.value })} rows={2} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold resize-none" /></div>
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">روابط التواصل</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div><label className="block text-white/70 mb-2 text-sm">رقم الواتساب</label><input type="text" value={settings.whatsappNumber} onChange={(e) => updateSettings({ whatsappNumber: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" dir="ltr" /></div>
                  <div><label className="block text-white/70 mb-2 text-sm">رابط إنستغرام</label><input type="text" value={settings.instagramUrl} onChange={(e) => updateSettings({ instagramUrl: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" dir="ltr" /></div>
                  <div><label className="block text-white/70 mb-2 text-sm">رابط فيسبوك</label><input type="text" value={settings.facebookUrl} onChange={(e) => updateSettings({ facebookUrl: e.target.value })} className="w-full p-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold" dir="ltr" /></div>
                </div>
              </div>
              <motion.button onClick={showSaveMessage} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-4 rounded-xl text-black font-bold flex items-center justify-center gap-2" style={{ backgroundColor: settings.primaryColor }}><Save size={20} /><span>حفظ التغييرات</span></motion.button>
            </motion.div>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <motion.div key="features" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid gap-4">
              {features.map((feature) => (
                <motion.div key={feature.id} layout className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="grid md:grid-cols-4 gap-4">
                    <div><label className="block text-white/50 text-xs mb-1">الأيقونة</label><select value={feature.icon} onChange={(e) => updateFeature(feature.id, { icon: e.target.value })} className="w-full p-2 bg-black/50 border border-white/10 rounded text-white focus:outline-none"><option value="truck">شاحنة</option><option value="banknote">نقود</option><option value="refresh">تبديل</option><option value="gift">هدية</option><option value="search">فحص</option><option value="shield">جودة</option></select></div>
                    <div><label className="block text-white/50 text-xs mb-1">العنوان</label><input type="text" value={feature.title} onChange={(e) => updateFeature(feature.id, { title: e.target.value })} className="w-full p-2 bg-black/50 border border-white/10 rounded text-white focus:outline-none" /></div>
                    <div><label className="block text-white/50 text-xs mb-1">الوصف</label><input type="text" value={feature.description} onChange={(e) => updateFeature(feature.id, { description: e.target.value })} className="w-full p-2 bg-black/50 border border-white/10 rounded text-white focus:outline-none" /></div>
                    <div><label className="block text-white/50 text-xs mb-1">اللون</label><div className="flex gap-2"><input type="color" value={feature.color} onChange={(e) => updateFeature(feature.id, { color: e.target.value })} className="w-10 h-9 rounded cursor-pointer bg-transparent" /><input type="text" value={feature.color} onChange={(e) => updateFeature(feature.id, { color: e.target.value })} className="flex-1 p-2 bg-black/50 border border-white/10 rounded text-white text-sm focus:outline-none" /></div></div>
                  </div>
                </motion.div>
              ))}
              <motion.button onClick={showSaveMessage} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-4 rounded-xl text-black font-bold flex items-center justify-center gap-2 mt-4" style={{ backgroundColor: settings.primaryColor }}><Save size={20} /><span>حفظ التغييرات</span></motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
