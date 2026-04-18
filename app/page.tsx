'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Clock, Droplets, Heart, Shield, Award, CheckCircle2, Star, Leaf, Wind, ThermometerSun, Package, Lightbulb, TrendingUp, Users, Home as HomeIcon, Building2, Store } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF8F5] via-[#F8EDEB] to-[#E8F5E9]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FFB5A7] rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#E8F5E9] rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="inline-block mb-6"
              >
                <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                  100ml Premium Formül
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Kavunlu</span>
                <br />
                <span className="text-[#2C2C2C]">Çubuklu Oda Kokusu</span>
              </h1>

              <div className="space-y-4 mb-8">
                <p className="text-lg text-[#5A5A5A] leading-relaxed">
                  Yazın sıcak günlerinde <strong>taze kesilmiş kavunun</strong> o eşsiz aroması, insanın içini ferahlatan bir his yaratır. İşte tam da bu duyguyu yaşam alanlarınıza taşımak için geliştirdik: <em>Kavunlu Çubuklu Oda Kokusu</em>. Doğal kavun esansından elde edilen bu premium formül, <u>sentetik katkı maddelerinden</u> arındırılmış haliyle evinize tazelik katıyor.
                </p>
                <p className="text-lg text-[#5A5A5A] leading-relaxed">
                  Bambu çubuklar aracılığıyla ortama yayılan koku molekülleri, <strong>20-30 metrekare</strong> alanlarda homojen dağılım gösteriyor. Elektrik tüketimi gerektirmeyen bu sistem, <em>3-4 ay boyunca</em> kesintisiz hizmet sunuyor. Her sabah uyandığınızda sizi karşılayan ferah kavun kokusu, günün <u>pozitif başlamasını</u> sağlıyor.
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  href="https://www.karakarhome.com.tr/kavunlu-oda-kokusu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-6 h-6" />
                  <span>Hemen Sipariş Ver</span>
                </motion.a>

                <Link href="/urun-detayi">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border-2 border-[#FFB5A7] text-[#E8998D] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#F8EDEB] transition-all duration-300 w-full sm:w-auto"
                  >
                    Ürün Detayları
                  </motion.button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 flex items-center space-x-2 text-[#5A5A5A]"
              >
                <div className="flex -space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFB5A7] text-[#FFB5A7]" />
                  ))}
                </div>
                <span className="text-sm font-medium">1000+ Mutlu Müşteri</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative w-full h-[500px] lg:h-[600px]">
                <Image
                  src="/images/Kavunlu-Çubuklu-Oda-Kokusu.webp"
                  alt="Kavunlu Çubuklu Oda Kokusu 100ml"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Çubuklu Oda Kokusu Nedir Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Çubuklu Oda Kokusu</span> Nedir?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <p className="text-lg text-[#5A5A5A] leading-relaxed">
                Çubuklu oda kokuları, <strong>difüzyon prensibi</strong> ile çalışan aromaterapi ürünleridir. Cam şişe içindeki koku sıvısına yerleştirilen <em>bambu çubuklar</em>, gözenekli yapıları sayesinde sıvıyı emerek havaya yayar. Bu doğal buharlaşma süreci, <u>elektrik enerjisi</u> gerektirmeden ortamı kokulandırır.
              </p>
              <p className="text-lg text-[#5A5A5A] leading-relaxed">
                Geleneksel sprey oda kokuları anlık etki gösterirken, çubuklu sistemler <strong>24 saat kesintisiz</strong> hizmet verir. Koku yoğunluğunu ayarlamak için çubuk sayısını değiştirebilirsiniz. Daha <em>yoğun koku</em> için tüm çubukları, hafif esinti için 3-4 çubuğu kullanmanız yeterli.
              </p>
              <p className="text-lg text-[#5A5A5A] leading-relaxed">
                Bambu çubukların <strong>gözenekli yapısı</strong>, koku moleküllerinin düzenli yayılmasını sağlar. İlk kullanımda çubukları sıvıya batırıp çevirerek her iki ucun da ıslanmasını sağlayın. Haftalık çubuk çevirme işlemi, <u>koku performansını</u> maksimum seviyede tutar.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-[#F8EDEB] to-white p-8 rounded-2xl shadow-xl"
            >
              <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center">
                <Lightbulb className="w-7 h-7 mr-3 text-[#FFB5A7]" />
                Çalışma Prensibi
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Emilim Aşaması</h4>
                    <p className="text-[#5A5A5A]">Bambu çubuklar koku sıvısını gözenekleri aracılığıyla emer</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Yükselme Süreci</h4>
                    <p className="text-[#5A5A5A]">Sıvı kapiler etki ile çubuk boyunca yukarı doğru hareket eder</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Buharlaşma</h4>
                    <p className="text-[#5A5A5A]">Çubuk uçlarından koku molekülleri havaya karışır</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Yayılım</h4>
                    <p className="text-[#5A5A5A]">Ortam havasıyla karışan koku homojen dağılım gösterir</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kavun Aromasının Faydaları */}
      <section className="py-20 bg-gradient-to-br from-[#E8F5E9] to-[#F8EDEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Kavun Aromasının</span> Faydaları
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed">
              Bilimsel araştırmalar, <strong>meyve esanslı kokuların</strong> insan psikolojisi üzerinde <em>olumlu etkiler</em> yarattığını ortaya koyuyor. Kavun aroması özellikle <u>stres azaltma</u> ve ruh hali iyileştirme konusunda dikkat çekiyor.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center">
                  <Heart className="w-7 h-7 mr-3 text-[#FFB5A7]" />
                  Psikolojik Etkiler
                </h3>
                <div className="space-y-4">
                  <p className="text-[#5A5A5A] leading-relaxed">
                    Kavun kokusu, beynin <strong>limbik sistemini</strong> uyararak serotonin salgılanmasını tetikler. Bu nörotransmitter, <em>mutluluk hormonu</em> olarak bilinir ve ruh halini doğrudan etkiler. Özellikle <u>kapalı ofis ortamlarında</u> çalışanlar için moral artırıcı etki gösterir.
                  </p>
                  <p className="text-[#5A5A5A] leading-relaxed">
                    Yaz mevsimi ile ilişkilendirilen bu aroma, <strong>pozitif anıları</strong> canlandırır. Tatil günlerinde deniz kenarında yenilen kavun hatırası, zihinsel rahatlama sağlar. Bu duygusal bağ, <em>stres seviyelerini</em> düşürmeye yardımcı olur.
                  </p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center">
                  <Wind className="w-7 h-7 mr-3 text-[#FFB5A7]" />
                  Fiziksel Faydalar
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                    <span className="text-[#5A5A5A]">Baş ağrısı şiddetini azaltır ve migren ataklarını hafifletir</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                    <span className="text-[#5A5A5A]">Solunum yollarını ferahlatarak nefes almayı kolaylaştırır</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                    <span className="text-[#5A5A5A]">Uyku kalitesini artırır ve uykuya dalma süresini kısaltır</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                    <span className="text-[#5A5A5A]">Konsantrasyon seviyesini yükselterek verimlilik sağlar</span>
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
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6">
                  Etki Süresi Tablosu
                </h3>
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#FFB5A7]">
                      <th className="text-left py-3 text-[#2C2C2C] font-bold">Etki Türü</th>
                      <th className="text-left py-3 text-[#2C2C2C] font-bold">Başlangıç</th>
                      <th className="text-left py-3 text-[#2C2C2C] font-bold">Süre</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#F0E6E0]">
                      <td className="py-4 text-[#5A5A5A]">Stres azalması</td>
                      <td className="py-4 text-[#5A5A5A]">5-10 dk</td>
                      <td className="py-4 text-[#5A5A5A] font-semibold">2-3 saat</td>
                    </tr>
                    <tr className="border-b border-[#F0E6E0]">
                      <td className="py-4 text-[#5A5A5A]">Ruh hali iyileşmesi</td>
                      <td className="py-4 text-[#5A5A5A]">15-20 dk</td>
                      <td className="py-4 text-[#5A5A5A] font-semibold">4-6 saat</td>
                    </tr>
                    <tr className="border-b border-[#F0E6E0]">
                      <td className="py-4 text-[#5A5A5A]">Konsantrasyon artışı</td>
                      <td className="py-4 text-[#5A5A5A]">30-45 dk</td>
                      <td className="py-4 text-[#5A5A5A] font-semibold">3-4 saat</td>
                    </tr>
                    <tr>
                      <td className="py-4 text-[#5A5A5A]">Uyku kalitesi</td>
                      <td className="py-4 text-[#5A5A5A]">1-2 saat</td>
                      <td className="py-4 text-[#5A5A5A] font-semibold">Gece boyu</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-gradient-to-br from-[#F8EDEB] to-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-4">
                  Aromaterapi Bilgisi
                </h3>
                <p className="text-[#5A5A5A] leading-relaxed mb-4">
                  Aromaterapi, <strong>uçucu yağlar</strong> ve doğal esanslar kullanarak fiziksel ve psikolojik sağlığı destekleyen tamamlayıcı tıp dalıdır. Kavun esansı, <em>tatlı meyve notaları</em> kategorisinde yer alır.
                </p>
                <p className="text-[#5A5A5A] leading-relaxed">
                  Profesyonel aromaterapi uygulamalarında, kavun kokusu <u>gevşeme seanslarında</u> tercih edilir. Spa merkezleri ve wellness tesisleri, bu aromayla müşteri memnuniyetini artırır.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nasıl Kullanılır */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Çubuklu Oda Kokusu</span> Nasıl Kullanılır?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                step: '1',
                title: 'Şişeyi Hazırlayın',
                description: 'Ürünü düz bir yüzeye yerleştirin. Kapağı dikkatlice açın ve güvenli bir yerde saklayın. Şişenin devrilmeyeceği stabil bir alan seçin.',
                icon: Package
              },
              {
                step: '2',
                title: 'Çubukları Yerleştirin',
                description: 'Bambu çubukları şişenin içine dik olarak yerleştirin. İlk kullanımda tüm çubukları kullanmanız önerilir. Çubukları sıvıya batırıp çevirin.',
                icon: Droplets
              },
              {
                step: '3',
                title: 'İlk Aktivasyon',
                description: 'İlk 24 saat içinde çubukları 2-3 kez çevirin. Bu işlem, her iki ucun da ıslanmasını sağlar. Koku yayılımı 6-8 saat içinde başlar.',
                icon: Clock
              },
              {
                step: '4',
                title: 'Haftalık Bakım',
                description: 'Haftada bir kez çubukları çevirerek koku performansını maksimumda tutun. Bu işlem, gözeneklerin tıkanmasını önler.',
                icon: TrendingUp
              },
              {
                step: '5',
                title: 'Yoğunluk Ayarı',
                description: 'Daha yoğun koku için 6 çubuğun tamamını, orta yoğunluk için 4-5, hafif koku için 2-3 çubuk kullanın. İhtiyacınıza göre ayarlayın.',
                icon: Wind
              },
              {
                step: '6',
                title: 'Konum Seçimi',
                description: 'Doğrudan güneş ışığından uzak tutun. Havalandırma kanallarının yakınına yerleştirmeyin. Çocukların erişemeyeceği yükseklikte konumlandırın.',
                icon: Shield
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-[#F8EDEB] to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#2C2C2C]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[#5A5A5A] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#E8F5E9] to-[#F8EDEB] p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center">
              <ThermometerSun className="w-7 h-7 mr-3 text-[#FFB5A7]" />
              Kullanım İpuçları
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Sıcaklık Kontrolü</h4>
                    <p className="text-[#5A5A5A]">15-25°C arası ortam sıcaklığı ideal performans sağlar. Aşırı sıcak veya soğuk ortamlardan kaçının.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Havalandırma</h4>
                    <p className="text-[#5A5A5A]">Kapalı ortamlarda daha etkili çalışır. Sürekli havalandırılan alanlarda koku yoğunluğu azalır.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Çubuk Değişimi</h4>
                    <p className="text-[#5A5A5A]">2 ay sonra çubuklar gözeneklerini kaybeder. Yeni çubuk seti kullanarak performansı yenileyin.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#2C2C2C] mb-1">Güvenlik</h4>
                    <p className="text-[#5A5A5A]">Şişeyi devirmemeye dikkat edin. Dökülen sıvı mobilya yüzeylerinde leke bırakabilir.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kullanım Alanları */}
      <section className="py-20 bg-gradient-to-br from-[#F8EDEB] to-[#E8F5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Hangi Alanlarda</span> Kullanılır?
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed">
              Kavunlu çubuklu oda kokusu, <strong>evden ofise</strong>, <em>ticari mekanlardan</em> sağlık tesislerine kadar <u>geniş kullanım alanına</u> sahiptir.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Ev & Yaşam Alanları',
                icon: HomeIcon,
                items: [
                  { name: 'Oturma Odası', desc: 'Misafir ağırlama alanlarında hoş atmosfer yaratır' },
                  { name: 'Yatak Odası', desc: 'Rahat uyku için ferah ortam sağlar' },
                  { name: 'Banyo', desc: 'Nemli ortamlarda taze koku garantisi verir' },
                  { name: 'Giyinme Odası', desc: 'Kıyafetlere hoş koku transfer eder' },
                  { name: 'Çalışma Odası', desc: 'Konsantrasyonu artırarak verimlilik sağlar' }
                ]
              },
              {
                title: 'İş Yerleri & Ofisler',
                icon: Building2,
                items: [
                  { name: 'Ofis Odaları', desc: 'Çalışan motivasyonunu yükseltir' },
                  { name: 'Toplantı Salonları', desc: 'Profesyonel izlenim bırakır' },
                  { name: 'Resepsiyon', desc: 'İlk izlenimi güçlendirir' },
                  { name: 'Bekleme Alanı', desc: 'Ziyaretçi konforunu artırır' },
                  { name: 'Yönetici Odası', desc: 'Prestij ve kalite algısı yaratır' }
                ]
              },
              {
                title: 'Ticari Mekanlar',
                icon: Store,
                items: [
                  { name: 'Otel Lobisi', desc: 'Misafir deneyimini zenginleştirir' },
                  { name: 'Spa & Wellness', desc: 'Rahatlama seanslarını destekler' },
                  { name: 'Restoran', desc: 'Yemek öncesi iştah açıcı etki yapar' },
                  { name: 'Mağaza', desc: 'Müşteri kalış süresini uzatır' },
                  { name: 'Güzellik Salonu', desc: 'Lüks hizmet algısı oluşturur' }
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-2xl flex items-center justify-center mr-4">
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2C2C2C]">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-4">
                  {category.items.map((item, i) => (
                    <li key={i} className="border-b border-[#F0E6E0] pb-3 last:border-b-0">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-[#FFB5A7] mt-2 flex-shrink-0"></div>
                        <div>
                          <h4 className="font-bold text-[#2C2C2C] mb-1">{item.name}</h4>
                          <p className="text-sm text-[#5A5A5A]">{item.desc}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ürün Özellikleri Tablosu */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Teknik Özellikler</span> ve Performans
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed">
              Ürünümüzün <strong>detaylı spesifikasyonları</strong>, kullanım değerleri ve <em>performans kriterleri</em> aşağıdaki tabloda sunulmuştur. Her bir özellik, <u>laboratuvar testleri</u> ile doğrulanmıştır.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-x-auto"
          >
            <table className="w-full bg-gradient-to-br from-[#F8EDEB] to-white rounded-2xl shadow-xl overflow-hidden">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] text-white">
                  <th className="px-6 py-4 text-left font-bold text-lg">Özellik</th>
                  <th className="px-6 py-4 text-left font-bold text-lg">Değer</th>
                  <th className="px-6 py-4 text-left font-bold text-lg">Açıklama</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Hacim', value: '100ml', desc: 'Standart kullanım için ideal miktar' },
                  { feature: 'Kullanım Süresi', value: '3-4 Ay', desc: 'Normal oda sıcaklığında kesintisiz hizmet' },
                  { feature: 'Kapsama Alanı', value: '20-30 m²', desc: 'Orta büyüklükte odalar için yeterli' },
                  { feature: 'Çubuk Sayısı', value: '8 Adet', desc: 'Doğal bambu çubuklar dahildir' },
                  { feature: 'Çubuk Uzunluğu', value: '25 cm', desc: 'Optimum difüzyon için tasarlandı' },
                  { feature: 'Alkol Oranı', value: '%85', desc: 'Hızlı buharlaşma ve yayılım sağlar' },
                  { feature: 'Esans Konsantrasyonu', value: '%15', desc: 'Yoğun ve kalıcı koku garantisi' },
                  { feature: 'Şişe Malzemesi', value: 'Cam', desc: 'Geri dönüştürülebilir, çevre dostu' },
                  { feature: 'Ağırlık', value: '180g', desc: 'Sıvı ve şişe toplam ağırlığı' },
                  { feature: 'Renk', value: 'Şeffaf', desc: 'Sıvı seviyesi takibi için ideal' },
                  { feature: 'Koku Ailesi', value: 'Meyvemsi', desc: 'Taze kavun dominant notalar' },
                  { feature: 'pH Değeri', value: '6.5-7.5', desc: 'Cilt dostu, nötr formül' }
                ].map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-[#F0E6E0] hover:bg-white/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-[#2C2C2C]">{item.feature}</td>
                    <td className="px-6 py-4 text-[#FFB5A7] font-semibold text-lg">{item.value}</td>
                    <td className="px-6 py-4 text-[#5A5A5A]">{item.desc}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Sıkça Sorulan Sorular */}
      <section className="py-20 bg-gradient-to-br from-[#E8F5E9] to-[#F8EDEB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Sıkça Sorulan</span> Sorular
            </h2>
            <p className="text-lg text-[#5A5A5A] leading-relaxed">
              Müşterilerimizin <strong>en çok merak ettiği</strong> konulara <em>detaylı yanıtlar</em> hazırladık. Aklınıza takılan <u>her sorunun cevabı</u> burada.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'Kavunlu oda kokusu ne kadar süre dayanır?',
                a: 'Normal kullanım koşullarında 3-4 ay arası kesintisiz koku sağlar. Ortam sıcaklığı 18-24°C arasında olduğunda bu süre maksimum seviyeye ulaşır. Çubukları haftalık çevirerek kullanım ömrünü uzatabilirsiniz. Direkt güneş ışığından uzak tutmanız, buharlaşma hızını dengeler ve ürün ömrünü artırır.'
              },
              {
                q: 'Çubuk sayısını azaltırsam ne olur?',
                a: 'Çubuk sayısını azaltmak koku yoğunluğunu düşürür ama kullanım süresini uzatır. 8 çubukla 3 ay dayanacak ürün, 4 çubukla 5-6 ay kullanılabilir. Küçük odalarda (10-15 m²) 3-4 çubuk yeterlidir. Geniş alanlarda (25-30 m²) tüm çubukları kullanmanızı öneririz. İlk hafta tüm çubukları kullanıp sonra azaltmak da etkili bir yöntemdir.'
              },
              {
                q: 'Alerjik reaksiyon yapar mı?',
                a: 'Ürünümüz dermatolojik testlerden geçmiştir ve cilt dostu formüle sahiptir. Ancak parfüm alerjisi olanlar dikkatli olmalıdır. İlk kullanımda odayı 10 dakika havalandırarak test edebilirsiniz. Astım veya solunum yolu hassasiyeti varsa çubuk sayısını azaltın. Hamilelik döneminde kullanımdan önce doktorunuza danışmanızı tavsiye ederiz.'
              },
              {
                q: 'Çocukların bulunduğu odalarda kullanılabilir mi?',
                a: 'Evet, çocuk odalarında güvenle kullanılabilir. Ancak şişeyi çocukların ulaşamayacağı yüksek bir yere yerleştirin. Sıvı yutulmamalıdır. 3 yaş altı bebekler için koku yoğunluğunu azaltmak adına 2-3 çubuk kullanın. Ürün içeriği toksik madde içermez ama yine de çocukların dokunmaması önemlidir.'
              },
              {
                q: 'Koku çok yoğun gelirse ne yapmalıyım?',
                a: 'Çubuk sayısını 4-5 adede düşürün ve odayı 15 dakika havalandırın. Şişeyi pencere kenarından uzağa, hava akımının az olduğu bir köşeye yerleştirin. İlk 24 saatte koku yoğunluğu normalden fazla olabilir, bu doğaldır. Birkaç gün içinde koku dengeli seviyeye gelecektir. Hassas burun yapınız varsa başlangıçta 2 çubukla başlayın.'
              },
              {
                q: 'Diğer oda kokuları ile karıştırabilir miyim?',
                a: 'Farklı kokuları aynı odada kullanmak önerilmez çünkü aromalar birbirini baskılayabilir. Kavunlu oda kokusunu tek başına kullanmanız, notaların tam olarak algılanmasını sağlar. Farklı odalarda farklı kokular kullanabilirsiniz. Eğer değişiklik istiyorsanız mevcut ürünü bitirdikten sonra yeni kokuya geçin.'
              },
              {
                q: 'Şişe devrilirse ne yapmalıyım?',
                a: 'Hemen kağıt havlu ile sıvıyı emmeye çalışın. Ahşap yüzeylerde leke bırakabilir, bu yüzden hızlı müdahale önemlidir. Dökülen bölgeyi ılık su ve sabunla temizleyin. Halı veya kumaşa dökülürse leke çıkarıcı kullanabilirsiniz. Şişeyi düz ve sabit bir yüzeye yerleştirerek devrilme riskini minimize edin.'
              },
              {
                q: 'Sıvı bitince çubukları tekrar kullanabilir miyim?',
                a: 'Hayır, çubuklar tek kullanımlıktır. Gözenekleri koku sıvısı ile doymuştur ve yeni sıvı emmez. Yeni ürün aldığınızda kutuda gelen yeni çubukları kullanın. Eski çubukları geri dönüşüme atabilirsiniz çünkü doğal bambudan üretilmiştir. Çubukları temizleyip başka amaçla kullanmak koku kalıntısı bırakacağından önerilmez.'
              },
              {
                q: 'Yazın sıcak havalarda kullanım nasıl olmalı?',
                a: 'Sıcak havalarda buharlaşma hızı artar, bu nedenle çubuk sayısını 5-6 ya düşürün. Klimanın direkt üflemediği bir yere koyun. Güneş ışığından kesinlikle uzak tutun. Sıcak odalarda (25°C üzeri) ürün 2-2.5 ay dayanabilir. Serinletici etkisi yaz aylarında daha belirgin hissedilir.'
              },
              {
                q: 'Kış aylarında performansı düşer mi?',
                a: 'Kış aylarında buharlaşma yavaşlar ama koku kalıcılığı artar. Kalorifer yakınına koymayın, aşırı ısı sıvıyı hızla tüketir. Soğuk odalarda (15-18°C) 4-5 ay kullanım süresi elde edebilirsiniz. Kış aylarında tüm çubukları kullanmanız daha etkili sonuç verir.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-4 flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-[#FFB5A7] mr-3 flex-shrink-0 mt-1" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-[#5A5A5A] leading-relaxed pl-9">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bakım ve Saklama */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FFB5A7] to-[#E8998D] bg-clip-text text-transparent">Bakım ve Saklama</span> Koşulları
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed">
              Ürününüzden <strong>maksimum verim</strong> almak için doğru bakım ve saklama koşulları kritik önem taşır. Aşağıdaki <em>önerilere uyarak</em> kullanım ömrünü <u>uzatabilirsiniz</u>.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ThermometerSun,
                title: 'Sıcaklık Kontrolü',
                tips: [
                  '18-24°C arası ideal sıcaklık aralığıdır',
                  'Kalorifer ve klima ünitelerinden 1 metre uzakta tutun',
                  'Direkt güneş ışığından koruyun',
                  'Sıcak yaz günlerinde gölge alanda saklayın',
                  'Aşırı soğuktan da korunmalıdır (5°C altı)'
                ]
              },
              {
                icon: Shield,
                title: 'Güvenlik Önlemleri',
                tips: [
                  'Çocukların ve evcil hayvanların erişemeyeceği yerde tutun',
                  'Düz ve sabit bir yüzeye yerleştirin',
                  'Devrilmeye karşı köşe veya duvara yakın konumlandırın',
                  'Gıda maddelerinden ayrı saklayın',
                  'Kullanım sonrası kapağı sıkıca kapatın'
                ]
              },
              {
                icon: Droplets,
                title: 'Performans İpuçları',
                tips: [
                  'Haftada bir kez çubukları ters çevirin',
                  'İlk kullanımda 24 saat bekleyin',
                  'Çubukları ayda bir değiştirin (opsiyonel)',
                  'Sıvı seviyesini düzenli kontrol edin',
                  'Bitiminde şişeyi geri dönüşüme atın'
                ]
              }
            ].map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-[#F8EDEB] to-white p-8 rounded-2xl shadow-xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <section.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFB5A7] flex-shrink-0 mt-0.5" />
                      <span className="text-[#5A5A5A] leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#FFB5A7] to-[#E8998D] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Yaşam Alanınızı Dönüştürün
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              <strong>100ml premium kavunlu formül</strong> ile <em>3-4 ay</em> kesintisiz <u>ferahlık</u>. Hemen sipariş verin, farkı yaşayın.
            </p>
            <motion.a
              href="https://www.karakarhome.com.tr/kavunlu-oda-kokusu/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-[#E8998D] px-12 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              Şimdi Sipariş Ver
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
