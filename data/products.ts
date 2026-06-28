export type ProductCategory = {
  slug: string;
  name: string;
  shortName: string;
  oneLiner: string;
  metaTitle: string;
  metaDescription: string;
  heroSpecs: { label: string; value: string }[];
  keywords: string[];
};

export const productCategories: ProductCategory[] = [
  {
    slug: "implant-sistemleri",
    name: "İmplant Sistemleri",
    shortName: "İmplant Sistemleri",
    oneLiner: "OMNItech, Medigma, Inclusive ve Direct Implant orijinal implant hatları",
    metaTitle: "Dental İmplant Sistemleri Tedariki | CSR Dental",
    metaDescription:
      "Klinikler için orijinal dental implant sistemleri: OMNItech, Medigma, Inclusive, Direct Implant. Hızlı tedarik, teknik destek, eğitim. Teklif alın.",
    heroSpecs: [
      { label: "Yüzey işlemi", value: "SLA / RBM" },
      { label: "Çap aralığı", value: "3.3–6.0 mm" },
      { label: "Bağlantı tipi", value: "İç hex / konik" },
    ],
    keywords: [
      "dental implant sistemi",
      "implant distribütör",
      "implant tedarik",
      "diş hekimleri için implant",
      "dental implant supplier turkey",
    ],
  },
  {
    slug: "kemik-greft-materyalleri",
    name: "Kemik Greft Materyalleri",
    shortName: "Greft Materyalleri",
    oneLiner: "Ksenogreft, alogreft ve sentetik kemik greft & membran çözümleri",
    metaTitle: "Kemik Greft Materyalleri (Greft) Tedariki | CSR Dental",
    metaDescription:
      "Kliniklere kemik greft materyali ve kolajen membran tedariki: ksenogreft, alogreft, sentetik greft. Sertifikalı ürünler, hızlı sevkiyat.",
    heroSpecs: [
      { label: "Tip", value: "Ksenogreft / Sentetik" },
      { label: "Partikül boyutu", value: "0.25–1.0 mm" },
      { label: "Rezorpsiyon", value: "6–9 ay" },
    ],
    keywords: [
      "kemik greft materyali",
      "dental greft",
      "kolajen membran diş",
      "bone graft materials turkey",
      "ksenogreft fiyat",
    ],
  },
  {
    slug: "abutment-cozumleri",
    name: "Abutment Çözümleri",
    shortName: "Abutmentlar",
    oneLiner: "Stok, özel ve multi-unit abutmentlar — tüm büyük implant sistemlerine uyumlu",
    metaTitle: "Dental Abutment Çözümleri Tedariki | CSR Dental",
    metaDescription:
      "Klinikler için stok ve özel üretim abutment tedariki: titanyum, zirkonyum, multi-unit. Tüm büyük implant sistemlerine uyumlu parçalar.",
    heroSpecs: [
      { label: "Materyal", value: "Ti-6Al-4V / ZrO₂" },
      { label: "Sıkma torku", value: "20–35 Ncm" },
      { label: "Açı opsiyonu", value: "0° / 15° / 25°" },
    ],
    keywords: [
      "dental abutment",
      "implant abutment çözümleri",
      "multi-unit abutment",
      "abutment distribütör",
      "abutments turkey dental",
    ],
  },
  {
    slug: "dijital-intraoral-tarayicilar",
    name: "Dijital İntraoral Tarayıcılar",
    shortName: "İntraoral Tarayıcılar",
    oneLiner: "Klinik dijital iş akışı için yüksek hassasiyetli intraoral tarama cihazları",
    metaTitle: "İntraoral Tarayıcı (Dijital Ölçü Cihazı) Tedariki | CSR Dental",
    metaDescription:
      "Klinikler için dijital intraoral tarayıcı tedariki, kurulum ve eğitim. Yüksek hassasiyetli dijital ölçü ile dijital iş akışına geçiş.",
    heroSpecs: [
      { label: "Hassasiyet", value: "< 50 µm" },
      { label: "Tarama hızı", value: "Tam ark ~60 sn" },
      { label: "Çıkış formatı", value: "STL / PLY" },
    ],
    keywords: [
      "intraoral tarayıcı",
      "dijital ölçü cihazı diş",
      "intraoral scanner turkey",
      "dental scanner distribütör",
      "ağız içi tarayıcı klinik",
    ],
  },
  {
    slug: "dental-ekipman-ve-cihazlar",
    name: "Dental Ekipman ve Cihazlar",
    shortName: "Ekipman & Cihazlar",
    oneLiner: "Cerrahi motor, piezo cihaz ve klinik ekipmanlarında tedarik ve teknik servis",
    metaTitle: "Dental Ekipman ve Cihaz Tedariki | CSR Dental",
    metaDescription:
      "Klinikler için cerrahi motor, piezosurgery cihazı ve dental ekipman tedariki, kurulum ve teknik servis. Orijinal ürün garantisi.",
    heroSpecs: [
      { label: "Motor hızı", value: "0–40.000 rpm" },
      { label: "Tork kontrolü", value: "5–80 Ncm" },
      { label: "Garanti", value: "2 yıl" },
    ],
    keywords: [
      "dental ekipman tedarik",
      "cerrahi implant motoru",
      "piezosurgery cihazı",
      "dental equipment turkey",
      "klinik cihaz distribütörü",
    ],
  },
];

export function getCategoryBySlug(slug: string) {
  return productCategories.find((c) => c.slug === slug);
}

export type LocationPage = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
};

export const locationPages: LocationPage[] = [
  {
    slug: "istanbul-dental-tedarik",
    city: "İstanbul",
    metaTitle: "İstanbul Dental İmplant ve Malzeme Tedariki | CSR Dental",
    metaDescription:
      "İstanbul'daki diş kliniklerine implant, greft, abutment ve dijital ekipman tedariki. Aynı gün/ertesi gün teslimat, merkez ofis İçerenköy/Ataşehir.",
  },
  {
    slug: "ankara-dental-tedarik",
    city: "Ankara",
    metaTitle: "Ankara Dental İmplant ve Malzeme Tedariki | CSR Dental",
    metaDescription:
      "Ankara'daki diş kliniklerine kargo ile implant sistemi, greft materyali ve abutment tedariki. Telefon ve WhatsApp üzerinden teknik destek.",
  },
  {
    slug: "izmir-dental-tedarik",
    city: "İzmir",
    metaTitle: "İzmir Dental İmplant ve Malzeme Tedariki | CSR Dental",
    metaDescription:
      "İzmir'deki diş kliniklerine implant sistemi, kemik greft materyali ve dijital tarayıcı tedariki. Hızlı kargo, klinik destek hattı.",
  },
];
