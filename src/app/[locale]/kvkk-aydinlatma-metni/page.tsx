import type { Metadata } from 'next';
import LegalPage from '@/components/content/LegalPage';
import { ADDRESS, BRAND, EMAIL, LEGAL_NAME, PARENT_ORG, PHONE_DISPLAY, pageMetadata } from '@/config/site';

const PATH = '/tr/kvkk-aydinlatma-metni';

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: 'KVKK Aydınlatma Metni | Zekeriyaköy Fen Bilimleri',
  description: `${LEGAL_NAME} tarafından 6698 sayılı KVKK kapsamında öğrenci ve veli kişisel verilerinin işlenmesine ilişkin aydınlatma metni.`,
});

// HUKUKÇUYA OKUTULMALIDIR: Bu metin genel bir çerçevedir; kurumun gerçek veri
// işleme envanteri (VERBİS kaydı, saklama-imha politikası) ile karşılaştırılmalıdır.
export default function KvkkPage() {
  return (
    <LegalPage title="KVKK Aydınlatma Metni" path={PATH} updated="3 Aralık 2026">
      <p>
        Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) ve Aydınlatma
        Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu
        sıfatıyla {LEGAL_NAME} (&quot;Kurum&quot;) tarafından hazırlanmıştır. Kurum, internet sitesinde ve
        tanıtımlarında &quot;{BRAND}&quot; markasını kullanmakta olup {PARENT_ORG.name} bünyesinde faaliyet
        göstermektedir.
      </p>

      <h2>1. Veri Sorumlusu</h2>
      <ul>
        <li><strong>Unvan:</strong> {LEGAL_NAME}</li>
        <li><strong>Adres:</strong> {ADDRESS.full}</li>
        <li><strong>Telefon:</strong> {PHONE_DISPLAY}</li>
        <li><strong>E-posta:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
      </ul>

      <h2>2. İşlenen Kişisel Veri Kategorileri</h2>
      <table>
        <thead>
          <tr><th>Kategori</th><th>Örnek veriler</th></tr>
        </thead>
        <tbody>
          <tr><td>Kimlik (öğrenci ve veli)</td><td>Ad, soyad, T.C. kimlik numarası, doğum tarihi</td></tr>
          <tr><td>İletişim</td><td>Telefon numarası, e-posta adresi, ev adresi</td></tr>
          <tr><td>Eğitim</td><td>Okul, sınıf, deneme sınavı sonuçları, devam durumu, rehberlik görüşme notları, hedef ve tercih bilgileri</td></tr>
          <tr><td>Finans</td><td>Ödeme planı, fatura bilgileri, banka/ödeme işlem kayıtları</td></tr>
          <tr><td>Görsel ve işitsel kayıt</td><td>Kurum etkinliklerinde çekilen fotoğraf ve videolar (yalnızca açık rıza ile), kurum içi güvenlik kamerası kayıtları (varsa)</td></tr>
          <tr><td>İşlem güvenliği</td><td>İnternet sitesi formlarını kullanırken oluşan IP adresi, tarih-saat ve teknik log kayıtları</td></tr>
        </tbody>
      </table>
      <p>
        Rehberlik sürecinde öğrencinin paylaştığı ve sağlık veya psikolojik durumla ilgili olabilecek bilgiler
        KVKK md. 6 kapsamında özel nitelikli kişisel veridir; bu veriler yalnızca gerekli olduğu ölçüde ve
        Kanun&apos;un öngördüğü şartlar çerçevesinde işlenir.
      </p>

      <h2>3. Kişisel Verilerin İşlenme Amaçları</h2>
      <ul>
        <li>Ön kayıt, bilgi ve görüşme taleplerinin alınması ve size dönüş yapılması</li>
        <li>Kayıt, sözleşme ve ödeme süreçlerinin yürütülmesi</li>
        <li>Eğitim-öğretim faaliyetlerinin planlanması; ders, etüt ve deneme sınavlarının düzenlenmesi</li>
        <li>Öğrenci başarısının ölçülmesi, raporlanması ve veliye bilgi verilmesi</li>
        <li>Rehberlik ve psikolojik danışmanlık hizmetlerinin sunulması</li>
        <li>Millî Eğitim Bakanlığı mevzuatından ve diğer mevzuattan doğan yükümlülüklerin yerine getirilmesi</li>
        <li>Muhasebe, faturalama ve vergi yükümlülüklerinin yerine getirilmesi</li>
        <li>Bilgi güvenliğinin ve internet sitesinin güvenli çalışmasının sağlanması</li>
        <li>Açık rızanız olması hâlinde, kurum tanıtım ve duyurularının iletilmesi</li>
      </ul>

      <h2>4. Hukuki Sebepler (KVKK md. 5 ve md. 6)</h2>
      <ul>
        <li><strong>Sözleşmenin kurulması veya ifası (md. 5/2-c):</strong> kayıt, eğitim hizmeti ve ödeme süreçleri</li>
        <li><strong>Hukuki yükümlülüğün yerine getirilmesi (md. 5/2-ç):</strong> MEB bildirimleri, vergi ve muhasebe kayıtları</li>
        <li><strong>Kanunlarda açıkça öngörülmesi (md. 5/2-a):</strong> özel öğretim kurumları mevzuatı kapsamındaki kayıtlar</li>
        <li><strong>Bir hakkın tesisi, kullanılması veya korunması (md. 5/2-e):</strong> uyuşmazlık hâlinde delil olarak saklama</li>
        <li><strong>Meşru menfaat (md. 5/2-f):</strong> başarı takibi, hizmet kalitesinin iyileştirilmesi, bilgi güvenliği</li>
        <li><strong>Açık rıza (md. 5/1 ve md. 6):</strong> fotoğraf/video kullanımı, tanıtım iletileri ve diğer hukuki sebeplerin bulunmadığı hâllerde özel nitelikli veriler</li>
      </ul>
      <p>
        İnternet sitesindeki formlar aracılığıyla ilettiğiniz bilgiler, talebiniz üzerine sizinle iletişime
        geçilmesi amacıyla, bir sözleşmenin kurulmasından önceki adımlar (md. 5/2-c) ve meşru menfaat
        (md. 5/2-f) hukuki sebeplerine dayanılarak işlenir.
      </p>

      <h2>5. Kişisel Verilerin Toplanma Yöntemi</h2>
      <p>
        Kişisel veriler; kayıt formları, yüz yüze görüşmeler, telefon, e-posta, internet sitesindeki ön kayıt ve
        iletişim formları, deneme sınavı ve değerlendirme süreçleri aracılığıyla, sözlü, yazılı veya elektronik
        ortamda, kısmen otomatik veya otomatik olmayan yollarla toplanır.
      </p>

      <h2>6. Kişisel Verilerin Aktarılması (KVKK md. 8 ve md. 9)</h2>
      <p>Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak ve gerekli olduğu ölçüde aşağıdaki alıcılara aktarılabilir:</p>
      <ul>
        <li><strong>Millî Eğitim Bakanlığı ve yetkili kamu kurumları:</strong> mevzuattan doğan bildirim ve denetim yükümlülükleri</li>
        <li><strong>Muhasebe ve mali müşavirlik hizmeti sağlayıcıları:</strong> faturalama ve vergi işlemleri</li>
        <li><strong>Bankalar ve ödeme kuruluşları:</strong> ödeme ve tahsilat işlemleri</li>
        <li><strong>Yayınevleri ve deneme sınavı sağlayıcıları:</strong> öğrenci adına deneme sınavı tanımlanması ve sonuçların raporlanması</li>
        <li><strong>{PARENT_ORG.name}:</strong> bağlı olduğumuz kurumlar grubu içinde idari süreçlerin yürütülmesi</li>
        <li><strong>Barındırma, e-posta ve bilişim hizmeti sağlayıcıları:</strong> internet sitesinin barındırılması ve form iletilerinin e-posta ile tarafımıza ulaştırılması</li>
        <li><strong>Hukuk ve danışmanlık hizmeti alınan kişiler:</strong> hukuki uyuşmazlıklar</li>
      </ul>
      <h3>Yurt dışına aktarım</h3>
      <p>
        İnternet sitemiz yurt dışında bulunan sunucularda barındırılan bir bulut altyapısı üzerinde çalışmaktadır
        ve sitedeki formlar aracılığıyla gönderdiğiniz bilgiler, yurt dışında sunucuları bulunan e-posta hizmeti
        sağlayıcıları aracılığıyla tarafımıza iletilmektedir. Bu aktarım, KVKK md. 9&apos;da öngörülen şartlara
        (uygun güvenceler veya açık rızanız) uygun olarak gerçekleştirilir. Formu kullanmak istemiyorsanız
        bizimle {PHONE_DISPLAY} numaralı telefondan veya kurumumuza gelerek iletişime geçebilirsiniz.
      </p>

      <h2>7. Saklama Süresi</h2>
      <p>
        Kişisel veriler, işlenme amaçlarının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı ve saklama
        süreleri boyunca saklanır. Kayıt ve finans verileri, sözleşme ilişkisinin sona ermesinden sonra ilgili
        mevzuatın öngördüğü süre boyunca; kayıtla sonuçlanmayan ön görüşme talepleri ise talebin
        karşılanmasından sonra makul bir süre içinde silinir, yok edilir veya anonim hâle getirilir. Süre sona
        erdiğinde veriler Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında
        Yönetmelik&apos;e uygun şekilde imha edilir.
      </p>

      <h2>8. İlgili Kişinin Hakları (KVKK md. 11)</h2>
      <p>Kurumumuza başvurarak;</p>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK md. 7&apos;de öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme, silme ve yok etme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
      </ul>
      <p>haklarına sahipsiniz. 18 yaşından küçük öğrencilere ilişkin başvurular veli veya yasal temsilci tarafından yapılabilir.</p>

      <h2>9. Başvuru Yöntemi</h2>
      <p>
        Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ&apos;e uygun
        olarak, kimliğinizi tespit edici bilgilerle birlikte aşağıdaki yollardan biriyle iletebilirsiniz:
      </p>
      <ul>
        <li><strong>Yazılı olarak:</strong> {ADDRESS.full} adresine ıslak imzalı dilekçe ile şahsen veya noter aracılığıyla</li>
        <li><strong>Kayıtlı elektronik posta (KEP) ile:</strong> güvenli elektronik imza ile imzalanmış olarak, kurumun KEP adresine</li>
        <li><strong>E-posta ile:</strong> daha önce Kurumumuza bildirdiğiniz ve sistemimizde kayıtlı olan e-posta adresinizden <a href={`mailto:${EMAIL}`}>{EMAIL}</a> adresine</li>
      </ul>
      <p>
        Başvurunuz, talebin niteliğine göre en kısa sürede ve en geç <strong>30 (otuz) gün</strong> içinde
        ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma
        Kurulu tarafından belirlenen tarifedeki ücret alınabilir. Başvurunuzun reddedilmesi, verilen cevabı
        yetersiz bulmanız veya süresinde cevap verilmemesi hâlinde Kişisel Verileri Koruma Kurulu&apos;na şikâyette
        bulunabilirsiniz.
      </p>
    </LegalPage>
  );
}
