import { BRAND } from '@/config/site';

// Form dönüşümlerini Google Tag Manager'a bildirir (`generate_lead`).
// dataLayer'a ham telefon, e-posta, ad veya mesaj ASLA yazılmaz; yalnızca
// SHA-256 özetleri gönderilir.

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

async function sha256(value: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Telefonu ülke kodlu rakamlara indirger: "0532 123 45 67" → "905321234567". */
function phoneDigits(raw: string): string | null {
  const international = raw.trim().startsWith('+');
  let d = raw.replace(/\D/g, '');
  if (!international) {
    if (d.startsWith('00')) d = d.slice(2);
    else if (d.length === 11 && d.startsWith('0')) d = `90${d.slice(1)}`;
    else if (d.length === 10 && !d.startsWith('0')) d = `90${d}`;
  }
  // "+90 0532..." yazımındaki fazladan sıfır
  if (d.startsWith('900')) d = `90${d.slice(3)}`;
  if (d.startsWith('0') || d.length < 11 || d.length > 15) return null;
  return d;
}

/** Google, gmail adreslerinde @ öncesindeki noktaların silinmesini ister. */
function googleEmail(email: string): string {
  const at = email.lastIndexOf('@');
  const domain = email.slice(at + 1);
  if (domain !== 'gmail.com' && domain !== 'googlemail.com') return email;
  return `${email.slice(0, at).replace(/\./g, '')}@${domain}`;
}

/**
 * Yalnızca form BAŞARIYLA gönderildikten sonra, varsa yönlendirmeden önce
 * çağrılmalı. Hata fırlatmaz: ölçüm sorunu başarılı bir başvuruyu kullanıcıya
 * hata olarak göstermemeli. Boş veya geçersiz alanlar hiç gönderilmez.
 */
export async function trackLead(lead: { phone?: string; email?: string }): Promise<void> {
  try {
    const userData: Record<string, string> = {};

    // crypto.subtle yalnızca güvenli bağlamda (https / localhost) bulunur.
    if (globalThis.crypto?.subtle) {
      const digits = phoneDigits(lead.phone ?? '');
      if (digits) {
        userData.phone_sha256_e164 = await sha256(`+${digits}`);
        userData.phone_sha256_digits = await sha256(digits);
      }
      const email = (lead.email ?? '').replace(/\s/g, '').toLowerCase();
      if (email) {
        userData.email_sha256 = await sha256(email);
        userData.email_sha256_google = await sha256(googleEmail(email));
      }
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ lead_user_data: null }); // önceki kullanıcı verisini temizler
    window.dataLayer.push({ event: 'generate_lead', kurum: BRAND, lead_user_data: userData });
  } catch (err) {
    console.warn('[lead-tracking] generate_lead gönderilemedi', err);
  }
}
