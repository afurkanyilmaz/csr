export type LocationContent = {
  intro: string[];
  sections: { h2: string; paragraphs: string[] }[];
  faq: { question: string; answer: string }[];
  hasLocalOffice: boolean;
};

export const locationContent: Record<string, LocationContent> = {
  "istanbul-dental-tedarik": {
    hasLocalOffice: true,
    intro: [
      "CSR Dental'in merkez ofisi İstanbul, Ataşehir/İçerenköy'de bulunuyor. İstanbul içindeki kliniklere implant sistemi, kemik greft materyali, abutment ve dijital ekipman tedarikinde aynı gün sevkiyat sağlıyoruz; acil cerrahi ihtiyaçlarda WhatsApp üzerinden anlık stok teyidi alabilirsiniz.",
    ],
    sections: [
      {
        h2: "İstanbul'daki kliniklere aynı gün sevkiyat",
        paragraphs: [
          "Merkez ofisimizin İstanbul'da olması, Anadolu ve Avrupa yakasındaki kliniklere kurye ile aynı gün teslimat yapabilmemizi sağlıyor. Özellikle planlı cerrahi günlerinde son dakika ölçü/parça ihtiyaçlarında bu hız fark yaratıyor.",
          "Ataşehir, Kadıköy, Üsküdar ve çevresindeki kliniklerle düzenli çalıştığımız için bu bölgelerde teslimat süresi genellikle 2-4 saat içinde gerçekleşiyor; şehrin diğer bölgelerinde aynı gün teslimat hedefleniyor.",
        ],
      },
      {
        h2: "Klinik ziyareti ve teknik destek",
        paragraphs: [
          "Yeni bir implant sistemine geçiş yapan veya intraoral tarayıcı kullanmaya başlayan İstanbul'daki kliniklere talep üzerine yerinde teknik destek/eğitim sağlıyoruz. Bu hizmeti planlamak için önceden randevu almanızı öneririz.",
        ],
      },
    ],
    faq: [
      {
        question: "İstanbul'da hangi ilçelere aynı gün teslimat yapıyorsunuz?",
        answer:
          "Anadolu yakasının büyük kısmında ve Avrupa yakasında trafik durumuna bağlı olarak aynı gün teslimat sağlıyoruz. Net teslimat süresi için kliniğinizin konumunu WhatsApp'tan paylaşmanız yeterli.",
      },
      {
        question: "Ofise gelip ürün/numune inceleyebilir miyiz?",
        answer:
          "Evet, randevu alarak İçerenköy/Ataşehir'deki ofisimizi ziyaret edebilir, ürün numunelerini inceleyebilirsiniz.",
      },
    ],
  },

  "ankara-dental-tedarik": {
    hasLocalOffice: false,
    intro: [
      "CSR Dental'in merkez ofisi İstanbul'da; Ankara'daki kliniklere kargo ile düzenli sevkiyat yapıyoruz. Fiziksel bir şubemiz olmasa da, telefon ve WhatsApp üzerinden aynı gün sipariş alıp 1-2 iş günü içinde teslimat sağlıyoruz.",
    ],
    sections: [
      {
        h2: "Ankara'ya kargo ile tedarik süreci",
        paragraphs: [
          "Sipariş onayından sonra ürünler aynı gün veya ertesi gün kargoya veriliyor; Ankara'ya standart kargo teslimat süresi genellikle 1-2 iş günü. Soğuk zincir gerektiren ürünlerde uygun paketleme ile sevkiyat yapılıyor.",
          "Düzenli sipariş veren klinikler için aylık/iki haftalık periyodik sevkiyat planlaması yapabiliyoruz; bu, stok takibini kolaylaştırıyor ve acil sipariş ihtiyacını azaltıyor.",
        ],
      },
      {
        h2: "Teknik destek ve eğitim",
        paragraphs: [
          "Yerinde ziyaret gerektirmeyen teknik sorular için telefon/WhatsApp üzerinden destek sağlıyoruz. Kapsamlı uygulama eğitimi ihtiyacı olan klinikler için Dental Akademi kapsamında planlı ziyaret organize edilebilir.",
        ],
      },
    ],
    faq: [
      {
        question: "Ankara'da fiziksel bir ofisiniz/şubeniz var mı?",
        answer:
          "Hayır, merkez ofisimiz İstanbul'da. Ankara'daki kliniklere kargo ile tedarik sağlıyoruz; teknik destek telefon ve WhatsApp üzerinden veriliyor.",
      },
      {
        question: "Ankara'ya teslimat süresi ne kadar?",
        answer:
          "Standart kargo ile genellikle 1-2 iş günü. Acil ihtiyaçlarda alternatif kargo seçenekleri için WhatsApp'tan bilgi alabilirsiniz.",
      },
    ],
  },

  "izmir-dental-tedarik": {
    hasLocalOffice: false,
    intro: [
      "İzmir'deki diş kliniklerine implant sistemi, kemik greft materyali, abutment ve dijital tarayıcı tedarikinde kargo ile düzenli sevkiyat sağlıyoruz. Merkez ofisimiz İstanbul'da; İzmir'de fiziksel bir şubemiz bulunmuyor.",
    ],
    sections: [
      {
        h2: "İzmir'e kargo ile tedarik süreci",
        paragraphs: [
          "Sipariş onayı sonrası ürünler İstanbul'dan kargoya veriliyor; İzmir'e standart teslimat süresi genellikle 1-2 iş günü. Sık sipariş veren kliniklerle periyodik sevkiyat planı yapılabiliyor.",
        ],
      },
      {
        h2: "Stok ve sipariş takibi",
        paragraphs: [
          "WhatsApp üzerinden anlık stok teyidi ve kargo takip numarası paylaşımı yapıyoruz; böylece kliniğiniz teslimat sürecini önceden planlayabiliyor.",
        ],
      },
    ],
    faq: [
      {
        question: "İzmir'de yerinde teknik destek alabilir miyiz?",
        answer:
          "İzmir'de sabit bir ofisimiz olmadığı için günlük teknik destek telefon/WhatsApp üzerinden sağlanıyor. Kapsamlı eğitim ihtiyacı olan klinikler için planlı ziyaret organize edilebilir, bu durumda tarih önceden belirlenir.",
      },
      {
        question: "Minimum sipariş tutarı var mı?",
        answer:
          "Genel olarak minimum sipariş tutarı uygulamıyoruz; ancak küçük tutarlı siparişlerde kargo maliyeti oranı yükselebileceğinden, sık sipariş veren klinikler için periyodik toplu sevkiyatı öneriyoruz.",
      },
    ],
  },
};
