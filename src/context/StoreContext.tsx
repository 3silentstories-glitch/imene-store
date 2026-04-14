import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  isNew?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
  likes: number;
  createdAt: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  customerName: string;
  phone: string;
  wilaya: string;
  commune: string;
  address: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  notes?: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export interface StoreSettings {
  storeName: string;
  storeNameAr: string;
  storeDescription: string;
  logoTop: string;
  logoCenter: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  marqueeTexts: string[];
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  whatsappNumber: string;
  instagramUrl: string;
  facebookUrl: string;
  footerText: string;
}

interface AdminCredentials {
  username: string;
  password: string;
}

interface StoreContextType {
  settings: StoreSettings;
  products: Product[];
  orders: Order[];
  features: Feature[];
  isAuthenticated: boolean;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'likes'>) => void;
  deleteProduct: (id: string) => void;
  likeProduct: (id: string) => void;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;
  updateFeature: (id: string, feature: Partial<Feature>) => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const defaultSettings: StoreSettings = {
  storeName: 'Pearl\'s Touch',
  storeNameAr: 'لمسة لؤلؤة',
  storeDescription: 'أناقتكِ هي أولويتنا',
  logoTop: '',
  logoCenter: '',
  primaryColor: '#D4AF37',
  secondaryColor: '#000000',
  accentColor: '#FFD700',
  marqueeTexts: [
    'توصيل سريع لجميع الولايات',
    'الدفع عند الاستلام',
    'ضمان الجودة 100%',
    'إمكانية التبديل والإرجاع',
    'تغليف فاخر مجاني'
  ],
  heroTitle: 'أناقة تليق بالملكات',
  heroSubtitle: 'اكتشفي تشكيلتنا الفاخرة من العباءات والفساتين',
  heroImage: '/images/hero-abaya.jpg',
  whatsappNumber: '+213555123456',
  instagramUrl: 'https://instagram.com/lamsatlouloua',
  facebookUrl: 'https://facebook.com/lamsatlouloua',
  footerText: '© 2024 لمسة لؤلؤة. جميع الحقوق محفوظة.',
};

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'عباءة الملكة السوداء',
    description: 'عباءة فاخرة بتطريز ذهبي راقي مصنوعة من أجود أنواع الأقمشة',
    price: 8500,
    originalPrice: 12000,
    images: ['/images/product-1.jpg'],
    category: 'عباءات',
    isNew: true,
    inStock: true,
    likes: 45,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'حجاب الحرير الفاخر',
    description: 'حجاب من الحرير الطبيعي الناعم بألوان متعددة',
    price: 2800,
    images: ['/images/product-2.jpg'],
    category: 'حجاب',
    isBestseller: true,
    inStock: true,
    likes: 128,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'فستان السهرة الأنيق',
    description: 'فستان سهرة بتصميم عصري وأنيق للمناسبات الخاصة',
    price: 14500,
    originalPrice: 18000,
    images: ['/images/product-3.jpg'],
    category: 'فساتين',
    isNew: true,
    inStock: true,
    likes: 89,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'جاكيت كلاسيكي أبيض',
    description: 'جاكيت أنيق للمناسبات الخاصة بقصة عصرية',
    price: 6500,
    images: ['/images/product-4.jpg'],
    category: 'جاكيتات',
    inStock: true,
    likes: 34,
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'فستان الأميرة',
    description: 'فستان فاخر بتفاصيل ملكية راقية',
    price: 11000,
    images: ['/images/product-5.jpg'],
    category: 'فساتين',
    isBestseller: true,
    inStock: true,
    likes: 156,
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'شال حريري مطرز',
    description: 'شال من الحرير مع تطريز يدوي فاخر',
    price: 3200,
    originalPrice: 4000,
    images: ['/images/product-6.jpg'],
    category: 'حجاب',
    inStock: true,
    likes: 67,
    createdAt: new Date().toISOString(),
  },
];

const defaultFeatures: Feature[] = [
  { id: '1', icon: 'truck', title: 'توصيل سريع', description: 'توصيل لجميع الولايات خلال 24-48 ساعة', color: '#FFD700' },
  { id: '2', icon: 'banknote', title: 'الدفع عند الاستلام', description: 'ادفعي عند استلام طلبك', color: '#4CAF50' },
  { id: '3', icon: 'refresh', title: 'ضمان التبديل', description: 'تبديل مجاني خلال 7 أيام', color: '#E91E63' },
  { id: '4', icon: 'gift', title: 'تغليف فاخر', description: 'تغليف هدايا مجاني', color: '#9C27B0' },
  { id: '5', icon: 'search', title: 'إمكانية الفحص', description: 'افحصي المنتج قبل الدفع', color: '#2196F3' },
  { id: '6', icon: 'shield', title: 'جودة عالية', description: 'منتجات أصلية 100%', color: '#FF9800' },
];

const defaultCredentials: AdminCredentials = {
  username: 'admin',
  password: 'lamsa2024',
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('storeSettings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('storeProducts');
    return saved ? JSON.parse(saved) : defaultProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('storeOrders');
    return saved ? JSON.parse(saved) : [];
  });

  const [features, setFeatures] = useState<Feature[]>(() => {
    const saved = localStorage.getItem('storeFeatures');
    return saved ? JSON.parse(saved) : defaultFeatures;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAdminAuthenticated') === 'true';
  });

  const [credentials] = useState<AdminCredentials>(() => {
    const saved = localStorage.getItem('adminCredentials');
    return saved ? JSON.parse(saved) : defaultCredentials;
  });

  useEffect(() => {
    localStorage.setItem('storeSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('storeProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('storeOrders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('storeFeatures', JSON.stringify(features));
  }, [features]);

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateProduct = (id: string, product: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...product } : p));
  };

  const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'likes'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const likeProduct = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    ));
  };

  const addOrder = (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  const updateFeature = (id: string, feature: Partial<Feature>) => {
    setFeatures(prev => prev.map(f => f.id === id ? { ...f, ...feature } : f));
  };

  const login = (username: string, password: string) => {
    if (username === credentials.username && password === credentials.password) {
      setIsAuthenticated(true);
      localStorage.setItem('isAdminAuthenticated', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAdminAuthenticated');
  };

  return (
    <StoreContext.Provider value={{
      settings,
      products,
      orders,
      features,
      isAuthenticated,
      updateSettings,
      updateProduct,
      addProduct,
      deleteProduct,
      likeProduct,
      addOrder,
      updateOrderStatus,
      deleteOrder,
      updateFeature,
      login,
      logout,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
