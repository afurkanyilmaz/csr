/**
 * SITE CONFIG — gerçek işletme bilgileri
 * --------------------------------------
 * Buradaki bilgiler csrdental.com üzerinden doğrulanabilen verilerdir.
 * TODO işaretli alanlar tahmini/placeholder'dır — yayına almadan önce
 * CSR Dental'dan teyit alınmalı.
 */

export const siteConfig = {
  name: "CSR Dental",
  legalName: "CSR Dental İmplant ve Dental Ürünler",
  foundedYear: 2005,
  tagline: "Türkiye'nin Premium Dental Ürün Tedarik Partneri",
  description:
    "Diş hekimleri ve klinikler için implant sistemleri, kemik greft materyalleri, abutment ve dijital intraoral tarayıcı tedariki. 2005'ten beri orijinal ürün ve hızlı klinik desteği.",
  url: "https://www.csrdental.com",

  contact: {
    phoneDisplay: "0216 519 03 16",
    phoneE164: "+902165190316",
    whatsappDisplay: "0530 420 08 39",
    // WhatsApp deep link numarası ülke kodu + alan kodu, boşluksuz, başında + olmadan
    whatsappE164: "905304200839",
    email: "bilgi@csrdental.com",
  },

  address: {
    // TODO: Tam açık adres (cadde/sokak/no) CSR Dental'dan teyit edilmeli.
    neighborhood: "İçerenköy Mahallesi",
    district: "Ataşehir",
    city: "İstanbul",
    country: "TR",
    full: "İçerenköy Mahallesi, Ataşehir / İstanbul",
  },

  brandsDistributed: ["OMNItech", "Medigma", "Inclusive", "Direct Implant"],

  // Distribütörün fiziksel olarak ürün/destek sağladığı şehirler (şube DEĞİL, hizmet alanı)
  serviceAreas: ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Kocaeli"],

  social: {
    instagram: "https://instagram.com/csrdental", // TODO: teyit
  },
} as const;

export function buildWhatsAppLink(prefilledMessage: string) {
  const encoded = encodeURIComponent(prefilledMessage);
  return `https://wa.me/${siteConfig.contact.whatsappE164}?text=${encoded}`;
}

export function buildTelLink() {
  return `tel:${siteConfig.contact.phoneE164}`;
}
