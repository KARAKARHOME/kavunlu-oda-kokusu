'use client';

import { motion } from 'framer-motion';
import { Target, Users, Leaf, TrendingUp, Award, CheckCircle, Lightbulb, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Hakkimizda() {
  const values = [
    {
      icon: Leaf,
      title: 'Doğallık',
      description: 'Sentetik bileşenlerden uzak, doğa dostu üretim'
    },
    {
      icon: Award,
      title: 'Kalite',
      description: 'Laboratuvar testlerinden geçmiş premium formül'
    },
    {
      icon: Heart,
      title: 'Müşteri Odaklılık',
      description: 'İhtiyaçlara özel çözümler geliştirme'
    },
    {
      icon: TrendingUp,
      title: 'Sürekli Gelişim',
      description: 'Ar-Ge çalışmalarıyla yenilikçi ürünler'
    }
  ];

  const milestones = [
    { year: '2015', event: 'KARAKAR HOME markası kuruldu' },
    { year: '2018', event: 'Çubuklu oda kokusu serisi lansmanı' },
    { year: '2021', event: 'Kavunlu varyant piyasaya sürüldü' },
    { year: '2024', event: '10.000+ mutlu müşteriye ulaşıldı' }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-[var(--cream)] via-[var(--melon-accent)] to-[var(--mint-fresh)] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-64 h-64 bg-[var(--melon-primary)] rounded-full blur-3xl animate-float"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Hakkımızda</span>
            </h1>
            <p className="text-xl text-[var(--text-gray)] max-w-3xl mx-auto leading-relaxed">
              <strong>KARAKAR HOME</strong> olarak, <em>yaşam alanlarına</em> değer katan <u>koku çözümleri</u> sunuyoruz.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className="gradient-text">Vizyonumuz</span>
              </h2>
              <p className="text-lg text-[var(--text-gray)] mb-4 leading-relaxed">
                Modern insanın <strong>yaşam kalitesini</strong> artırmak için <em>koku teknolojisini</em> kullanıyoruz. Şehir hayatının <u>stresinden</u> uzaklaşmak isteyenlere doğal alternatifler sunuyoruz.
              </p>
              <p className="text-lg text-[var(--text-gray)] mb-4 leading-relaxed">
                Kavunlu oda kokumuz, bu misyonun <strong>somut göstergesi</strong>. Mevsimsel meyve aromaları, <em>psikolojik rahatlama</em> sağlıyor.
              </p>
              <div className="bg-gradient-to-br from-[var(--melon-accent)] to-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-[var(--text-dark)] mb-4 flex items-center">
                  <Target size={24} className="mr-2 text-[var(--melon-primary)]" />
                  Misyonumuz
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-[var(--melon-primary)] flex-shrink-0 mt-1" />
                    <span className="text-[var(--text-gray)]">Her eve ulaşabilir fiyatlarla premium kalite</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-[var(--melon-primary)] flex-shrink-0 mt-1" />
                    <span className="text-[var(--text-gray)]">Çevre dostu üretim süreçleri</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-[var(--melon-primary)] flex-shrink-0 mt-1" />
                    <span className="text-[var(--text-gray)]">Müşteri memnuniyeti odaklı hizmet</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-[var(--mint-fresh)] to-white p-8 rounded-2xl shadow-xl">
                <Users size={48} className="text-[var(--melon-primary)] mb-4" />
                <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-3">
                  Ekibimiz
                </h3>
                <p className="text-[var(--text-gray)] leading-relaxed mb-4">
                  <strong>Parfümeri uzmanları</strong>, kimya mühendisleri ve <em>tasarım ekibi</em> ile çalışıyoruz. Her ürün, <u>titiz testlerden</u> geçiyor.
                </p>
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[var(--melon-primary)]">
                      <th className="text-left py-2 text-[var(--text-dark)]">Departman</th>
                      <th className="text-left py-2 text-[var(--text-dark)]">Uzman Sayısı</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[var(--border-light)]">
                      <td className="py-3 text-[var(--text-gray)]">Ar-Ge</td>
                      <td className="py-3 text-[var(--text-gray)] font-semibold">8 kişi</td>
                    </tr>
                    <tr className="border-b border-[var(--border-light)]">
                      <td className="py-3 text-[var(--text-gray)]">Üretim</td>
                      <td className="py-3 text-[var(--text-gray)] font-semibold">15 kişi</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-[var(--text-gray)]">Kalite Kontrol</td>
                      <td className="py-3 text-[var(--text-gray)] font-semibold">5 kişi</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[var(--melon-accent)] to-[var(--mint-fresh)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Değerlerimiz</span>
            </h2>
            <p className="text-lg text-[var(--text-gray)] max-w-2xl mx-auto">
              Üretimden <strong>müşteri hizmetlerine</strong> kadar her aşamada <em>temel prensiplerimize</em> bağlı kalıyoruz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--melon-primary)] to-[var(--melon-dark)] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <value.icon size={32} color="white" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-dark)] mb-3">
                  {value.title}
                </h3>
                <p className="text-[var(--text-gray)] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Yolculuğumuz</span>
            </h2>
            <p className="text-lg text-[var(--text-gray)] max-w-2xl mx-auto">
              Kuruluşumuzdan bugüne <strong>önemli kilometre taşları</strong>.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[var(--melon-primary)] to-[var(--melon-dark)]"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-gradient-to-br from-[var(--melon-accent)] to-white p-6 rounded-xl shadow-lg inline-block">
                      <span className="text-3xl font-bold gradient-text block mb-2">{milestone.year}</span>
                      <p className="text-[var(--text-gray)] font-medium">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-gradient-to-br from-[var(--melon-primary)] to-[var(--melon-dark)] rounded-full border-4 border-white shadow-lg z-10"></div>
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[var(--melon-primary)] to-[var(--melon-dark)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Lightbulb size={64} className="mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Kavunlu Oda Kokusunu Keşfedin
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              <strong>Doğal formül</strong>, <em>uzun ömür</em>, <u>uygun fiyat</u>. Yaşam alanlarınızı dönüştürün.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/urun-detayi">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-[var(--melon-dark)] px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  Ürün Detayları
                </motion.button>
              </Link>
              <motion.a
                href="https://www.karakarhome.com.tr/kavunlu-oda-kokusu/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Sipariş Ver
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
