import { ShieldCheck, Truck, GraduationCap, BadgeCheck } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Orijinal ürün garantisi", detail: "Sahte/paralel ürün riski yok" },
  { icon: Truck, label: "Hızlı sevkiyat", detail: "İstanbul'da aynı gün, Türkiye'de 1-2 gün" },
  { icon: GraduationCap, label: "Dental Akademi desteği", detail: "Cerrahi eğitim ve klinik destek" },
  { icon: BadgeCheck, label: "2005'ten beri sektörde", detail: "Yetkili distribütörlük" },
];

export default function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {badges.map((b) => (
        <div key={b.label} className="glass-panel flex flex-col gap-2 p-4">
          <b.icon size={20} className="text-titanium" />
          <p className="text-sm font-medium text-fg">{b.label}</p>
          <p className="text-xs leading-relaxed text-fg-muted">{b.detail}</p>
        </div>
      ))}
    </div>
  );
}
