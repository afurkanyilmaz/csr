export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
  readingMinutes: number;
  sections: { h2: string; paragraphs: string[] }[];
  faq: { question: string; answer: string }[];
  relatedCategorySlug?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "implant-fiyatlari-2026-nelere-bagli",
    title: "İmplant Fiyatları 2026: Fiyatı Belirleyen Faktörler",
    excerpt:
      "İmplant tedavisinin maliyetini belirleyen başlıca faktörler: sistem markası, malzeme, vaka karmaşıklığı ve ek prosedürler.",
    metaTitle: "İmplant Fiyatları 2026: Fiyatı Belirleyen Faktörler",
    metaDescription:
      "2026 itibarıyla dental implant fiyatlarını etkileyen faktörler: implant sistemi, materyal kalitesi, ek cerrahi prosedürler ve klinik deneyimi.",
    publishedAt: "2026-01-15",
    readingMinutes: 6,
    relatedCategorySlug: "implant-sistemleri",
    sections: [
      {
        h2: "Bu rehber kimin için?",
        paragraphs: [
          "Bu yazı, implant tedavisi maliyetini oluşturan değişkenleri genel hatlarıyla anlamak isteyen okuyucular için hazırlanmıştır. CSR Dental bir diş kliniği değil, kliniklere implant sistemi ve dental ürün tedarik eden bir B2B distribütördür; bu nedenle burada belirli bir tedavi için fiyat teklifi vermiyoruz. Tedavi fiyatı için diş hekiminizle görüşmeniz gerekir.",
        ],
      },
      {
        h2: "İmplant fiyatını etkileyen başlıca faktörler",
        paragraphs: [
          "İmplant sistemi markası ve menşei: Farklı üreticilerin Ar-Ge, klinik araştırma geçmişi ve üretim standartları fiyat farkına yol açar. Bu, kliniğin implant başına ödediği tedarik maliyetini doğrudan etkiler.",
          "Vaka karmaşıklığı: Tek diş eksikliği ile çoklu diş eksikliği, ya da kemik greftleme gerektiren vakalar arasında işlem süresi ve kullanılan materyal miktarı farklılaşır; bu da toplam maliyeti değiştirir.",
          "Ek prosedürler: Sinüs lifting, kemik greftleme, yumuşak doku ogmentasyonu gibi ek işlemler, ana implant ücretine eklenen ayrı kalemlerdir.",
          "Üst yapı (kuron/protez) materyali: Zirkonyum, metal-seramik veya hibrit üst yapı seçimi de toplam tedavi maliyetinin önemli bir parçasıdır.",
        ],
      },
      {
        h2: "Kliniğinizden ne sormalısınız?",
        paragraphs: [
          "Fiyat tekliflerini karşılaştırırken sadece toplam tutara değil, neyin dahil olduğuna bakmak önemlidir: implant sistemi markası, üst yapı materyali, kontrol seansları ve garanti koşulları gibi detaylar tedaviler arası kıyaslamayı daha anlamlı kılar.",
        ],
      },
    ],
    faq: [
      {
        question: "CSR Dental implant tedavisi fiyatı veriyor mu?",
        answer:
          "Hayır, biz kliniklere implant sistemi tedarik eden bir B2B distribütörüz, hastalara doğrudan tedavi sunmuyoruz. Tedavi fiyatı için diş hekiminizle görüşmeniz gerekir.",
      },
      {
        question: "En ucuz implant en iyi seçim midir?",
        answer:
          "Mutlaka değil. Fiyat karşılaştırması yaparken implant sisteminin klinik geçmişi, materyal kalitesi ve diş hekiminin deneyimi gibi faktörler de değerlendirilmelidir.",
      },
    ],
  },

  {
    slug: "zirkonyum-kaplama-nedir",
    title: "Zirkonyum Kaplama Nedir? Materyal ve Kullanım Alanları",
    excerpt:
      "Zirkonyum dioksit (ZrO₂) bazlı diş kaplamalarının materyal özellikleri, avantajları ve hangi vakalarda tercih edildiği.",
    metaTitle: "Zirkonyum Kaplama Nedir? Materyal Özellikleri",
    metaDescription:
      "Zirkonyum dioksit bazlı diş kaplama/kuron materyalinin özellikleri, dayanıklılığı ve hangi klinik vakalarda tercih edildiğine dair bilgilendirme.",
    publishedAt: "2026-02-03",
    readingMinutes: 5,
    relatedCategorySlug: "abutment-cozumleri",
    sections: [
      {
        h2: "Zirkonyum dioksit nedir?",
        paragraphs: [
          "Zirkonyum dioksit (ZrO₂), yüksek mekanik dayanım ve ışık geçirgenliği nedeniyle diş hekimliğinde kuron, köprü ve implant üst yapılarında yaygın kullanılan bir seramik materyaldir. Metal alt yapı içermediği için diş eti kenarında gri/koyu görünüm oluşturmaz.",
        ],
      },
      {
        h2: "Avantajları ve sınırlamaları",
        paragraphs: [
          "Yüksek kırılma dayanımı sayesinde posterior bölgede (azı dişleri) güvenle kullanılabilir. Işık geçirgenliği, özellikle yeni nesil multi-katmanlı zirkonyum bloklarda doğal diş görünümüne yakın estetik sonuç sağlar.",
          "Buna karşın, çok ince kesitlerde (örneğin lamine veneer gibi minimal kalınlıkta) bazı zirkonyum tipleri istenen ışık geçirgenliğini tam sağlayamayabilir; bu durumlarda lityum disilikat gibi alternatif materyaller değerlendirilebilir.",
        ],
      },
      {
        h2: "Hangi vakalarda tercih edilir?",
        paragraphs: [
          "Yüksek oklüzal yük taşıyan posterior kuronlarda, implant üstü sabit protezlerde ve bruksizm (diş gıcırdatma) öyküsü olan hastalarda dayanıklılığı nedeniyle sık tercih edilir. Materyal seçimi nihai olarak diş hekiminin klinik değerlendirmesine bağlıdır.",
        ],
      },
    ],
    faq: [
      {
        question: "Zirkonyum kaplama ile metal-seramik kaplama arasındaki fark nedir?",
        answer:
          "Zirkonyum kaplamalar metal alt yapı içermez, bu nedenle diş eti kenarında gri görünüm oluşmaz ve genellikle daha yüksek mekanik dayanım sunar. Hangi materyalin sizin vakanız için uygun olduğuna diş hekiminiz karar verir.",
      },
      {
        question: "Zirkonyum kaplama ne kadar dayanır?",
        answer:
          "Doğru bakım ve klinik takip ile zirkonyum kaplamalar uzun yıllar sorunsuz kullanılabilir; tam ömür, ağız hijyeni, oklüzal kuvvetler ve düzenli kontrol gibi faktörlere bağlıdır.",
      },
    ],
  },

  {
    slug: "turkiyede-dis-klinigi-nasil-secilir",
    title: "Türkiye'de Diş Kliniği Seçerken Dikkat Edilmesi Gerekenler",
    excerpt:
      "Diş kliniği seçerken sorgulanması gereken kriterler: hekim deneyimi, kullanılan materyal şeffaflığı, hijyen standartları ve referans kontrolü.",
    metaTitle: "Diş Kliniği Seçerken Dikkat Edilmesi Gerekenler",
    metaDescription:
      "Diş kliniği seçimi yaparken sorgulanması gereken kriterler: hekim deneyimi, materyal şeffaflığı, hijyen ve garanti koşulları.",
    publishedAt: "2026-03-10",
    readingMinutes: 6,
    sections: [
      {
        h2: "Bu yazı neden bir tedarik şirketinden geliyor?",
        paragraphs: [
          "CSR Dental, kliniklere implant sistemi ve dental ürün tedarik eden bir distribütör olarak sektördeki birçok klinikle çalışıyor. Bu deneyimden yola çıkarak, hastaların klinik seçerken sorabileceği pratik soruları derledik. Bu yazı belirli bir kliniği önermemekte, genel değerlendirme kriterleri sunmaktadır.",
        ],
      },
      {
        h2: "Sorulması gereken sorular",
        paragraphs: [
          "Kullanılan implant/materyal markası nedir, orijinal ürün garantisi var mı? Hekim bu vaka tipinde ne kadar deneyimli, benzer vaka örnekleri paylaşabiliyor mu? Tedavi sonrası garanti ve kontrol süreci nasıl işliyor? Komplikasyon durumunda klinik nasıl bir destek sunuyor?",
        ],
      },
      {
        h2: "Materyal şeffaflığı neden önemli?",
        paragraphs: [
          "Hangi implant sistemi veya kaplama materyalinin kullanıldığını bilmek, ileride başka bir hekime danışmanız gerektiğinde tedavi geçmişinizin doğru değerlendirilmesini sağlar. Şeffaf kliniklar bu bilgiyi genellikle tedavi öncesi paylaşır.",
        ],
      },
    ],
    faq: [
      {
        question: "Fiyatı en düşük klinik en iyi seçim midir?",
        answer:
          "Tek başına fiyat, klinik kalitesi hakkında yeterli bilgi vermez. Kullanılan materyal, hekim deneyimi ve garanti koşulları birlikte değerlendirilmelidir.",
      },
      {
        question: "CSR Dental belirli bir kliniği önerebilir mi?",
        answer:
          "Hayır, biz bir B2B tedarik şirketiyiz ve belirli bir klinik önerisinde bulunmuyoruz. Bu yazı sadece genel değerlendirme kriterleri sunar.",
      },
    ],
  },

  {
    slug: "dis-estetigi-rehberi-temel-kavramlar",
    title: "Diş Estetiği Rehberi: Temel Kavramlar",
    excerpt:
      "Diş estetiğinde sık karşılaşılan kavramlar: gülüş tasarımı, laminate veneer, zirkonyum kuron ve diş beyazlatma arasındaki farklar.",
    metaTitle: "Diş Estetiği Rehberi: Temel Kavramlar",
    metaDescription:
      "Diş estetiğinde sık kullanılan kavramların (gülüş tasarımı, veneer, zirkonyum kuron, beyazlatma) genel bir karşılaştırması.",
    publishedAt: "2026-04-02",
    readingMinutes: 5,
    relatedCategorySlug: "abutment-cozumleri",
    sections: [
      {
        h2: "Gülüş tasarımı nedir?",
        paragraphs: [
          "Gülüş tasarımı (smile design), yüz hatları, diş eti çizgisi ve diş oranlarının birlikte değerlendirildiği bir planlama sürecidir; tek bir tedavi yöntemi değil, çoğu zaman birden fazla yöntemin (veneer, kuron, beyazlatma) bir araya getirildiği bir yaklaşımdır.",
        ],
      },
      {
        h2: "Laminate veneer ve zirkonyum kuron farkı",
        paragraphs: [
          "Laminate veneerlar, diş yüzeyinin az miktarda kesilerek ince bir seramik tabaka ile kaplanmasıdır; genellikle diş yapısının büyük kısmı korunur. Zirkonyum kuronlar ise dişin daha fazla kısmını kapsayan, daha yüksek dayanıma sahip bir restorasyon türüdür ve genellikle daha fazla diş kesimi gerektirir.",
        ],
      },
      {
        h2: "Diş beyazlatma nereye oturuyor?",
        paragraphs: [
          "Diş beyazlatma, mevcut diş minesinin rengini açan, yapısal bir değişiklik yapmayan bir prosedürdür. Veneer/kuron öncesinde renk referansı belirlemek için bazı vakalarda tercih edilebilir; hangi sıranın izleneceğine diş hekimi karar verir.",
        ],
      },
    ],
    faq: [
      {
        question: "Hangi yöntem benim için uygun?",
        answer:
          "Bu, diş yapınıza, beklediğiniz sonuca ve diş hekiminizin klinik değerlendirmesine bağlıdır. Bu rehber genel bilgi amaçlıdır, tedavi kararı için diş hekiminize danışmanız gerekir.",
      },
      {
        question: "Veneer ve kuron kalıcı mı?",
        answer:
          "Her ikisi de uzun ömürlü restorasyonlardır ancak diş kesimi gerektirdiği için geri dönüşü sınırlıdır. Karar vermeden önce diş hekiminizle alternatifleri tartışmanız önemlidir.",
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
