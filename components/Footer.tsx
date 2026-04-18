'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Share2, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Share2, href: 'https://www.facebook.com/KARAKARHOME/', label: 'Facebook' },
    { icon: Share2, href: 'https://www.instagram.com/karakarhome', label: 'Instagram' },
    { icon: Share2, href: 'https://x.com/karakarhome', label: 'Twitter' },
    { icon: Share2, href: 'https://www.youtube.com/@KARAKARHOME', label: 'YouTube' },
  ];

  const quickLinks = [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/hakkimizda', label: 'Hakkımızda' },
    { href: '/urun-detayi', label: 'Ürün Detayı' },
    { href: '/iletisim', label: 'İletişim' },
  ];

  return (
    <footer className="bg-gradient-to-br from-melon-accent via-white to-mint-fresh border-t-4 border-melon-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Kavunlu Oda Kokusu
            </h3>
            <p className="text-text-gray leading-relaxed mb-6">
              Doğal kavun esansıyla hazırlanan, 100ml şişede sunulan premium çubuklu oda kokusu. Yaşam alanlarınıza ferahlık katın.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-melon-primary to-melon-dark flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold text-text-dark mb-6">
              Hızlı Bağlantılar
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-gray hover:text-melon-primary transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 rounded-full bg-melon-primary mr-3 group-hover:scale-125 transition-transform"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://www.karakarhome.com.tr/oda-kokulari/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-gray hover:text-melon-primary transition-colors duration-300 flex items-center group"
                >
                  <span className="w-2 h-2 rounded-full bg-melon-primary mr-3 group-hover:scale-125 transition-transform"></span>
                  Oda Kokusu Koleksiyonu
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold text-text-dark mb-6">
              İletişim Bilgileri
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+905451814040"
                  className="flex items-start space-x-3 text-text-gray hover:text-melon-primary transition-colors group"
                >
                  <Phone size={20} className="mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span>+90 545 181 40 40</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@Kavunlusabunodakokusu.com.tr"
                  className="flex items-start space-x-3 text-text-gray hover:text-melon-primary transition-colors group"
                >
                  <Mail size={20} className="mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="break-all">info@Kavunlusabunodakokusu.com.tr</span>
                </a>
              </li>
              <li>
                <div className="flex items-start space-x-3 text-text-gray">
                  <MapPin size={20} className="mt-1 flex-shrink-0" />
                  <span>Esenyalı Mah. Edebali Cad. No:13/A 34903 Pendik / İstanbul</span>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold text-text-dark mb-6">
              Destek Kanalları
            </h4>
            <div className="space-y-4">
              <motion.a
                href="https://wa.me/905451814040?text=Merhaba"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-lg hover:shadow-lg transition-shadow"
              >
                <MessageCircle size={20} />
                <span className="font-medium">WhatsApp Destek</span>
              </motion.a>
              <motion.a
                href="https://tawk.to/karakar"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3 bg-gradient-to-r from-melon-primary to-melon-dark text-white px-4 py-3 rounded-lg hover:shadow-lg transition-shadow"
              >
                <MessageCircle size={20} />
                <span className="font-medium">Canlı Destek</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border-light text-center"
        >
          <p className="text-text-gray text-sm">
            © {new Date().getFullYear()} Kavunlu Çubuklu Oda Kokusu. Tüm hakları saklıdır.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
