'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, User, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function Iletisim() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      content: '+90 545 181 40 40',
      link: 'tel:+905451814040'
    },
    {
      icon: Mail,
      title: 'E-Posta',
      content: 'info@Kavunlusabunodakokusu.com.tr',
      link: 'mailto:info@Kavunlusabunodakokusu.com.tr'
    },
    {
      icon: MapPin,
      title: 'Adres',
      content: 'Esenyalı Mah. Edebali Cad. No:13/A 34903 Pendik / İstanbul',
      link: 'https://maps.google.com/?q=Esenyalı+Mah.+Edebali+Cad.+No:13/A+34903+Pendik+İstanbul'
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      content: 'Pazartesi - Cumartesi: 09:00 - 18:00',
      link: null
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Merhaba, ${formData.name} isimli müşteri olarak iletişime geçmek istiyorum.\n\nE-posta: ${formData.email}\nTelefon: ${formData.phone}\n\nMesaj: ${formData.message}`;
    const whatsappUrl = `https://wa.me/905451814040?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-cream via-melon-accent to-mint-fresh overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-melon-primary rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-20 w-64 h-64 bg-mint-fresh rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">İletişim</span>
            </h1>
            <p className="text-xl text-text-gray max-w-3xl mx-auto leading-relaxed">
              <strong>Kavunlu oda kokusu</strong> hakkında <em>sorularınız</em> için <u>bize ulaşın</u>.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-melon-accent to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border-light"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-melon-primary to-melon-dark rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <info.icon size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-text-dark mb-3">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-text-gray hover:text-melon-primary transition-colors leading-relaxed block"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-text-gray leading-relaxed">
                    {info.content}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="gradient-text">Mesaj Gönderin</span>
              </h2>
              <p className="text-lg text-text-gray mb-8 leading-relaxed">
                Formu doldurarak <strong>WhatsApp üzerinden</strong> doğrudan <em>iletişime</em> geçebilirsiniz. Ekibimiz <u>en kısa sürede</u> yanıt verecektir.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-text-dark mb-2 flex items-center">
                    <User size={18} className="mr-2 text-melon-primary" />
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-light focus:border-melon-primary focus:outline-none transition-colors bg-white text-text-dark"
                    placeholder="Adınızı yazın"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-text-dark mb-2 flex items-center">
                    <Mail size={18} className="mr-2 text-melon-primary" />
                    E-Posta Adresiniz
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-light focus:border-melon-primary focus:outline-none transition-colors bg-white text-text-dark"
                    placeholder="ornek@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-text-dark mb-2 flex items-center">
                    <Phone size={18} className="mr-2 text-melon-primary" />
                    Telefon Numaranız
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-light focus:border-melon-primary focus:outline-none transition-colors bg-white text-text-dark"
                    placeholder="0555 555 55 55"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-text-dark mb-2 flex items-center">
                    <MessageSquare size={18} className="mr-2 text-melon-primary" />
                    Mesajınız
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border-light focus:border-melon-primary focus:outline-none transition-colors resize-none bg-white text-text-dark"
                    placeholder="Mesajınızı buraya yazın..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-melon-primary to-melon-dark text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>WhatsApp ile Gönder</span>
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-mint-fresh to-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-text-dark mb-6">
                  Hızlı İletişim Kanalları
                </h3>
                <div className="space-y-4">
                  <motion.a
                    href="https://wa.me/905451814040?text=Merhaba"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    <MessageCircle size={24} />
                    <div>
                      <div className="font-bold">WhatsApp Destek</div>
                      <div className="text-sm opacity-90">Anında yanıt alın</div>
                    </div>
                  </motion.a>

                  <motion.a
                    href="https://tawk.to/karakar"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-4 bg-gradient-to-r from-melon-primary to-melon-dark text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    <MessageCircle size={24} />
                    <div>
                      <div className="font-bold">Canlı Destek</div>
                      <div className="text-sm opacity-90">Online sohbet başlat</div>
                    </div>
                  </motion.a>

                  <motion.a
                    href="tel:+905451814040"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    <Phone size={24} />
                    <div>
                      <div className="font-bold">Telefon Desteği</div>
                      <div className="text-sm opacity-90">Hemen arayın</div>
                    </div>
                  </motion.a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-melon-accent to-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-text-dark mb-4">
                  Konum Bilgisi
                </h3>
                <p className="text-text-gray mb-6 leading-relaxed">
                  <strong>Pendik merkez</strong> konumunda bulunan <em>mağazamızı</em> ziyaret edebilirsiniz. Ürünlerimizi <u>yerinde inceleyip</u> satın alabilirsiniz.
                </p>
                <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3014.0!2d29.2!3d40.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDU0JzAwLjAiTiAyOcKwMTInMDAuMCJF!5e0!3m2!1str!2str!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-melon-dark to-[#D17A6F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Size Nasıl Yardımcı Olabiliriz?
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              <strong>Kavunlu oda kokusu</strong> siparişleriniz, <em>ürün bilgileri</em> veya <u>genel sorularınız</u> için yanınızdayız.
            </p>
            <motion.a
              href="https://www.karakarhome.com.tr/kavunlu-oda-kokusu/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-melon-dark px-12 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              Hemen Sipariş Ver
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
