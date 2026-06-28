import { NextResponse } from "next/server";

/**
 * TEKLİF FORMU API ROUTE — şu an "stub" durumda.
 * ------------------------------------------------
 * Bu route formdan gelen veriyi alıp şu an sadece sunucu logiana yazıyor
 * ve başarı dönüyor. Production'a çıkmadan önce burada GERÇEK bir
 * entegrasyon yapılmalı, örneğin:
 *   - Resend / SendGrid ile bilgi@csrdental.com'a e-posta gönderimi
 *   - Bir CRM/Google Sheets/Airtable'a lead kaydı
 * Form + WhatsApp deep-link kısmı (kullanıcı tarafı) zaten tam çalışıyor;
 * eksik olan sadece bu route'un arkasındaki gerçek gönderim adımı.
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { clinicName, contactName, phone, email, products, note } = body ?? {};

    if (!contactName || !phone) {
      return NextResponse.json(
        { ok: false, error: "Ad ve telefon alanları zorunludur." },
        { status: 400 }
      );
    }

    // TODO: Gerçek e-posta/CRM entegrasyonu buraya eklenecek.
    console.log("[quote-lead]", {
      clinicName,
      contactName,
      phone,
      email,
      products,
      note,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Form işlenemedi, lütfen tekrar deneyin." },
      { status: 500 }
    );
  }
}
