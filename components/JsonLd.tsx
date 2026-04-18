export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "KARAKAR HOME",
    "url": "https://kavunluodakokusu.com.tr",
    "logo": "https://kavunluodakokusu.com.tr/images/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+90-545-181-4040",
      "contactType": "customer service",
      "areaServed": "TR",
      "availableLanguage": "Turkish"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Esenyalı Mah. Edebali Cad. No:13/A",
      "addressLocality": "Pendik",
      "addressRegion": "İstanbul",
      "postalCode": "34903",
      "addressCountry": "TR"
    },
    "sameAs": [
      "https://www.facebook.com/KARAKARHOME/",
      "https://www.instagram.com/karakarhome",
      "https://x.com/karakarhome",
      "https://www.youtube.com/@KARAKARHOME",
      "https://tr.pinterest.com/karakarhome/"
    ]
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Kavunlu Çubuklu Oda Kokusu",
    "description": "Doğal kavun esansıyla hazırlanan premium çubuklu oda kokusu. 100ml şişede sunulan, uzun süre kalıcı ferah koku.",
    "brand": {
      "@type": "Brand",
      "name": "KARAKAR HOME"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.karakarhome.com.tr/kavunlu-oda-kokusu/",
      "priceCurrency": "TRY",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "KARAKAR HOME"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "1000"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Ana Sayfa",
        "item": "https://kavunluodakokusu.com.tr"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Oda Kokuları",
        "item": "https://www.karakarhome.com.tr/oda-kokulari/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Kavunlu Oda Kokusu",
        "item": "https://kavunluodakokusu.com.tr"
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Kavunlu oda kokusu ne kadar süre dayanır?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Normal kullanım koşullarında 3-4 ay arası kesintisiz koku sağlar. Ortam sıcaklığı ve havalandırma durumu süreyi etkileyebilir."
        }
      },
      {
        "@type": "Question",
        "name": "100ml oda kokusu kaç metrekare için yeterli?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "100ml kavunlu oda kokusu 20-30 metrekare alanlar için idealdir. Daha geniş alanlarda birden fazla ürün kullanılabilir."
        }
      },
      {
        "@type": "Question",
        "name": "Çubuklu oda kokusu nasıl kullanılır?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Şişe kapağını açın, çubukları içine yerleştirin. İlk 24 saat içinde çubukları 2-3 kez çevirin. Haftalık olarak pozisyonlarını değiştirin."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
