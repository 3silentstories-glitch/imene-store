import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, AlertCircle } from 'lucide-react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import Logo from '../components/Logo';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated, settings } = useStore();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(username, password)) {
      navigate('/dashboard');
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Logo size="lg" showGlow={true} />
        </div>

        {/* Login Form */}
        <div 
          className="bg-neutral-900 p-8 border"
          style={{ borderColor: `${settings.primaryColor}30` }}
        >
          <h2 
            className="text-2xl font-bold text-center mb-6"
            style={{ color: settings.primaryColor }}
          >
            تسجيل الدخول
          </h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-3 mb-4 bg-red-500/20 border border-red-500/50 text-red-400 text-sm"
            >
              <AlertCircle size={18} />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white/70 mb-2 text-sm">اسم المستخدم</label>
              <div className="relative">
                <User size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full p-3 pr-10 bg-black/50 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-gold"
                  placeholder="admin"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/70 mb-2 text-sm">كلمة المرور</label>
              <div className="relative">
                <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full p-3 pr-10 bg-black/50 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-gold"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 text-black font-bold"
              style={{ backgroundColor: settings.primaryColor }}
            >
              دخول
            </motion.button>
          </form>

          <p className="text-center text-white/40 text-xs mt-6">
            بيانات الدخول الافتراضية: admin / lamsa2024
          </p>
        </div>

        {/* Back to Store */}
        <div className="text-center mt-6">
          <a 
            href="/" 
            className="text-white/50 hover:text-white text-sm transition-colors"
          >
            ← العودة للمتجر
          </a>
        </div>
      </motion.div>
    </div>
  );
}
