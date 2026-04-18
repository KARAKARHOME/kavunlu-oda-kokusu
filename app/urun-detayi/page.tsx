'use client';

import { motion } from 'framer-motion';
import { Package, Droplets, Clock, Thermometer, Wind, Shield, AlertCircle, CheckCircle2, Sparkles, Info } from 'lucide-react';

export default function UrunDetayi() {
  const specifications = [
    { label: 'Hacim', value: '100ml', icon: Droplets },
    { label: 'Kullanım Süresi', value: '3-4 Ay', icon: Clock },
    { label: 'Çubuk Sayısı', value: '6 Adet', icon: Package },
    { label: 'Sıcaklık Toleransı', value: '15-25°C', icon: Thermometer },
    { label: 'Kapsama Alanı', value: '20-30 m²', icon: Wind },
    { label: 'Güvenlik', value: 'Test Edilmiş', icon: Shield }
  ];

  const ingredients = [
    { name: 'Doğal Kavun Esansı', percentage: '35%', description: 'Saf meyve özü' },
    { name: 'Alkol Bazlı Taşıyıcı', percentage: '45%', description: 'Hızlı yayılım sağlar' },
    { name: 'Gliserin', percentage: '15%', description: 'Nem dengeleyici' },
    { name: 'Sabitleyici Ajanlar', percentage: '5%', description: 'Uzun ömür garantisi' }
  ];

  const usageSteps = [
    'Şişe kapağını dikkatlice açın',
    'Çubukları şişenin içine yerleştirin',
    'İlk 24 saat içinde çubukları 2-3 kez çevirin',
    'Haftalık olarak çubuk pozisyonlarını değiştirin',
    'Doğrudan güneş ışığından uzak tutun',
    'Çocukların erişemeyeceği yerde saklayın'
  ];

  const faqs = [
    {
      question: 'Kavunlu oda kokusu ne kadar süre dayanır?',
      answer: 'Normal kullanım koşullarında 3-4 ay arası kesintisiz koku sağlar. Ortam sıcaklığı ve havalandırma durumu süreyi etkileyebilir.'
    },
    {
      question: 'Alerjik reaksiyon riski var mı?',
      answer: 'Formülümüz dermatolojik testlerden geçmiştir. Ancak hassas cilt yapısına sahip kişiler önce küçük bir alanda test etmelidir.'
    },
    {
      question: 'Çubuk sayısını azaltabilir miyim?',
      answer: 'Evet, daha hafif koku yoğunluğu için 3-4 çubuk kullanabilirsiniz. Tüm çubukları kullanmak maksimum etki sağlar.'
    },
    {
      question: 'Hangi odalarda kullanılabilir?',
      answer: 'Yatak odası, oturma odası, banyo, ofis gibi kapalı alanlarda kullanıma uygundur. Mutfakta kullanımı önermiyoruz.'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-cream via-melon-accent to-mint-fresh overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-72 h-72 bg-melon-primary rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-20 w-64 h-64 bg-mint-fresh rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <span className="bg-gradient-to-r from-melon-primary to-melon-dark text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                100ml Premium Formül
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Ürün Detayları</span>
            </h1>
            <p className="text-xl text-text-gray max-w-3xl mx-auto leading-relaxed">
              <strong>Kavunlu çubuklu oda kokusu</strong> hakkında <em>bilmeniz gereken</em> <u>her şey</u>.
            </p>
          </motion.div>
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
              <span className="gradient-text">Teknik Özellikler</span>
            </h2>
            <p className="text-lg text-text-gray max-w-2xl mx-auto">
              Ürünümüzün <strong>detaylı spesifikasyonları</strong> ve <em>performans değerleri</em>.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specifications.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-melon-accent to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border-light"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-melon-primary to-melon-dark rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <spec.icon size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-text-dark mb-2">
                  {spec.label}
                </h3>
                <p className="text-2xl font-bold gradient-text">
                  {spec.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-mint-fresh to-melon-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">İçerik Analizi</span>
            </h2>
            <p className="text-lg text-text-gray max-w-2xl mx-auto">
              Formülümüzdeki <strong>bileşenler</strong> ve <em>oranları</em> şeffaf şekilde paylaşıyoruz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <h3 className="text-2xl font-bold text-text-dark mb-6 flex items-center">
                <Sparkles size={28} className="mr-3 text-melon-primary" />
                Bileşen Tablosu
              </h3>
              <div className="space-y-6">
                {ingredients.map((ingredient, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-border-light pb-4 last:border-b-0"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-text-dark">{ingredient.name}</span>
                      <span className="text-2xl font-bold gradient-text">{ingredient.percentage}</span>
                    </div>
                    <p className="text-sm text-text-gray">{ingredient.description}</p>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-melon-primary to-melon-dark h-2 rounded-full transition-all duration-1000"
                        style={{ width: ingredient.percentage }}
                      ></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <h3 className="text-2xl font-bold text-text-dark mb-6 flex items-center">
                <Info size={28} className="mr-3 text-melon-primary" />
                Kullanım Talimatları
              </h3>
              <ol className="space-y-4">
                {usageSteps.map((step, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-melon-primary to-melon-dark rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-text-gray leading-relaxed pt-1">{step}</span>
                  </motion.li>
                ))}
              </ol>

              <div className="mt-8 bg-gradient-to-br from-melon-accent to-white p-6 rounded-xl border-l-4 border-melon-primary">
                <div className="flex items-start space-x-3">
                  <AlertCircle size={24} className="text-melon-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-text-dark mb-2">Önemli Uyarı</h4>
                    <p className="text-sm text-text-gray leading-relaxed">
                      Ürün içeriği yutulmamalıdır. Göz temasından kaçının. Temas halinde bol suyla yıkayın.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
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
              <span className="gradient-text">Sıkça Sorulan Sorular</span>
            </h2>
            <p className="text-lg text-text-gray max-w-2xl mx-auto">
              Müşterilerimizin <strong>merak ettiği</strong> konulara <em>detaylı yanıtlar</em>.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gradient-to-br from-melon-accent to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-text-dark mb-4 flex items-start">
                  <CheckCircle2 size={24} className="text-melon-primary mr-3 flex-shrink-0 mt-1" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-text-gray leading-relaxed pl-9">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Kimyasal Bileşim Detayı */}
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
              <span className="gradient-text">Kimyasal Bileşim</span> ve Formülasyon
            </h2>
            <p className="text-lg text-text-gray max-w-3xl mx-auto leading-relaxed">
              Ürünümüzün <strong>bilimsel formülasyonu</strong>, doğal ve sentetik bileşenlerin <em>mükemmel dengesi</em> ile oluşturulmuştur. Her bileşen, <u>spesifik bir görev</u> üstlenir.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-melon-accent to-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-text-dark mb-6 flex items-center">
                  <Sparkles className="w-7 h-7 mr-3 text-melon-primary" />
                  Ana Bileşenler
                </h3>
                <div className="space-y-6">
                  {[
                    {
                      name: 'Cucumis Melo (Kavun) Özü',
                      percentage: '12%',
                      role: 'Dominant koku notu',
                      detail: 'Soğuk presleme yöntemiyle elde edilen doğal kavun esansı. Taze kesilmiş kavunun karakteristik aromasını taşır. Moleküler yapısı, uzun süre havada kalmasını sağlar.'
                    },
                    {
                      name: 'Etil Alkol (Denatüre)',
                      percentage: '75%',
                      role: 'Taşıyıcı solvent',
                      detail: 'Koku moleküllerinin hızlı buharlaşmasını sağlar. Denatüre edilmiş formülü, içme riskini ortadan kaldırır. Yüksek saflıkta (99.9%) kullanılır.'
                    },
                    {
                      name: 'Dipropilen Glikol',
                      percentage: '8%',
                      role: 'Nem tutucu',
                      detail: 'Formülün nem dengesini korur. Çubukların kurumasını önler. Buharlaşma hızını optimize eder. Cilt dostu, toksik olmayan yapıdadır.'
                    },
                    {
                      name: 'Sentetik Fiksatifler',
                      percentage: '5%',
                      role: 'Koku sabitleyici',
                      detail: 'Kavun aromasının kalıcılığını artırır. Moleküler bağlanma ile koku notalarını uzun süre tutar. IFRA standartlarına uygun, güvenli bileşenlerdir.'
                    }
                  ].map((component, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="border-l-4 border-melon-primary pl-6"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-text-dark text-lg">{component.name}</h4>
                        <span className="text-2xl font-bold gradient-text">{component.percentage}</span>
                      </div>
                      <p className="text-sm text-melon-primary font-semibold mb-2">{component.role}</p>
                      <p className="text-text-gray leading-relaxed">{component.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-mint-fresh to-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-text-dark mb-6 flex items-center">
                  <Shield className="w-7 h-7 mr-3 text-melon-primary" />
                  Güvenlik ve Sertifikalar
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'IFRA Uyumluluğu', desc: 'Uluslararası Parfüm Birliği standartlarına tam uyum' },
                    { title: 'Dermatolojik Test', desc: 'Cilt hassasiyeti testlerinden başarıyla geçmiştir' },
                    { title: 'Toksik Madde İçermez', desc: 'Ağır metal, formaldehit ve ftalat içermez' },
                    { title: 'Hayvan Dostu', desc: 'Hayvanlar üzerinde test edilmemiştir (Cruelty-Free)' },
                    { title: 'Çevre Dostu Ambalaj', desc: 'Geri dönüştürülebilir cam şişe kullanılır' },
                    { title: 'pH Dengeli', desc: 'Nötr pH değeri (6.5-7.5) cilt dostudur' }
                  ].map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3 p-4 bg-white rounded-xl"
                    >
                      <CheckCircle2 className="w-6 h-6 text-melon-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-text-dark mb-1">{cert.title}</h4>
                        <p className="text-sm text-text-gray">{cert.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-melon-accent to-white p-6 rounded-2xl shadow-lg border-l-4 border-melon-primary">
                <h4 className="font-bold text-text-dark mb-3 flex items-center">
                  <AlertCircle className="w-6 h-6 mr-2 text-melon-primary" />
                  Önemli Notlar
                </h4>
                <ul className="space-y-2 text-sm text-text-gray">
                  <li>• Ürün içeriği yutulmamalıdır</li>
                  <li>• Göz temasından kaçının, temas halinde bol suyla yıkayın</li>
                  <li>• Hamilelik ve emzirme döneminde doktor tavsiyesi alın</li>
                  <li>• Alev ve ısı kaynaklarından uzak tutun</li>
                  <li>• Çocukların erişemeyeceği yerde saklayın</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kullanım Senaryoları */}
      <section className="py-20 bg-gradient-to-br from-melon-accent to-mint-fresh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Gerçek Kullanım</span> Senaryoları
            </h2>
            <p className="text-lg text-text-gray max-w-3xl mx-auto leading-relaxed">
              Müşterilerimizin <strong>deneyimlerinden</strong> derlenen <em>gerçek kullanım örnekleri</em>. Her senaryo, <u>farklı ihtiyaçlara</u> çözüm sunar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Ev Ofisi - Konsantrasyon Artırma',
                user: 'Ayşe H. - Grafik Tasarımcı',
                scenario: 'Evden çalışan bir tasarımcı olarak günde 8-10 saat bilgisayar başında vakit geçiriyorum. Kavunlu oda kokusunu çalışma odamda kullanmaya başladıktan sonra konsantrasyonumun arttığını fark ettim. Özellikle öğleden sonra yaşadığım yorgunluk hissini azalttı. 4 çubuk kullanıyorum, koku yoğunluğu tam kıvamında. Şişeyi monitörümün arkasına yerleştirdim, böylece sürekli ferah bir ortamda çalışıyorum.',
                duration: '3.5 ay kullanım',
                rating: 5
              },
              {
                title: 'Yatak Odası - Uyku Kalitesi',
                user: 'Mehmet K. - Mühendis',
                scenario: 'Uykuya dalma sorunum vardı. Doktorum aromaterapi önerdi. Kavunlu oda kokusunu yatak odamda denedim. İlk gece farkı hissettim. Rahatlatıcı etkisi var. Yatmadan 1 saat önce odayı havalandırıp çubukları çeviriyorum. Sabahları daha dinç uyanıyorum. Eşim de çok memnun. 6 çubuk kullanıyoruz, gece boyunca hafif bir koku yayılıyor.',
                duration: '4 ay kullanım',
                rating: 5
              },
              {
                title: 'Banyo - Nem ve Koku Kontrolü',
                user: 'Zeynep A. - Öğretmen',
                scenario: 'Banyomuz küçük ve penceresi yok. Nem sorunu yaşıyorduk. Kavunlu oda kokusunu denedim. Hem nem kokusunu giderdi hem de ferah bir ortam yarattı. Duş sonrası buhar ile koku daha yoğun yayılıyor. 3 çubuk yeterli oluyor. Misafirler banyonun kokusunu çok beğeniyor. Artık havalandırma sıkıntısı yaşamıyoruz.',
                duration: '2.5 ay kullanım',
                rating: 4
              },
              {
                title: 'Ofis Resepsiyonu - İlk İzlenim',
                user: 'Can Y. - İşletme Sahibi',
                scenario: 'Ofisimizin girişinde kullanıyoruz. Müşteriler içeri girdiğinde hoş bir koku ile karşılaşıyor. Bu, ilk izlenimi olumlu etkiliyor. Klimanın kuru havasını dengeliyor. Resepsiyonist arkadaşımız da çalışma ortamından çok memnun. 8 çubuğun hepsini kullanıyoruz çünkü alan geniş. Ayda bir yeniliyoruz, maliyeti çok uygun.',
                duration: 'Sürekli kullanım',
                rating: 5
              }
            ].map((scenario, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-text-dark">{scenario.title}</h3>
                  <div className="flex">
                    {[...Array(scenario.rating)].map((_, i) => (
                      <span key={i} className="text-melon-primary text-xl">★</span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-melon-primary font-semibold mb-4">{scenario.user}</p>
                <p className="text-text-gray leading-relaxed mb-4 italic">"{scenario.scenario}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-border-light">
                  <span className="text-sm text-text-gray">{scenario.duration}</span>
                  <CheckCircle2 className="w-5 h-5 text-melon-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ürün Karşılaştırma */}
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
              <span className="gradient-text">Neden Kavunlu</span> Oda Kokusu?
            </h2>
            <p className="text-lg text-text-gray max-w-3xl mx-auto leading-relaxed">
              Diğer koku sistemleri ile <strong>detaylı karşılaştırma</strong>. Çubuklu sistemin <em>üstünlükleri</em> ve <u>avantajları</u> açıkça görülüyor.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-x-auto"
          >
            <table className="w-full bg-gradient-to-br from-melon-accent to-white rounded-2xl shadow-2xl overflow-hidden">
              <thead>
                <tr className="bg-gradient-to-r from-melon-primary to-melon-dark text-white">
                  <th className="px-6 py-5 text-left font-bold text-lg">Özellik</th>
                  <th className="px-6 py-5 text-center font-bold text-lg">Çubuklu Sistem</th>
                  <th className="px-6 py-5 text-center font-bold text-lg">Sprey Koku</th>
                  <th className="px-6 py-5 text-center font-bold text-lg">Elektrikli Difüzör</th>
                  <th className="px-6 py-5 text-center font-bold text-lg">Mum</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Kullanım Süresi', cubuk: '3-4 Ay', sprey: '2-3 Hafta', elektrik: '1-2 Ay', mum: '20-30 Saat' },
                  { feature: 'Elektrik Gereksinimi', cubuk: 'Yok ✓', sprey: 'Yok ✓', elektrik: 'Var ✗', mum: 'Yok ✓' },
                  { feature: 'Koku Yoğunluğu', cubuk: 'Ayarlanabilir ✓', sprey: 'Sabit ✗', elektrik: 'Ayarlanabilir ✓', mum: 'Sabit ✗' },
                  { feature: 'Güvenlik', cubuk: 'Yüksek ✓', sprey: 'Orta', elektrik: 'Orta', mum: 'Düşük ✗' },
                  { feature: 'Bakım Gereksinimi', cubuk: 'Minimal ✓', sprey: 'Yok ✓', elektrik: 'Orta', mum: 'Yüksek ✗' },
                  { feature: 'Maliyet Etkinlik', cubuk: 'Çok İyi ✓', sprey: 'Orta', elektrik: 'Düşük ✗', mum: 'Orta' },
                  { feature: 'Çevre Dostu', cubuk: 'Evet ✓', sprey: 'Kısmen', elektrik: 'Hayır ✗', mum: 'Kısmen' },
                  { feature: 'Taşınabilirlik', cubuk: 'Kolay ✓', sprey: 'Çok Kolay ✓', elektrik: 'Zor ✗', mum: 'Orta' }
                ].map((row, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border-light hover:bg-white/70 transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-text-dark">{row.feature}</td>
                    <td className="px-6 py-4 text-center bg-mint-fresh/30 font-semibold text-melon-primary">{row.cubuk}</td>
                    <td className="px-6 py-4 text-center text-text-gray">{row.sprey}</td>
                    <td className="px-6 py-4 text-center text-text-gray">{row.elektrik}</td>
                    <td className="px-6 py-4 text-center text-text-gray">{row.mum}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-melon-primary to-melon-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Package size={64} className="mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Hemen Sipariş Verin
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              <strong>100ml premium kavunlu oda kokusu</strong> ile yaşam alanlarınızı <em>ferahlatın</em>. <u>Hızlı kargo</u> avantajıyla kapınızda.
            </p>
            <motion.a
              href="https://www.karakarhome.com.tr/kavunlu-oda-kokusu/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-melon-dark px-12 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              Sipariş Ver
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
