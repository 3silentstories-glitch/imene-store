import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Package, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Logo from './Logo';

export default function Footer() {
  const { settings } = useStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t" style={{ borderColor: `${settings.primaryColor}30` }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="text-center md:text-right">
            <div className="mb-4">
              <Logo size="md" showGlow={false} />
            </div>
            <p className="text-white/50 text-sm mb-4">
              {settings.storeDescription}
            </p>
            <div className="space-y-2 text-sm text-white/50">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Phone size={14} style={{ color: settings.primaryColor }} />
                <span dir="ltr">{settings.whatsappNumber}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail size={14} style={{ color: settings.primaryColor }} />
                <span>contact@lamsatlouloua.com</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <MapPin size={14} style={{ color: settings.primaryColor }} />
                <span>الجزائر</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 
              className="font-bold mb-4"
              style={{ color: settings.primaryColor }}
            >
              روابط سريعة
            </h3>
            <div className="flex flex-col items-center gap-3">
              <motion.a
                href="#order"
                whileHover={{ scale: 1.05, x: -5 }}
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              >
                <Package size={16} style={{ color: settings.primaryColor }} />
                <span>طلبات جديدة</span>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, x: -5 }}
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              >
                <Truck size={16} style={{ color: settings.primaryColor }} />
                <span>تتبع الطلبات</span>
              </motion.a>
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-left">
            <h3 
              className="font-bold mb-4"
              style={{ color: settings.primaryColor }}
            >
              تواصلي معنا
            </h3>
            <div className="flex justify-center md:justify-start gap-4">
              {/* Facebook */}
              <motion.a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#1877F2]/20 border border-[#1877F2]/40 hover:bg-[#1877F2] transition-all"
              >
                <svg className="w-6 h-6 text-[#1877F2] group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </motion.a>

              {/* Instagram */}
              <motion.a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[#833AB4]/20 via-[#FD1D1D]/20 to-[#F77737]/20 border border-[#E4405F]/40 hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] transition-all"
              >
                <svg className="w-6 h-6 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </motion.a>

              {/* WhatsApp */}
              <motion.a
                href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366] transition-all"
              >
                <svg className="w-6 h-6 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div 
          className="py-6 border-t text-center"
          style={{ borderColor: `${settings.primaryColor}20` }}
        >
          <p className="text-sm text-white/40">
            © {currentYear} {settings.storeNameAr}. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
