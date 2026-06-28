export type ContentSection = {
  h2: string;
  paragraphs: string[];
};

export type CategoryContent = {
  intro: string[];
  sections: ContentSection[];
  faq: { question: string; answer: string }[];
};

export const productContent: Record<string, CategoryContent> = {
  "implant-sistemleri": {
    intro: [
      "CSR Dental, 2005 yılından bu yana Türkiye'deki diş hekimleri ve kliniklere OMNItech, Medigma, Inclusive ve Direct Implant markalarının orijinal implant sistemlerini tedarik ediyor. Klinik bazında tekil sipariş, kliniklere özel stok planlaması ve cerrahi ekip için teknik destek sunuyoruz.",
      "İmplant sistemi seçimi; vaka tipine, kemik kalitesine ve klinik protokolünüze göre değişir. Bu sayfada en sık tercih edilen sistem tiplerini, yüzey işlemlerini ve sipariş öncesi dikkat edilmesi gereken teknik kriterleri özetliyoruz.",
    ],
    sections: [
      {
        h2: "Yüzey işlemi: SLA, RBM ve hibrit yüzeyler",
        paragraphs: [
          "İmplant yüzeyinin pürüzlülüğü, osseointegrasyon hızını doğrudan etkiler. SLA (asit ile pürüzlendirilmiş kumlama) yüzeyler, geniş bir klinik geçmişe sahip olduğu için özellikle standart protokollerde tercih edilir. RBM (reçine ile kumlama) yüzeyler ise daha homojen bir mikro-pürüzlülük profili sunar.",
          "Hibrit yüzey tasarımları — implantın koronal kısmında daha az pürüzlü, apikal kısmında daha agresif pürüzlülük — erken yüklemeye uygun vakalarda tercih edilebilir. Hangi yüzeyin sizin vaka dağılımınıza uygun olduğunu netleştirmek için ekibimizle teknik bir görüşme yapabilirsiniz.",
        ],
      },
      {
        h2: "Bağlantı tipi: iç hex ve konik bağlantı karşılaştırması",
        paragraphs: [
          "İç hex bağlantılar, abutment rotasyonunu mekanik olarak kilitleyen basit ve öngörülebilir bir geometriye sahiptir; stok parça uyumluluğu genellikle daha yüksektir. Konik bağlantılar ise implant-abutment ara yüzünde mikro sızıntıyı azaltma eğilimindedir ve özellikle estetik bölge vakalarında tercih edilir.",
          "Klinik protokolünüzde tek bir bağlantı tipine sabitlenmek yerine, vaka tipine göre iki sistemi paralel kullanan klinikler için stok planlamasını birlikte yapıyoruz; böylece her vaka için doğru parça elinizin altında oluyor.",
        ],
      },
      {
        h2: "Çap ve uzunluk seçimi: kemik hacmine göre planlama",
        paragraphs: [
          "Dar çaplı implantlar (3.3–3.75 mm) genellikle alt-üst keser bölgesi gibi sınırlı mesiodistal alanlarda kullanılır. Standart çap aralığı (4.0–4.5 mm) çoğu posterior vakada tercih edilirken, geniş çaplı implantlar (5.0 mm ve üzeri) düşük kemik kalitesinde birincil stabiliteyi artırmak için seçilebilir.",
          "Uzunluk seçimi, kemik yüksekliği ve sinüs/foramen gibi anatomik sınırlara bağlıdır. Kısa implantlar (8 mm ve altı) günümüzde sinüs lifting ihtiyacını azaltan bir alternatif olarak daha sık tercih ediliyor; bu implantlarda yüzey işlemi ve makro-geometri kritik önem taşır.",
        ],
      },
      {
        h2: "Klinik için stok planlaması ve sevkiyat",
        paragraphs: [
          "Aylık vaka hacminize göre minimum stok seviyesi önerisi hazırlıyoruz; böylece sık kullanılan çap/uzunluk kombinasyonları için sipariş beklemeden cerrahiye girebilirsiniz. İstanbul içi siparişlerde aynı gün, diğer illerde 1-2 iş günü içinde teslimat sağlıyoruz.",
          "Acil vaka ihtiyaçlarında WhatsApp üzerinden anlık stok teyidi alabilirsiniz; elimizde olmayan ölçüler için kargo süresini netleştiriyoruz, böylece hasta randevusunu buna göre planlayabilirsiniz.",
        ],
      },
    ],
    faq: [
      {
        question: "Hangi implant sistemini seçmeliyim?",
        answer:
          "Bu, vaka dağılımınıza, tercih ettiğiniz cerrahi protokole ve mevcut laboratuvar iş akışınıza bağlıdır. Klinik geçmişinizi ve sık karşılaştığınız vaka tiplerini paylaşırsanız, ekibimiz size uygun sistem ve stok kombinasyonunu önerebilir.",
      },
      {
        question: "Stokta olmayan bir çap/uzunluk için ne kadar sürede temin edebilirsiniz?",
        answer:
          "Distribütörü olduğumuz markalarda standart ölçüler genellikle elimizde bulunur. Özel ölçüler için tedarik süresi 2-5 iş günü arasında değişebilir; sipariş öncesi WhatsApp'tan kesin süreyi teyit ediyoruz.",
      },
      {
        question: "Farklı implant sistemlerine uyumlu abutment ve parça tedarik ediyor musunuz?",
        answer:
          "Evet, distribütörü olduğumuz sistemlere uyumlu orijinal abutment, taşıyıcı ve cerrahi kit parçalarını da tedarik ediyoruz. Detaylar için Abutment Çözümleri sayfamıza göz atabilirsiniz.",
      },
      {
        question: "Cerrahi ekip için eğitim/destek veriyor musunuz?",
        answer:
          "Dental Akademi kapsamında implant sistemlerine özel uygulama eğitimleri ve klinik destek sağlıyoruz. Yeni bir sisteme geçiş yapan klinikler için bu desteği özellikle öneriyoruz.",
      },
    ],
  },

  "kemik-greft-materyalleri": {
    intro: [
      "Kemik hacmi yetersiz vakalarda öngörülebilir bir sonuç almak, doğru greft materyali ve membran seçimine bağlıdır. CSR Dental, ksenogreft, alogreft ve sentetik greft seçeneklerini, uyumlu kolajen membranlarla birlikte kliniklere tedarik ediyor.",
      "Bu sayfada greft tiplerinin klinik kullanım alanlarını, rezorpsiyon sürelerini ve hangi vaka tipinde hangi materyalin tercih edildiğini özetliyoruz.",
    ],
    sections: [
      {
        h2: "Ksenogreft, alogreft ve sentetik greft farkı",
        paragraphs: [
          "Ksenogreft (genellikle bovine kaynaklı) materyaller, yavaş rezorpsiyon hızı sayesinde hacim korumanın öncelikli olduğu vakalarda (örn. sinüs lifting) yaygın olarak kullanılır. Alogreft (insan kaynaklı, işlenmiş) materyaller daha hızlı kemik dönüşümü sağlama eğilimindedir.",
          "Sentetik greftler (genellikle beta-trikalsiyum fosfat veya hidroksiapatit bazlı) ise kaynak materyaline bağlı klinik tercihlerden bağımsız, standardize edilmiş bir alternatif sunar ve özellikle daha küçük defektlerde tercih edilir.",
        ],
      },
      {
        h2: "Partikül boyutu ve defekt tipi ilişkisi",
        paragraphs: [
          "Küçük partikül boyutu (0.25–1.0 mm), küçük defektlerde ve soket koruma vakalarında daha kolay adaptasyon sağlar. Büyük partikül boyutu, sinüs lifting gibi geniş hacimli uygulamalarda mekanik stabiliteyi korumaya yardımcı olur.",
          "Defekt morfolojisine (duvarlı/duvarsız soket, lateral defekt, sinüs tabanı) göre doğru partikül boyutu ve membran kombinasyonu seçimi, greftin yerinde kalma süresini ve sonuçtaki kemik kalitesini doğrudan etkiler.",
        ],
      },
      {
        h2: "Kolajen membran seçimi ve kullanım süresi",
        paragraphs: [
          "Rezorbe olabilen kolajen membranlar, çıkarma işlemi gerektirmediği için çoğu klinik protokolde tercih edilir. Membranın yerinde kalma süresi (genellikle 4-6 ay) ile greft materyalinin rezorpsiyon hızının uyumlu olması, dokunun öngörülebilir şekilde olgunlaşmasını sağlar.",
          "Geniş defektlerde veya membran çökme riski olan vakalarda, takviyeli (titanyum güçlendirilmiş) membran seçenekleri değerlendirilebilir; bu seçenekler için stok ve fiyat bilgisi talep formundan sorulabilir.",
        ],
      },
    ],
    faq: [
      {
        question: "Hangi greft tipini seçmeliyim: ksenogreft mi sentetik mi?",
        answer:
          "Defektin hacmine, hacim koruma önceliğinize ve hasta tercihlerine (bazı hastalar hayvansal kaynaklı materyale karşı sentetik talep edebilir) bağlıdır. Vaka fotoğrafı/radyografi paylaşmadan kesin öneri vermiyoruz; genel eğilimleri WhatsApp üzerinden tartışabiliriz.",
      },
      {
        question: "Greft materyalinin saklama koşulları nelerdir?",
        answer:
          "Çoğu greft materyali oda sıcaklığında saklanabilir; ürün ambalajındaki saklama koşullarına uyulması önerilir. Sevkiyat sırasında soğuk zincir gerektiren özel ürünler için bu bilgi sipariş öncesi ayrıca belirtilir.",
      },
      {
        question: "Membran ve greft materyalini birlikte mi tedarik ediyorsunuz?",
        answer:
          "Evet, vaka için ihtiyaç duyduğunuz greft + membran kombinasyonunu tek siparişte birleştirebilirsiniz; bu genellikle sevkiyat ve stok takibini basitleştirir.",
      },
    ],
  },

  "abutment-cozumleri": {
    intro: [
      "Doğru abutment seçimi, restorasyonun hem mekanik ömrünü hem de estetik sonucunu belirler. CSR Dental, stok titanyum abutmentlar, özel üretim (CAD/CAM uyumlu) abutmentlar ve multi-unit çözümlerini tüm büyük implant sistemlerine uyumlu olarak tedarik ediyor.",
    ],
    sections: [
      {
        h2: "Titanyum ve zirkonyum abutment karşılaştırması",
        paragraphs: [
          "Titanyum abutmentlar (Ti-6Al-4V alaşımı), yüksek mekanik dayanımı sayesinde posterior bölgede ve yüksek yükleme beklenen vakalarda yaygın tercih edilir. Zirkonyum (ZrO₂) abutmentlar ise ışık geçirgenliği sayesinde özellikle anterior bölgede diş eti rengini olumsuz etkilemeden daha doğal bir görünüm sağlar.",
          "Hibrit abutmentlar — titanyum taban + zirkonyum üst yapı — mekanik güvenlik ile estetik beklentiyi dengelemek isteyen vakalarda tercih edilen bir orta yol sunar.",
        ],
      },
      {
        h2: "Multi-unit abutment ve açı seçenekleri",
        paragraphs: [
          "Multi-unit abutmentlar, özellikle tam ark ve sabit protez vakalarında implant açı sapmalarını telafi etmek için kullanılır. 0°, 15° ve 25° açı seçenekleri, implant yerleşim açısı ile protetik gereksinim arasındaki farkı kapatmaya yardımcı olur.",
          "Açı seçimi öncesinde implant pozisyonunun doğru ölçülmesi kritiktir; dijital tarama ile birlikte planlanan vakalarda açı seçimi genellikle daha öngörülebilir sonuç verir.",
        ],
      },
      {
        h2: "Sıkma torku ve protetik vidalama protokolü",
        paragraphs: [
          "Üretici tarafından belirtilen sıkma torku değerine (genellikle 20–35 Ncm aralığında, sisteme göre değişir) uyulması, vida gevşemesi riskini azaltır. Tork anahtarının kalibre edilmiş olması ve protokole sadık kalınması, uzun dönem mekanik komplikasyonları azaltan en basit önlemdir.",
        ],
      },
    ],
    faq: [
      {
        question: "Farklı implant markaları için uyumlu abutment buluyor musunuz?",
        answer:
          "Distribütörü olduğumuz sistemlere ek olarak, yaygın kullanılan diğer implant platformlarına uyumlu stok ve özel üretim abutment seçeneklerini de araştırıp tedarik edebiliyoruz. Sistem adını ve platform bilgisini paylaşırsanız uygunluğu teyit ederiz.",
      },
      {
        question: "Özel üretim (custom) abutment için süreç nasıl işliyor?",
        answer:
          "Dijital tarama dosyanızı (STL) ilettiğinizde, anlaşmalı üretim ortağımız üzerinden özel abutment üretim sürecini başlatıyoruz. Üretim süresi genellikle 5-10 iş günü arasındadır.",
      },
    ],
  },

  "dijital-intraoral-tarayicilar": {
    intro: [
      "Dijital iş akışına geçiş, klinik verimliliği ve hasta deneyimini doğrudan etkiler. CSR Dental, klinikler için intraoral tarayıcı tedariki, kurulum ve kullanım eğitimi sağlıyor; dijital ölçü ile geleneksel ölçü materyallerine olan bağımlılığı azaltıyor.",
    ],
    sections: [
      {
        h2: "Tarama hassasiyeti ve klinik etkisi",
        paragraphs: [
          "Tarayıcının hassasiyeti (genellikle tam ark taramada 50 mikron altı), özellikle multi-unit restorasyonlarda pasif uyum (passive fit) açısından belirleyicidir. Tarama yazılımının gerçek zamanlı hata bildirimi sunması, klinisyenin sandalye başında tarama kalitesini kontrol etmesini sağlar.",
        ],
      },
      {
        h2: "Dijital iş akışı: tarama, tasarım, üretim",
        paragraphs: [
          "Tarama sonrası STL/PLY dosyaları doğrudan laboratuvara veya kliniğin kendi CAD yazılımına aktarılabilir. Bu, geleneksel alçı model adımını ortadan kaldırarak hem teslim süresini kısaltır hem de model bozulması gibi hataları önler.",
          "İmplant vakalarında tarayıcı verisi, planlama yazılımı ile entegre edilerek cerrahi rehber (surgical guide) üretiminde de kullanılabilir; bu, dijital iş akışının cerrahi tarafa da taşınmasını sağlar.",
        ],
      },
      {
        h2: "Kurulum, eğitim ve teknik servis",
        paragraphs: [
          "Cihaz teslimatı ile birlikte klinik içi kurulum ve en az bir seans uygulamalı eğitim sağlıyoruz. Yazılım güncellemeleri ve donanım arızalarında teknik servis desteği, cihazın garanti süresine bağlı olarak farklılık gösterebilir; garanti koşullarını sipariş öncesi netleştiriyoruz.",
        ],
      },
    ],
    faq: [
      {
        question: "Tarayıcı hangi laboratuvar yazılımlarıyla uyumlu?",
        answer:
          "Çoğu modern intraoral tarayıcı, açık STL formatı sayesinde piyasadaki yaygın CAD/CAM yazılımlarıyla uyumlu çalışır. Kullandığınız laboratuvar yazılımını belirtirseniz uyumluluğu teyit ederiz.",
      },
      {
        question: "Cihaz arızasında teknik servis ne kadar sürede ulaşıyor?",
        answer:
          "İstanbul içi arızalarda genellikle 1-2 iş günü içinde teknisyen yönlendirmesi yapılır; diğer illerde uzaktan destek + yerinde servis koordinasyonu sağlanır.",
      },
    ],
  },

  "dental-ekipman-ve-cihazlar": {
    intro: [
      "Cerrahi motor, piezosurgery cihazı ve klinik ekipmanlarında doğru seçim, hem cerrahi güvenliği hem de işlem süresini etkiler. CSR Dental, bu ekipman grubunda tedarik, kurulum ve teknik servis desteği sağlıyor.",
    ],
    sections: [
      {
        h2: "Cerrahi motor seçimi: hız ve tork kontrolü",
        paragraphs: [
          "İmplant cerrahisinde kullanılan motorlarda geniş bir hız aralığı (0–40.000 rpm) ve hassas tork kontrolü (genellikle 5–80 Ncm), farklı kemik yoğunluklarında güvenli frezeleme ve implant yerleştirme için önemlidir. Otomatik tork sınırlama özelliği, aşırı sıkmayı önleyerek implant-kemik ara yüzünü korur.",
        ],
      },
      {
        h2: "Piezosurgery cihazlarının klinik avantajı",
        paragraphs: [
          "Piezoelektrik cerrahi cihazlar, yumuşak dokuya zarar vermeden sert dokuyu seçici olarak kesebilme özelliği sayesinde sinüs lifting ve kemik blok alma gibi işlemlerde tercih edilir. Bu, özellikle anatomik yapılara yakın çalışılan vakalarda ek bir güvenlik katmanı sağlar.",
        ],
      },
      {
        h2: "Bakım, sterilizasyon ve garanti süreci",
        paragraphs: [
          "Cihazların el aparatları (handpiece) genellikle otoklavda sterilize edilebilir; üretici talimatlarına uyulması cihaz ömrünü doğrudan etkiler. Standart garanti süresi 2 yıl olup, garanti kapsamındaki arızalarda parça ve işçilik ücretsizdir; garanti dışı servis için fiyat teklifi sunuyoruz.",
        ],
      },
    ],
    faq: [
      {
        question: "Mevcut cerrahi motorumun aksesuarlarını da tedarik ediyor musunuz?",
        answer:
          "Birçok yaygın marka için handpiece, ayak pedalı ve sarf aksesuarlarını tedarik edebiliyoruz. Cihaz model bilgisini paylaşırsanız uygun aksesuarı kontrol ederiz.",
      },
      {
        question: "Cihaz kurulumu klinikte mi yapılıyor?",
        answer:
          "Evet, büyük ekipman teslimatlarında (cerrahi motor, piezosurgery ünitesi vb.) klinik içi kurulum ve temel kullanım eğitimi standart olarak sağlanır.",
      },
    ],
  },
};
