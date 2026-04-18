import type { ContentPlan } from './content-types';

// Bu dosya frontend-builder tarafından güncellendi (polish sonrası).
// Son güncelleme: 2026-04-18T19:23:19.181Z
export const content: ContentPlan = {
  "meta": {
    "companyName": "Flowbase",
    "tagline": "Onboarding'i tahminden çıkarın; veriyle yönetin.",
    "description": "B2B SaaS ekipleri için müşteri onboarding ve aktivasyon platformu. Yeni müşterileriniz ilk haftada ürünü anlasın.",
    "language": "tr",
    "navigation": [
      {
        "label": "Ana Sayfa",
        "href": "/"
      },
      {
        "label": "Hakkımızda",
        "href": "/about"
      },
      {
        "label": "Özellikler",
        "href": "/services"
      },
      {
        "label": "Blog",
        "href": "/blog"
      },
      {
        "label": "İletişim",
        "href": "/contact"
      }
    ],
    "footer": {
      "about": "Flowbase, B2B SaaS ekiplerinin yeni müşterilerini ilk haftadan itibaren ürünle anlamlı şekilde buluşturmasını sağlar.",
      "columns": [
        {
          "title": "Şirket",
          "links": [
            {
              "label": "Hakkımızda",
              "href": "/about"
            },
            {
              "label": "Blog",
              "href": "/blog"
            },
            {
              "label": "İletişim",
              "href": "/contact"
            }
          ]
        },
        {
          "title": "Platform",
          "links": [
            {
              "label": "Özellikler",
              "href": "/services"
            }
          ]
        },
        {
          "title": "Yasal",
          "links": [
            {
              "label": "Gizlilik Politikası",
              "href": "/gizlilik"
            },
            {
              "label": "KVKK",
              "href": "/kvkk"
            },
            {
              "label": "Çerez Politikası",
              "href": "/cerez"
            }
          ]
        }
      ],
      "copyright": "© 2026 Flowbase. Tüm hakları saklıdır.",
      "social": [
        {
          "platform": "linkedin",
          "url": "https://linkedin.com/company/flowbase"
        },
        {
          "platform": "twitter",
          "url": "https://twitter.com/flowbase"
        }
      ]
    }
  },
  "pages": [
    {
      "slug": "home",
      "title": "Ana Sayfa",
      "metaTitle": "Flowbase | Müşteri Onboarding ve Aktivasyon Platformu",
      "metaDescription": "B2B SaaS ekipleri için onboarding platformu. Yeni müşterileriniz ilk haftada 'aha' anını yaşasın. 14 gün ücretsiz deneyin.",
      "sections": [
        {
          "type": "hero",
          "headline": "Onboarding'i tahminden çıkarın, veriyle yönetin.",
          "subheadline": "Müşterileriniz ilk 7 günde ürünün değerini görsün. Aktivasyon adımlarını tasarlayın, izleyin, iyileştirin.",
          "primaryCta": {
            "label": "14 Gün Ücretsiz Deneyin",
            "href": "/contact"
          },
          "secondaryCta": {
            "label": "Demo İsteyin",
            "href": "/contact"
          }
        },
        {
          "type": "feature-grid",
          "headline": "Neden Flowbase?",
          "items": [
            {
              "icon": "Compass",
              "title": "Adım adım onboarding akışları",
              "description": "Müşterilerinizi ürünün kritik özelliklerine en kısa yoldan götüren akışlar tasarlayın."
            },
            {
              "icon": "BarChart",
              "title": "Aktivasyon verisiyle karar alın",
              "description": "Hangi adımda takıldıklarını görün; tahminden değil, veriden hareketle iyileştirin."
            },
            {
              "icon": "Layers",
              "title": "Stripe, HubSpot ve Segment entegrasyonu",
              "description": "Zaten kullandığınız araçlarla konuşur; ekstra kurulum gerekmez."
            },
            {
              "icon": "Target",
              "title": "CS ekibiniz için gerçek zamanlı uyarılar",
              "description": "Müşteri takılınca customer success ekibiniz anında haberdar olur."
            }
          ]
        },
        {
          "type": "about",
          "headline": "Onboarding neden bu kadar zor?",
          "body": [
            "Çoğu SaaS ekibi onboarding'i bir kez kurar, sonra unutur. Müşteriler ürünü anlamadan ayrılır; neden ayrıldıklarını ise ancak churn sonrası fark ederler.",
            "Flowbase bu döngüyü kırar. Product manager ve customer success ekipleri, onboarding akışlarını canlı veriyle izler, darboğazları görür ve müşteri ilk haftasını geçmeden harekete geçer."
          ]
        },
        {
          "type": "stats",
          "headline": "Rakamlarla",
          "items": [
            {
              "label": "Aktif kullanıcı",
              "value": "12.500+",
              "_isPlaceholder": true
            },
            {
              "label": "Ülke",
              "value": "34",
              "_isPlaceholder": true
            },
            {
              "label": "Uptime (son 12 ay)",
              "value": "%99.98",
              "_isPlaceholder": true
            },
            {
              "label": "Günlük API çağrısı",
              "value": "4M+",
              "_isPlaceholder": true
            }
          ]
        },
        {
          "type": "services",
          "headline": "Platform ne yapıyor?",
          "items": [
            {
              "title": "Akış Tasarımcısı",
              "description": "Sürükle-bırak editörüyle onboarding adımlarını oluşturun. Koşullu dallar, görev listeleri ve ilerleme göstergeleri dahil."
            },
            {
              "title": "Aktivasyon Analitiği",
              "description": "Her müşterinin hangi adımda ilerlediğini, nerede durduğunu ve 'aha' anına ne zaman ulaştığını takip edin."
            },
            {
              "title": "Entegrasyon Merkezi",
              "description": "Stripe, HubSpot, Segment ve PostgreSQL bağlantılarıyla müşteri verisini tek noktadan yönetin."
            },
            {
              "title": "CS Uyarı Sistemi",
              "description": "Tanımladığınız eşiklere göre otomatik uyarılar; customer success ekibiniz doğru anda doğru müşteriyle ilgilenir."
            }
          ]
        },
        {
          "type": "testimonials",
          "headline": "Müşterilerimiz ne diyor",
          "items": [
            {
              "quote": "Entegrasyonu bir öğleden sonrada bitirdik; ertesi sabah ekip bize dönüp \"niye önceden kullanmıyorduk\" diye sordu.",
              "author": "Ceren B.",
              "role": "Büyüme lideri, orta ölçekli SaaS",
              "_isPlaceholder": true
            },
            {
              "quote": "Destek ekibi sadece soruyu cevaplamıyor, kullanımımızı iyileştirecek önerilerle geri dönüyor. Fark burada başlıyor.",
              "author": "Ege Ö.",
              "role": "Ürün yöneticisi",
              "_isPlaceholder": true
            },
            {
              "quote": "Veri tarafı şeffaf ve dışa aktarılabilir. Yıllardır lock-in endişesiyle baktığımız kategoride ilk rahat hissettiğimiz araç.",
              "author": "Serkan T.",
              "role": "CTO, fintech scale-up",
              "_isPlaceholder": true
            }
          ]
        },
        {
          "type": "cta",
          "headline": "14 günde aktivasyonu hissedin.",
          "subheadline": "Kurulum 30 dakikadan kısa. Kredi kartı yok, taahhüt yok — sadece müşterilerinizin ilk haftası.",
          "primaryCta": {
            "label": "Ücretsiz Başlayın",
            "href": "/contact"
          }
        }
      ]
    },
    {
      "slug": "about",
      "title": "Hakkımızda",
      "metaTitle": "Hakkımızda | Flowbase",
      "metaDescription": "Flowbase, B2B SaaS ekiplerinin onboarding süreçlerini veriyle yönetmesini sağlayan bir aktivasyon platformudur.",
      "sections": [
        {
          "type": "hero",
          "headline": "Onboarding'i bir kez kurup unutmayın.",
          "subheadline": "Flowbase, müşteri aktivasyonunu süregelen bir süreç olarak yönetir.",
          "primaryCta": {
            "label": "Demo Talep Edin",
            "href": "/contact"
          }
        },
        {
          "type": "about",
          "headline": "Neden var olduk?",
          "body": [
            "Flowbase, product manager ve customer success ekiplerinin onboarding süreçlerini içgüdüyle değil, veriyle yönetebilmesi için kuruldu. İlk haftada kaybedilen müşteri, en pahalı kayıptır.",
            "Stripe, HubSpot, Segment ve PostgreSQL gibi araçlarla entegre çalışarak mevcut iş akışlarınıza uyum sağlar. Yeni bir araç öğrenmek değil, elinizdeki veriyi anlamlı kılmak istiyoruz."
          ]
        },
        {
          "type": "feature-grid",
          "headline": "Nasıl çalışıyoruz?",
          "items": [
            {
              "icon": "CheckCircle",
              "title": "Veriyle tasarla",
              "description": "Onboarding akışlarını müşteri davranış verisiyle şekillendirin; sezgiyle değil."
            },
            {
              "icon": "Users",
              "title": "Ekibinizle birlikte",
              "description": "PM ve CS ekipleri aynı platformda çalışır; bilgi silosu oluşmaz."
            },
            {
              "icon": "Zap",
              "title": "Hızlı kurulum",
              "description": "Stripe veya HubSpot bağlantısıyla 30 dakikada çalışmaya başlayın."
            }
          ]
        },
        {
          "type": "cta",
          "headline": "Ekibinizle tanışalım mı?",
          "subheadline": "Demo talep edin, onboarding sürecinizi birlikte değerlendirelim.",
          "primaryCta": {
            "label": "Demo Talep Edin",
            "href": "/contact"
          }
        }
      ]
    },
    {
      "slug": "services",
      "title": "Özellikler",
      "metaTitle": "Özellikler | Flowbase",
      "metaDescription": "Flowbase'in onboarding akış tasarımcısı, aktivasyon analitiği ve entegrasyon merkezi hakkında detaylı bilgi alın.",
      "sections": [
        {
          "type": "hero",
          "headline": "Aktivasyonu veriyle yönetin.",
          "subheadline": "Onboarding'den churn'e kadar tüm süreci tek platformda görün.",
          "primaryCta": {
            "label": "14 Gün Ücretsiz Başlayın",
            "href": "/contact"
          }
        },
        {
          "type": "services",
          "headline": "Platform özellikleri",
          "items": [
            {
              "title": "Akış Tasarımcısı",
              "description": "Sürükle-bırak editörüyle onboarding adımları, koşullu dallar ve görev listeleri oluşturun. Değişiklikleri canlıya almak için mühendis desteği gerekmez."
            },
            {
              "title": "Aktivasyon Analitiği",
              "description": "Müşteri bazında ilerleme takibi, adım tamamlanma oranları ve 'aha anı' zaman çizelgesi. Darboğazları görün, akışı iyileştirin."
            },
            {
              "title": "Entegrasyon Merkezi",
              "description": "Stripe, HubSpot, Segment ve PostgreSQL ile iki yönlü veri akışı. Müşteri verisi nerede yaşıyorsa Flowbase oradan okur."
            },
            {
              "title": "CS Uyarı Sistemi",
              "description": "Belirlediğiniz aktivasyon eşikleri aşılmadığında customer success ekibinize otomatik bildirim gönderilir. Doğru anda doğru müşteriyle ilgilenin."
            }
          ]
        },
        {
          "type": "cta",
          "headline": "Tüm özellikleri canlı görün.",
          "subheadline": "Demo sırasında kendi onboarding akışınızı birlikte tasarlayabiliriz.",
          "primaryCta": {
            "label": "Demo Talep Edin",
            "href": "/contact"
          }
        },
        {
          "type": "faq",
          "headline": "Sık Sorulan Sorular",
          "items": [
            {
              "question": "Ücretsiz deneme var mı?",
              "answer": "14 gün boyunca kredi kartı bilgisi istemeden deneyebilirsiniz. Süre sonunda ücretli bir plana geçmezseniz hesap sadece okunur moda düşer.",
              "_isPlaceholder": true
            },
            {
              "question": "Fiyatlandırma nasıl işliyor?",
              "answer": "Aktif kullanıcı başına aylık ücret. Yıllık ödemede %20 indirim; kurumsal planlarda özel fiyatlandırma mevcut.",
              "_isPlaceholder": true
            },
            {
              "question": "Hangi entegrasyonlarınız var?",
              "answer": "Slack, Notion, Linear, GitHub, Google Workspace ve Zapier doğrudan destekleniyor. REST API ve webhook altyapısı ile ek entegrasyonlar mümkün.",
              "_isPlaceholder": true
            },
            {
              "question": "Verilerim nerede tutuluyor?",
              "answer": "AB (Frankfurt) bölgesinde; istek halinde ABD bölgesine taşıma yapılabilir. Tüm veriler at-rest şifreli, yedekler 30 gün geçmişe kadar erişilebilir.",
              "_isPlaceholder": true
            },
            {
              "question": "Güvenlik sertifikalarınız neler?",
              "answer": "SOC 2 Type II, GDPR ve KVKK uyumlu; yıllık penetrasyon testi raporları istek üzerine paylaşılıyor.",
              "_isPlaceholder": true
            },
            {
              "question": "Vazgeçmek istersem verilerimi alabilir miyim?",
              "answer": "Evet. Hesap iptalinde verileriniz 30 gün boyunca CSV ve JSON formatında indirilebilir kalır; sonrasında güvenli şekilde silinir.",
              "_isPlaceholder": true
            }
          ]
        }
      ]
    },
    {
      "slug": "contact",
      "title": "İletişim",
      "metaTitle": "İletişim | Flowbase",
      "metaDescription": "Flowbase ekibiyle iletişime geçin. Demo talebi, entegrasyon soruları ve destek için buradayız.",
      "sections": [
        {
          "type": "hero",
          "headline": "Konuşalım.",
          "subheadline": "Demo talebi veya entegrasyon soruları için ekibimiz burada.",
          "primaryCta": {
            "label": "Demo Talep Edin",
            "href": "mailto:hello@flowbase.io"
          }
        },
        {
          "type": "contact",
          "headline": "Bize ulaşın",
          "email": "hello@flowbase.io",
          "formEnabled": true
        }
      ]
    },
    {
      "slug": "blog",
      "title": "Blog",
      "metaTitle": "Blog | Flowbase",
      "metaDescription": "Onboarding stratejileri, aktivasyon metrikleri ve B2B SaaS büyümesi hakkında Flowbase ekibinden içerikler.",
      "sections": [
        {
          "type": "hero",
          "headline": "Onboarding üzerine düşünceler.",
          "subheadline": "Product manager ve CS ekipleri için pratik içerikler.",
          "primaryCta": {
            "label": "Ücretsiz Deneyin",
            "href": "/contact"
          }
        },
        {
          "type": "blog",
          "headline": "Blog",
          "description": "Ürün ve mühendislik ekibimizden paylaşımlar.",
          "items": [
            {
              "title": "Kurumsal kullanıcılar için yeni denetim günlüğü",
              "summary": "Büyük organizasyonlardan gelen geri bildirimle, tüm kritik aksiyonları filtrelenebilir bir zaman çizelgesinde görüntüleyebileceğiniz yeni panel yayında.",
              "date": "2026-03-18",
              "category": "Ürün",
              "_isPlaceholder": true
            },
            {
              "title": "10 kat büyüyen ekipler için dokümantasyon stratejisi",
              "summary": "Hızlı büyüyen ekiplerde bilgi nasıl hızla kaybolur ve bu kaybı engellemek için üç basit kural.",
              "date": "2026-02-25",
              "category": "Pratik",
              "_isPlaceholder": true
            },
            {
              "title": "Postgres'i tercih etme nedenlerimiz",
              "summary": "Öncelik sırası değişmeyen bir veri katmanı için neden hâlâ Postgres seçiyoruz; ve ölçeklendirirken dikkat ettiğimiz üç şey.",
              "date": "2026-01-30",
              "category": "Mühendislik",
              "_isPlaceholder": true
            }
          ]
        },
        {
          "type": "cta",
          "headline": "Okurken denemek ister misiniz?",
          "subheadline": "14 günlük ücretsiz erişimle Flowbase'i kendi verilerinizle test edin.",
          "primaryCta": {
            "label": "Ücretsiz Başlayın",
            "href": "/contact"
          }
        }
      ]
    }
  ]
};
