import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/content/LegalPage';
import { BRAND, EMAIL, LEGAL_NAME, PHONE_DISPLAY, pageMetadata } from '@/config/site';

const PATH = '/tr/gizlilik-politikasi';

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: 'Gizlilik ve Çerez Politikası | Zekeriyaköy Fen Bilimleri',
  description: `${BRAND} sitesinde kullanılan çerezler, üçüncü taraf hizmetler, form verileri, çocukların gizliliği ve veri güvenliği.`,
});

// HUKUKÇUYA OKUTULMALIDIR. Çerez listesi 3 Aralık 2026'da canlı sitede ölçülerek
// yazıldı; 25 Aralık 2026'da Google Tag Manager eklendi. GTM kapsayıcısında yeni
// etiket (Google Ads, Meta, TikTok vb.) yayınlanırsa çerez tablosu güncellenmelidir.
export default function PrivacyPage() {
  return (
    <LegalPage title="Gizlilik ve Çerez Politikası" path={PATH} updated="25 Aralık 2026">
      <p>
        Bu politika, {LEGAL_NAME} (&quot;Kurum&quot;) tarafından işletilen ve &quot;{BRAND}&quot; markasıyla
        yayımlanan internet sitesini ziyaret ettiğinizde hangi bilgilerin toplandığını, çerezlerin nasıl
        kullanıldığını ve gizliliğinizi nasıl koruduğumuzu açıklar. Kişisel verilerinizin işlenmesine ilişkin
        ayrıntılı bilgi için <Link href="/tr/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>&apos;ni
        inceleyebilirsiniz.
      </p>

      <h2>1. Topladığımız Bilgiler</h2>
      <ul>
        <li>
          <strong>Formlar aracılığıyla verdiğiniz bilgiler:</strong> Ön kayıt, iletişim ve görüşme talep
          formlarına yazdığınız ad-soyad, telefon, e-posta, sınıf, okul ve mesaj bilgileri. Bu bilgiler
          size dönüş yapmak amacıyla e-posta ile kurumumuza iletilir; sitede bir veritabanında tutulmaz.
          Telefon ve e-postanın ölçüm amacıyla kullanılan özetleri aşağıda açıklanmıştır.
        </li>
        <li>
          <strong>Teknik kayıtlar:</strong> Siteyi barındıran altyapı, güvenlik ve hata ayıklama amacıyla IP
          adresi, tarayıcı türü ve istek zamanı gibi sunucu kayıtlarını sınırlı süre tutabilir.
        </li>
      </ul>
      <p>
        Sitemizde, reklam ve form başvurularının ölçümü için Google Tag Manager kullanılmaktadır. Bir form
        başarıyla gönderildiğinde, başvurunun yapıldığı kurumun adı ile telefon numaranızın ve e-posta adresinizin
        SHA-256 yöntemiyle oluşturulmuş özetleri bu araca aktarılır. Bu özetler Google, Meta ve TikTok gibi reklam
        platformlarında başvuruların reklamlarla eşleştirilmesi için kullanılabilir. Ad-soyad, mesaj içeriği ile
        telefon ve e-postanın açık hâli bu araca aktarılmaz.
      </p>

      <h2>2. Çerezler</h2>
      <p>
        Çerezler, ziyaret ettiğiniz siteler tarafından tarayıcınıza kaydedilen küçük metin dosyalarıdır. Sitemizin
        kendisi aşağıdaki zorunlu çerezi kullanır:
      </p>
      <table>
        <thead>
          <tr><th>Çerez</th><th>Sağlayıcı</th><th>Amaç</th><th>Süre</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>NEXT_LOCALE</td>
            <td>Bu site (birinci taraf)</td>
            <td>Sitenin dil ayarını (Türkçe) hatırlar; sayfaların doğru dilde açılması için gereklidir.</td>
            <td>1 yıl</td>
          </tr>
        </tbody>
      </table>
      <h3>Tarayıcı depolaması</h3>
      <p>
        Açık/koyu tema seçiminizi hatırlamak için tarayıcınızın yerel depolama alanına (localStorage)
        &quot;theme&quot; adlı bir kayıt yazılır. Bu kayıt sunucumuza gönderilmez ve kişisel veri içermez.
      </p>
      <h3>Üçüncü taraf içerikler</h3>
      <ul>
        <li>
          <strong>Google Tag Manager:</strong> Her sayfada Google sunucularından yüklenir; bu sırada IP adresiniz
          Google&apos;a iletilir. Bu araç üzerinden çalıştırılan ölçüm ve reklam etiketleri, ilgili sağlayıcıların
          politikaları çerçevesinde çerez kullanabilir.
        </li>
        <li>
          <strong>Google Haritalar:</strong> Hakkımızda ve İletişim sayfalarında kurumumuzun konumunu gösteren
          gömülü harita bulunur. Harita yüklendiğinde Google, kendi politikaları çerçevesinde çerez kullanabilir
          ve IP adresiniz gibi bilgileri işleyebilir. Ayrıntılar için Google Gizlilik Politikası&apos;na
          bakabilirsiniz.
        </li>
        <li>
          <strong>Görsel sağlayıcı (Unsplash):</strong> Program sayfalarındaki bazı görseller Unsplash
          sunucularından yüklenir; bu sırada IP adresiniz ilgili sağlayıcıya iletilir. Bu sağlayıcı sitemiz
          üzerinden çerez yerleştirmez.
        </li>
        <li>
          <strong>Dış bağlantılar:</strong> Instagram, Google Haritalar yol tarifi ve ABD Eğitim Kurumları
          bağlantılarına tıkladığınızda ilgili sitenin kendi gizlilik politikası geçerli olur.
        </li>
      </ul>
      <h3>Çerezleri yönetme</h3>
      <p>
        Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz. Zorunlu çerezin engellenmesi
        hâlinde site çalışmaya devam eder, ancak dil yönlendirmesi her ziyarette yeniden yapılır.
      </p>

      <h2>3. Çocukların Gizliliği</h2>
      <p>
        Hizmetlerimiz ortaokul ve lise öğrencilerine yöneliktir. Sitedeki formların 18 yaşından küçük öğrenciler
        adına veli veya yasal temsilci tarafından doldurulmasını rica ederiz. Bir çocuğun bilgilerinin veli
        onayı olmadan iletildiğini düşünüyorsanız <a href={`mailto:${EMAIL}`}>{EMAIL}</a> adresinden bize
        ulaşın; ilgili bilgileri gecikmeksizin sileriz. Öğrencilere ait fotoğraf veya videolar, veli açık rızası
        alınmadan sitede ya da sosyal medyada yayımlanmaz.
      </p>

      <h2>4. Veri Güvenliği</h2>
      <ul>
        <li>Sitemiz yalnızca HTTPS (şifreli bağlantı) üzerinden yayın yapar.</li>
        <li>Form verileri şifreli bağlantıyla iletilir ve yalnızca yetkili kurum personelinin erişebildiği e-posta kutusuna ulaşır.</li>
        <li>Basılı ve dijital öğrenci kayıtlarına erişim, görevi gereği ihtiyaç duyan personelle sınırlandırılır.</li>
        <li>Hizmet sağlayıcılarımızla yaptığımız çalışmalarda gizlilik ve güvenlik yükümlülüklerine uyulmasını gözetiriz.</li>
      </ul>
      <p>İnternet üzerinden yapılan hiçbir iletimin tamamen güvenli olduğu garanti edilemez; hassas bilgileri formlar yerine yüz yüze paylaşmanızı öneririz.</p>

      <h2>5. Haklarınız</h2>
      <p>
        6698 sayılı KVKK&apos;nın 11. maddesinde sayılan haklarınızı ve başvuru yöntemlerini{' '}
        <Link href="/tr/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>&apos;nde bulabilirsiniz. Sorularınız
        için {PHONE_DISPLAY} numaralı telefondan bize ulaşabilirsiniz.
      </p>

      <h2>6. Değişiklikler</h2>
      <p>
        Bu politikayı; sitemize yeni bir hizmet eklendiğinde veya mevzuat değiştiğinde güncelleyebiliriz.
        Güncel sürüm her zaman bu sayfada, sayfanın başındaki &quot;Son güncelleme&quot; tarihiyle birlikte
        yayımlanır. Önemli değişikliklerde sitede ayrıca duyuru yapılır.
      </p>
    </LegalPage>
  );
}
