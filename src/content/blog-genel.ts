import type { BlogPost } from './types';

export const genelPosts: BlogPost[] = [
  // ---------------------------------------------------------------------------
  // 1. Sarıyer dershane seçimi
  // ---------------------------------------------------------------------------
  {
    slug: "sariyer-dershane-secimi",
    title: "Sarıyer Dershane Seçimi: Karar Vermeden Önce Kontrol Edilecek 8 Madde",
    metaTitle: "Sarıyer Dershane Seçimi: 8 Maddelik Veli Kontrol Listesi",
    description: "Sarıyer dershane seçerken program uyumu, sınıf mevcudu, deneme analizi, rehberlik, ulaşım ve MEB iznini nasıl değerlendirmelisiniz? Pratik kontrol listesi.",
    keyword: "Sarıyer dershane",
    category: "Veli Rehberi",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt: "Sarıyer ve Zekeriyaköy'de dershane ararken hangi sorulara cevap aramalısınız? Program uyumundan deneme dersine kadar sekiz maddelik tarafsız bir kontrol listesi hazırladık.",
    blocks: [
      { type: "p", text: "Sarıyer dershane arayışına giren pek çok veli, ilk olarak eve en yakın kurumu ya da çevresinden en sık duyduğu ismi listeye alır. Bu doğal bir başlangıç, ancak çocuğunuzun bir ya da iki yılını geçireceği kurumu seçerken daha sistemli bir yaklaşım işinizi kolaylaştırır. Bu yazıda Sarıyer, Zekeriyaköy ve çevresinde kurum karşılaştırırken kullanabileceğiniz tarafsız bir kontrol listesi bulacaksınız. Amaç tek bir kurumu öne çıkarmak değil; hangi kurumu ziyaret ederseniz edin doğru soruları sormanızı sağlamak." },

      { type: "h2", text: "Sarıyer'de dershane seçerken neden bir kontrol listesi gerekir?" },
      { type: "p", text: "Kurum tanıtımları çoğu zaman birbirine benzer: deneyimli kadro, düzenli deneme, birebir ilgi. Bu ifadelerin içinin nasıl doldurulduğunu anlamanın en iyi yolu, her kurumda aynı soruları sorup cevapları yan yana koymaktır. Aşağıdaki sekiz madde, ziyaret ve görüşmelerde not almanız için düzenlendi. Görüşme sonunda tablodaki boşlukları doldurursanız karar çok daha net hâle gelir." },

      { type: "h3", text: "1. Program uyumu" },
      { type: "p", text: "İlk soru, kurumun çocuğunuzun sınıf düzeyine ve hedef sınavına özel bir programı olup olmadığıdır. LGS'ye hazırlanan bir 8. sınıf öğrencisiyle YKS'ye hazırlanan bir 12. sınıf öğrencisinin ihtiyaçları çok farklıdır. Haftalık ders saati, kullanılan yayınlar ve konu takvimi açıkça paylaşılmalıdır. Örneğin kurumumuzda [8. sınıf LGS programı](/tr/services/8-sinif) haftada 14 ders saati, [12. sınıf YKS programı](/tr/services/12-sinif) ise haftada 18 ders saati olarak planlanır; ziyaret ettiğiniz her kurumdan benzer somut bilgiler isteyin." },

      { type: "h3", text: "2. Sınıf mevcudu ve gruplama" },
      { type: "p", text: "Bir sınıfta kaç öğrenci olduğu, öğretmenin soru çözümüne ve bireysel takibe ayırabileceği zamanı doğrudan etkiler. Mevcudun yanında gruplamanın neye göre yapıldığını da sorun: seviye mi, okul mu, kayıt sırası mı? Seviyeye göre gruplama hem hızlı ilerleyen hem de desteğe ihtiyaç duyan öğrenci için daha verimli bir ortam sunar." },

      { type: "h3", text: "3. Deneme sınavları ve analiz" },
      { type: "p", text: "Deneme sayısı tek başına bir kalite göstergesi değildir. Asıl önemli olan, her denemenin ardından ne yapıldığıdır. Konu bazlı net analizi veriliyor mu, yanlışlar sınıfta çözülüyor mu, analiz sonucuna göre çalışma planı güncelleniyor mu? Sadece deneme pratiği arayan öğrenciler için [Deneme Kulübü](/tr/services/deneme-kulubu) gibi ayrı seçenekler de değerlendirilebilir." },

      { type: "h3", text: "4. Rehberlik hizmeti" },
      { type: "p", text: "Rehberlik; hedef belirleme, motivasyon, sınav kaygısı ve tercih dönemini kapsayan bir süreçtir. Rehber öğretmenle ne sıklıkla birebir görüşme yapıldığını ve velinin bu sürece nasıl dahil edildiğini öğrenin. Konuya genel bir bakış için [rehberlik hizmetimizi](/tr/rehberlik) inceleyebilirsiniz." },

      { type: "cta", title: "Sorularınızı yerinde sorun", text: "Kontrol listesini yanınıza alıp kurumumuzu ziyaret edebilir, programları ve sınıf düzenini birebir görüşmede konuşabilirsiniz.", label: "Ücretsiz Ön Görüşme Al" },

      { type: "h3", text: "5. Ulaşım ve güvenlik" },
      { type: "p", text: "Sarıyer'in kuzeyinde mahalleler arası mesafeler ve trafik koşulları değişkendir. Okul çıkışından kuruma, kurumdan eve nasıl gidileceğini önceden planlayın. Servis olup olmadığını, akşam derslerinin bitiş saatini ve öğrencinin bina giriş çıkışının nasıl takip edildiğini sorun. Hizmet verilen mahalleleri görmek için [bölgeler sayfamıza](/tr/bolgeler) göz atabilirsiniz." },

      { type: "h3", text: "6. MEB izni ve yasal statü" },
      { type: "p", text: "Bugün halk arasında dershane denen kurumlar, yasal olarak Millî Eğitim Bakanlığına bağlı özel öğretim kursu gibi statülerde faaliyet gösterir. Kurumun açma izni olup olmadığını sormak velinin en doğal hakkıdır. Bu konunun ayrıntılarını [dershane ile özel öğretim kursu farkı](/tr/blog/dershane-ve-ozel-ogretim-kursu-farki) yazımızda ele aldık." },

      { type: "h3", text: "7. Veli iletişimi" },
      { type: "p", text: "Devamsızlık, deneme sonuçları ve öğretmen gözlemleri size hangi kanaldan ve ne sıklıkla ulaşacak? Düzenli veli raporu, veli toplantısı ve gerektiğinde ulaşılabilecek bir sorumlu kişi, süreci evden takip etmenizi kolaylaştırır." },

      { type: "h3", text: "8. Deneme dersi ve tanışma" },
      { type: "p", text: "Mümkünse kayıttan önce çocuğunuzun bir derse katılmasını ya da öğretmenlerle tanışmasını isteyin. Öğrencinin ortamda kendini nasıl hissettiği, en az program kadar önemlidir." },
      { type: "p", text: "Tanışma görüşmesinde öğrencinin kendi sorularını sormasına fırsat verin. Hangi derste zorlandığını, nasıl çalıştığını anlatması ve öğretmenin buna verdiği cevap, kurumun yaklaşımı hakkında size çok şey söyler." },

      { type: "h2", text: "Sarıyer dershane karşılaştırma tablosu" },
      { type: "p", text: "Görüşmelerde aşağıdaki tabloyu not şablonu olarak kullanabilirsiniz. Her kurum için sütunları doldurmanız, karşılaştırmayı somutlaştırır." },
      {
        type: "table",
        caption: "Kurum ziyaretlerinde sorulacak sorular",
        head: ["Kriter", "Sorulacak soru", "Dikkat edilecek nokta"],
        rows: [
          ["Program", "Sınıf düzeyine özel program var mı?", "Haftalık ders saati ve yayınlar açık mı?"],
          ["Sınıf mevcudu", "Bir sınıfta kaç öğrenci var?", "Gruplama seviyeye göre mi?"],
          ["Deneme", "Deneme sonrası analiz nasıl yapılıyor?", "Konu bazlı geri bildirim veriliyor mu?"],
          ["Rehberlik", "Birebir görüşme ne sıklıkla?", "Veli sürece dahil ediliyor mu?"],
          ["Ulaşım", "Servis ve ders bitiş saatleri nedir?", "Giriş çıkış takibi var mı?"],
          ["MEB izni", "Kurum açma izni var mı?", "Yasal unvan ile tabela adı tutarlı mı?"],
          ["Veli iletişimi", "Raporlar hangi kanalla iletiliyor?", "Ulaşılabilir bir sorumlu var mı?"],
          ["Deneme dersi", "Kayıt öncesi derse katılım mümkün mü?", "Öğrencinin ortamdaki rahatlığı"],
        ],
      },

      { type: "h2", text: "Karar aşamasında dikkat edilmesi gerekenler" },
      { type: "ul", items: [
        "Kararı yalnızca fiyat ya da yalnızca mesafe üzerinden vermeyin; tablonun tamamına bakın.",
        "Çocuğunuzu görüşmelere dahil edin; motivasyonu kendi seçimine sahip çıktığında artar.",
        "Abartılı vaatlerden ziyade somut, kontrol edilebilir bilgilere odaklanın.",
        "Kayıt sözleşmesini, ders programını ve iptal koşullarını yazılı olarak isteyin.",
      ] },
      { type: "p", text: "Zekeriyaköy Nazmi Arıkan Fen Bilimleri olarak velilerin bu soruları rahatça sormasını önemsiyoruz. Hangi kurumu seçerseniz seçin, iyi bir seçimin temeli şeffaf bilgi ve çocuğunuzun ihtiyaçlarıyla örtüşen bir programdır. Kayıt sonrasında evde düzenli bir çalışma rutini kurmak için [haftalık ders çalışma programı](/tr/blog/haftalik-ders-calisma-programi) rehberimiz de yardımcı olabilir." },
    ],
    faq: [
      { q: "Sarıyer'de dershane seçerken en önemli kriter nedir?", a: "Tek bir kriter yoktur; ancak programın çocuğunuzun sınıf düzeyine ve hedef sınavına uygun olması ilk sırada gelir. Ardından deneme analizi, rehberlik ve ulaşım koşullarını birlikte değerlendirmek gerekir." },
      { q: "Bir kurumun MEB izni olup olmadığını nasıl öğrenebilirim?", a: "Kurumdan açma izni bilgisini doğrudan isteyebilir, ayrıca İl veya İlçe Millî Eğitim Müdürlüğüne danışabilirsiniz. Ayrıntılar için [dershane ile özel öğretim kursu farkı](/tr/blog/dershane-ve-ozel-ogretim-kursu-farki) yazımıza bakabilirsiniz." },
      { q: "Kayıttan önce deneme dersine katılmak mümkün mü?", a: "Birçok kurum tanışma görüşmesi veya deneme dersi imkânı sunar. Kurumumuzda bu konuyu [iletişim sayfası](/tr/contact) üzerinden planlayabilirsiniz." },
    ],
    relatedPrograms: ["8-sinif", "12-sinif", "deneme-kulubu"],
    relatedPosts: ["dershane-ve-ozel-ogretim-kursu-farki", "ozel-ders-mi-kurs-mu", "lgs-hazirlik-rehberi"],
  },

  // ---------------------------------------------------------------------------
  // 2. Dershane ile özel öğretim kursu farkı
  // ---------------------------------------------------------------------------
  {
    slug: "dershane-ve-ozel-ogretim-kursu-farki",
    title: "Dershane ile Özel Öğretim Kursu Farkı Nedir? Velilerin Bilmesi Gerekenler",
    metaTitle: "Dershane ile Özel Öğretim Kursu Farkı Nedir? | Zekeriyaköy",
    description: "Dershane ile özel öğretim kursu farkı nedir? 6528 sayılı Kanun sonrası değişen yasal statüyü ve bir kurumun MEB iznini nasıl kontrol edeceğinizi öğrenin.",
    keyword: "dershane ile özel öğretim kursu farkı",
    category: "Veli Rehberi",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt: "Dershane kelimesi hâlâ her yerde kullanılıyor, peki yasal karşılığı ne? 2014'teki dönüşüm sürecini, bugünkü kurum türlerini ve MEB iznini nasıl kontrol edeceğinizi sade bir dille anlattık.",
    blocks: [
      { type: "p", text: "Velilerden sık duyduğumuz sorulardan biri dershane ile özel öğretim kursu farkı üzerine: “Dershaneler kapanmadı mı, bu kurumlar ne?” Kısa cevap şu: Dershane kelimesi gündelik dilde yaşamaya devam ediyor, ancak yasal statü değişti. Bugün sınavlara hazırlık hizmeti veren kurumlar, Millî Eğitim Bakanlığının (MEB) izin ve denetimine tabi özel öğretim kursu gibi kurum türleri olarak faaliyet gösteriyor. Bu yazıda sürecin nasıl geliştiğini, iki kavram arasındaki farkı ve bir kurumun yasal durumunu nasıl kontrol edebileceğinizi anlatıyoruz." },

      { type: "h2", text: "Dershaneler neden dönüştü? Kısa bir arka plan" },
      { type: "p", text: "2014 yılında yürürlüğe giren **6528 sayılı Kanun** ile dershaneler bir dönüşüm sürecine girdi. Bu düzenlemeyle dershanelerin mevcut yapılarıyla faaliyetlerini sürdürmesi yerine, özel okul ya da özel öğretim kursu gibi farklı kurum türlerine geçmeleri öngörüldü. Geçiş sürecinin ardından dershane adı resmî bir kurum türü olarak kullanılmaz oldu." },
      { type: "p", text: "Ancak kelime gündelik dilden silinmedi. Veliler ve öğrenciler, sınavlara hazırlık için gidilen kurumlara hâlâ dershane diyor. Bu nedenle internette “dershane” araması yapan bir veli, aslında çoğunlukla MEB'e bağlı bir özel öğretim kursunu arıyor." },

      { type: "h2", text: "Dershane ile özel öğretim kursu farkı: Kavramları ayıralım" },
      { type: "p", text: "Aradaki farkı en net hâliyle şöyle özetleyebiliriz: Dershane halk arasında kullanılan addır; özel öğretim kursu ise bugünkü yasal kurum türlerinden biridir. Aşağıdaki tablo bu ayrımı netleştirir." },
      {
        type: "table",
        caption: "Dershane ve özel öğretim kursu kavramlarının karşılaştırması",
        head: ["Başlık", "Dershane", "Özel öğretim kursu"],
        rows: [
          ["Kullanım alanı", "Gündelik dil, halk arasında yaygın ad", "Resmî, yasal kurum türü"],
          ["Bugünkü statü", "2014 sonrası dönüşüm sürecine girdi", "MEB izni ve denetimiyle faaliyet gösterir"],
          ["Bağlı olduğu kurum", "—", "Millî Eğitim Bakanlığı"],
          ["Resmî evraklarda görünen ad", "Kullanılmaz", "Kurumun yasal unvanı"],
          ["Veliler için anlamı", "Sınav hazırlık kurumu", "Aynı hizmetin yasal çerçevesi"],
        ],
      },
      { type: "p", text: "Yani bir kurumun tanıtımında ya da arama sonuçlarında dershane kelimesini görmeniz olağandır; önemli olan kurumun arkasındaki yasal unvanın ve iznin net olmasıdır. Benzer şekilde, kurumların tabelada ya da sosyal medyada kullandığı marka adı ile resmî unvanı farklı olabilir. Bu da yasal bir sorun değildir; yeter ki yasal unvan açıkça paylaşılsın." },
      { type: "p", text: "Dönüşüm sürecinde bazı eski dershaneler özel okula, bazıları özel öğretim kursuna dönüştü; bazıları ise faaliyetlerini sonlandırdı. Bu nedenle bugün aynı binada eskiden dershane olarak bilinen bir yapının farklı bir statüde hizmet vermesi mümkündür. Veliler açısından pratik sonuç şudur: Kurumun geçmişteki adından çok, bugün hangi yasal unvanla ve hangi izinle çalıştığı önemlidir. Özel öğretim kursları da MEB mevzuatına tabi olduğundan ders programı, öğretmen kadrosu ve fiziki koşullar gibi konularda belirli kurallara uymak zorundadır." },

      { type: "h2", text: "Bu sitenin arkasındaki kurum hangi statüde?" },
      { type: "p", text: "Şeffaflık adına kendi durumumuzu da açıkça belirtelim. Bu sitenin arkasındaki kurum, yasal olarak **Nazmi Arıkan Fen Bilimleri Zekeriyaköy Kursu** unvanıyla özel öğretim kursu statüsünde faaliyet gösterir. Velilerin ve öğrencilerin tanıdığı marka adı ise Zekeriyaköy Nazmi Arıkan Fen Bilimleri'dir. Kurumumuz ABD Eğitim Kurumları bünyesinde yer alır ve Uskumruköy, Zekeriyaköy Mahallesi, Kilyos Caddesi No: 238/2, Sarıyer/İstanbul adresinde hizmet verir." },
      { type: "p", text: "Halk arasında bize de dershane deniyor ve biz de bu kelimeyi anlaşılır olduğu için kullanıyoruz. Ancak resmî süreçlerde ve sözleşmelerde yasal unvanımız esas alınır." },

      { type: "cta", title: "Kurumumuzu yakından tanıyın", text: "Yasal statümüz, programlarımız ve kayıt süreciyle ilgili tüm sorularınızı birebir görüşmede yanıtlamaktan memnuniyet duyarız.", label: "Ücretsiz Ön Görüşme Al" },

      { type: "h2", text: "Bir kurumun MEB iznini nasıl kontrol edebilirsiniz?" },
      { type: "p", text: "Kayıt öncesinde kurumun yasal durumunu kontrol etmek, velinin en doğal hakkıdır. Bunun için aşağıdaki adımları izleyebilirsiniz:" },
      { type: "ol", items: [
        "Kurumdan yasal unvanını ve kurum açma iznine ilişkin bilgiyi doğrudan isteyin. Şeffaf bir kurum bu bilgiyi paylaşmaktan çekinmez.",
        "Kayıt sözleşmesinde yazan unvanın, kurumun size bildirdiği yasal unvanla aynı olduğundan emin olun.",
        "Emin olamadığınız durumlarda kurumun bağlı olduğu İl veya İlçe Millî Eğitim Müdürlüğüne danışın.",
        "MEB'in özel öğretim kurumlarına ilişkin resmî sistemlerinden ve duyurularından yararlanabilirsiniz; doğru kanalı Millî Eğitim Müdürlüğünden teyit etmek en güvenli yoldur.",
      ] },

      { type: "h3", text: "Kayıt sırasında sorulabilecek diğer sorular" },
      { type: "ul", items: [
        "Haftalık ders saati ve kullanılan yayınlar nelerdir?",
        "Deneme sınavları ne sıklıkla yapılıyor ve nasıl analiz ediliyor?",
        "Rehberlik hizmeti hangi aralıklarla ve nasıl veriliyor?",
        "Veliye düzenli rapor sunuluyor mu?",
      ] },
      { type: "p", text: "Bu soruların cevaplarını yan yana koymak için [Sarıyer dershane seçimi kontrol listesi](/tr/blog/sariyer-dershane-secimi) yazımızdaki tabloyu kullanabilirsiniz." },

      { type: "h2", text: "Özel öğretim kurslarında hangi programlar olur?" },
      { type: "p", text: "Özel öğretim kursları farklı yaş ve sınav gruplarına yönelik programlar açabilir. Kurumumuzda örneğin [8. sınıf LGS hazırlık](/tr/services/8-sinif) programı haftada 14 ders saati, [12. sınıf YKS programı](/tr/services/12-sinif) haftada 18 ders saati ve haftada iki tam YKS denemesiyle yürütülür. Bunların yanı sıra mezun öğrenciler, açık lise öğrencileri ve yalnızca deneme pratiği isteyenler için ayrı seçenekler bulunur. Tüm programlara bir rehberlik süreci eşlik eder; ayrıntıları [rehberlik sayfamızda](/tr/rehberlik) bulabilirsiniz." },

      { type: "h2", text: "Sonuç: Kelimeye değil, statüye bakın" },
      { type: "p", text: "Dershane kelimesi gündelik dilde var olmaya devam edecek gibi görünüyor ve bunu kullanmakta bir sakınca yok. Velilerin dikkat etmesi gereken nokta, kurumun yasal unvanının, MEB izninin ve sözleşme bilgilerinin açık ve tutarlı olmasıdır. Bu üç unsuru kontrol ettikten sonra program, rehberlik ve ulaşım gibi eğitsel kriterlere odaklanabilirsiniz. Çocuğunuz için özel ders mi yoksa kurs mu daha uygun diye düşünüyorsanız [özel ders mi kurs mu](/tr/blog/ozel-ders-mi-kurs-mu) karşılaştırmamız da işinize yarayabilir." },
    ],
    faq: [
      { q: "Dershaneler kapandı mı?", a: "2014'te 6528 sayılı Kanun ile dershaneler dönüşüm sürecine girdi ve özel öğretim kursu gibi kurum türlerine geçiş öngörüldü. Bugün dershane adı halk arasında kullanılmaya devam ediyor, ancak yasal statü farklı." },
      { q: "Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nin yasal unvanı nedir?", a: "Kurumumuz yasal olarak Nazmi Arıkan Fen Bilimleri Zekeriyaköy Kursu unvanıyla özel öğretim kursu statüsünde faaliyet gösterir. Zekeriyaköy Nazmi Arıkan Fen Bilimleri ise marka adımızdır." },
      { q: "Kurumun MEB izni olup olmadığını nereden öğrenebilirim?", a: "Öncelikle kurumdan açma izni bilgisini isteyebilirsiniz. Emin olmak için İl veya İlçe Millî Eğitim Müdürlüğüne danışmanız en güvenli yoldur." },
    ],
    relatedPrograms: ["8-sinif", "12-sinif", "mezun"],
    relatedPosts: ["sariyer-dershane-secimi", "ozel-ders-mi-kurs-mu", "lgs-hazirlik-rehberi"],
  },

  // ---------------------------------------------------------------------------
  // 3. TYT AYT çalışma stratejisi
  // ---------------------------------------------------------------------------
  {
    slug: "tyt-ayt-calisma-stratejisi",
    title: "TYT AYT Çalışma Stratejisi: Sınıf Sınıf Dengeli Bir Hazırlık Planı",
    metaTitle: "TYT AYT Çalışma Stratejisi: Dengeli Hazırlık Planı Rehberi",
    description: "TYT AYT çalışma stratejisi nasıl kurulur? Oturum yapısı, net hesabı, sınıflara göre öncelikler ve deneme analiziyle dengeli bir YKS hazırlık planı oluşturun.",
    keyword: "TYT AYT çalışma stratejisi",
    category: "YKS",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt: "TYT mi önce, AYT mi? Sınav yapısını, net hesabını ve sınıf düzeyine göre öncelikleri bilerek kurulmuş bir TYT AYT çalışma stratejisi, hazırlık sürecini çok daha yönetilebilir kılar.",
    blocks: [
      { type: "p", text: "YKS'ye hazırlanan öğrencilerin en çok zorlandığı konulardan biri, iki farklı oturumu aynı anda nasıl yöneteceğidir. İyi bir TYT AYT çalışma stratejisi, “önce hangisi?” sorusuna tek bir cevap vermek yerine sınıf düzeyine, puan türüne ve mevcut netlere göre dengeyi ayarlamayı hedefler. Bu yazıda sınavın yapısından başlayarak 10, 11 ve 12. sınıf ile mezun öğrenciler için öncelikleri, haftalık dağılımı ve deneme analizini adım adım ele alıyoruz." },

      { type: "h2", text: "Önce sınavı tanıyın: TYT ve AYT'nin yapısı" },
      { type: "p", text: "Strateji kurmadan önce her oturumda ne ile karşılaşacağınızı bilmek gerekir. TYT tüm adayların girdiği temel oturumdur; AYT'de ise öğrenciler puan türlerine (SAY, EA, SÖZ) uygun testleri cevaplar. Dil puan türüyle tercih yapacak adaylar için YDT ayrı bir oturum olarak yapılır." },
      {
        type: "table",
        caption: "TYT ve AYT oturumlarının genel yapısı",
        head: ["Oturum", "Testler ve soru sayıları", "Toplam soru", "Süre"],
        rows: [
          ["TYT", "Türkçe 40, Sosyal Bilimler 20, Temel Matematik 40, Fen Bilimleri 20", "120", "165 dakika"],
          ["AYT", "Türk Dili ve Edebiyatı–Sosyal Bilimler-1 40, Sosyal Bilimler-2 40, Matematik 40, Fen Bilimleri 40", "160", "180 dakika"],
        ],
      },
      { type: "p", text: "Her iki oturumda da **dört yanlış bir doğruyu götürür**; yani net, doğru sayısından yanlış sayısının dörtte birinin çıkarılmasıyla hesaplanır. Bu kural, stratejinin önemli bir parçasıdır: Emin olmadığınız soruları rastgele işaretlemek yerine eleme yaparak karar vermek netinizi korur. Puan hesaplamasının ayrıntıları ve katsayılar için ÖSYM'nin o yıl yayımladığı kılavuzu esas alın." },

      { type: "h2", text: "TYT AYT çalışma stratejisinin temel ilkeleri" },
      { type: "ul", items: [
        "**TYT temeldir:** AYT konularının büyük kısmı TYT'deki temel bilgi ve becerilere dayanır. Paragraf, problem ve temel kavramlar zayıfsa AYT'de ilerlemek zorlaşır.",
        "**AYT erken başlar:** AYT konularını son yıla bırakmak, 12. sınıfta yoğun bir yük oluşturur. 11. sınıfta düzenli AYT çalışması bu yükü dağıtır.",
        "**Puan türüne göre önceliklendirin:** SAY öğrencisi için AYT Matematik ve Fen, EA öğrencisi için Matematik ve Türk Dili ve Edebiyatı–Sosyal Bilimler-1 öne çıkar.",
        "**Deneme ölçer, analiz yönlendirir:** Deneme çözmek tek başına yeterli değildir; her denemeden sonra konu bazlı analiz yapılmalıdır.",
      ] },

      { type: "h2", text: "Sınıf düzeyine göre TYT ve AYT dengesi" },
      { type: "h3", text: "10. sınıf: Temeli sağlamlaştırma yılı" },
      { type: "p", text: "Bu dönemde odak TYT temelidir. Okul müfredatını takip ederken Türkçe, temel matematik ve fen derslerindeki kavramları sağlamlaştırmak, sonraki iki yılın yükünü hafifletir. Alan seçimi de bu yılın önemli bir kararıdır. Kurumumuzdaki [10. sınıf programı](/tr/services/10-sinif) haftada 10 ders saatiyle TYT temeline ve alan seçimi rehberliğine odaklanır." },
      { type: "h3", text: "11. sınıf: AYT'ye geçiş yılı" },
      { type: "p", text: "11. sınıf, TYT tekrarlarını sürdürürken AYT konularına ciddi biçimde başlanması gereken yıldır. Aylık denemeler, eksiklerin erken fark edilmesini sağlar. [11. sınıf programımız](/tr/services/11-sinif) haftada 14 ders saatiyle TYT ve AYT konularını birlikte ilerletir." },
      { type: "h3", text: "12. sınıf ve mezun: Bütünleştirme ve deneme dönemi" },
      { type: "p", text: "Son yılda konu eksiklerinin kapanması, ardından deneme ve analiz ağırlıklı bir döneme geçilmesi hedeflenir. [12. sınıf programında](/tr/services/12-sinif) haftada 18 ders saati ve haftada iki tam YKS denemesi bulunur. Mezun öğrenciler için ise önceki sınavın analiziyle başlayan kişiye özel bir plan daha etkilidir; bu konuyu [mezun YKS hazırlık](/tr/blog/mezun-yks-hazirlik) yazımızda ayrıntılı anlattık." },

      { type: "cta", title: "Kendi TYT-AYT dengenizi birlikte kuralım", text: "Sınıf düzeyinize ve puan türünüze göre size uygun bir çalışma planını birebir görüşmede konuşabiliriz.", label: "Ücretsiz Ön Görüşme Al" },

      { type: "h2", text: "Haftalık çalışma dağılımı için örnek çerçeve" },
      { type: "p", text: "Aşağıdaki tablo kesin bir reçete değil, başlangıç noktası olarak kullanılabilecek bir çerçevedir. Oranlar öğrencinin netlerine ve hedefine göre değiştirilmelidir." },
      {
        type: "table",
        caption: "Sınıf düzeyine göre önerilen ağırlık dağılımı",
        head: ["Dönem", "TYT ağırlığı", "AYT ağırlığı", "Deneme sıklığı"],
        rows: [
          ["10. sınıf", "Yüksek", "Düşük", "Dönemsel"],
          ["11. sınıf", "Orta", "Orta-yüksek", "Aylık"],
          ["12. sınıf (ilk dönem)", "Orta", "Yüksek", "Haftalık"],
          ["12. sınıf (son dönem) ve mezun", "Dengeli", "Dengeli", "Haftada birden fazla"],
        ],
      },
      { type: "p", text: "Günlük planı somutlaştırmak için [haftalık ders çalışma programı](/tr/blog/haftalik-ders-calisma-programi) rehberimizdeki şablonları kullanabilirsiniz." },

      { type: "h2", text: "Deneme analizi: Stratejiyi güncelleyen araç" },
      { type: "p", text: "Her deneme sonrasında şu üç soruyu sorun: Hangi konularda yanlış yaptım? Hangi soruları bildiğim hâlde süre yetmediği için boş bıraktım? Hangi soruları dikkatsizlikten kaçırdım? Bu ayrım, sorunun bilgi eksikliği mi yoksa süre yönetimi mi olduğunu gösterir. Bilgi eksikliği konu tekrarıyla, süre sorunu ise zamanlı test çözümüyle giderilir. Düzenli deneme ve net analizi için [Deneme Kulübü](/tr/services/deneme-kulubu) de iyi bir seçenektir." },
      { type: "p", text: "Süre yönetiminde de bir strateji belirlemek gerekir. Birçok öğrenci soruları sırayla çözmek yerine önce emin olduğu soruları işaretleyip zor soruları ikinci tura bırakmayı tercih eder. Hangi yöntemin size uygun olduğunu denemelerde test edin ve sınav gününe kadar tutarlı bir yaklaşım geliştirin." },
      { type: "ol", items: [
        "Denemeyi gerçek sınav süresiyle ve kesintisiz çözün.",
        "Aynı gün içinde yanlış ve boşları kontrol edin.",
        "Hataları konu bazında bir deftere kaydedin.",
        "Bir sonraki haftanın planına en çok hata çıkan iki konuyu ekleyin.",
      ] },

      { type: "h2", text: "Motivasyon ve sürdürülebilirlik" },
      { type: "p", text: "En iyi strateji, uygulanabilir olandır. Uyku, beslenme ve kısa molalar planın parçası olmalıdır. Sınav yaklaştıkça artan gerginlikle başa çıkmak için [sınav kaygısı](/tr/blog/sinav-kaygisi-ile-basa-cikma) yazımıza göz atabilirsiniz. Zekeriyaköy Nazmi Arıkan Fen Bilimleri olarak öğrencilerimizin planlarını rehberlik görüşmeleriyle düzenli aralıklarla gözden geçiriyoruz; çünkü strateji bir kez yazılıp bırakılan değil, netlerle birlikte güncellenen bir yol haritasıdır." },
    ],
    faq: [
      { q: "TYT'ye mi AYT'ye mi önce çalışmalıyım?", a: "TYT temeli sağlam olmadan AYT'de ilerlemek zordur; bu yüzden 10. sınıfta TYT ağırlıklı başlamak mantıklıdır. 11. sınıftan itibaren AYT'ye düzenli zaman ayırarak iki oturumu paralel yürütmek gerekir." },
      { q: "TYT ve AYT'de net nasıl hesaplanır?", a: "Her iki oturumda da dört yanlış bir doğruyu götürür; net, doğru sayısından yanlış sayısının dörtte biri çıkarılarak bulunur. Puan hesabındaki katsayılar için ÖSYM'nin o yıl yayımladığı kılavuza bakılmalıdır." },
      { q: "Ne sıklıkla deneme çözmeliyim?", a: "11. sınıfta aylık, 12. sınıfta ve mezun döneminde haftalık ya da daha sık deneme önerilir. Önemli olan her denemenin ardından konu bazlı analiz yapmaktır." },
    ],
    relatedPrograms: ["11-sinif", "12-sinif", "deneme-kulubu"],
    relatedPosts: ["mezun-yks-hazirlik", "haftalik-ders-calisma-programi", "sinav-kaygisi-ile-basa-cikma"],
  },

  // ---------------------------------------------------------------------------
  // 4. Mezun YKS hazırlık
  // ---------------------------------------------------------------------------
  {
    slug: "mezun-yks-hazirlik",
    title: "Mezun YKS Hazırlık Rehberi: İkinci Denemede Fark Yaratacak Yol Haritası",
    metaTitle: "Mezun YKS Hazırlık Rehberi: Analiz, Plan ve Motivasyon",
    description: "Mezun YKS hazırlık sürecine nereden başlanır? Önceki sınavın analizi, kişiye özel plan, deneme takvimi ve motivasyon için mezun öğrencilere yönelik rehber.",
    keyword: "mezun YKS hazırlık",
    category: "YKS",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt: "Mezun yılı, bir önceki sınavın verileriyle başlayan bir avantajdır. Önceki sonucunuzu analiz ederek kişiye özel bir mezun YKS hazırlık planı nasıl kurulur, adım adım anlattık.",
    blocks: [
      { type: "p", text: "Sınav sonuçları beklentiyi karşılamadığında ya da tercih edilen bölüm istenen yer olmadığında, pek çok öğrenci bir yıl daha hazırlanmaya karar verir. Mezun YKS hazırlık süreci, lise son sınıftan farklı dinamiklere sahiptir: Okul yükü yoktur, zaman daha esnektir, ama bu esneklik doğru yönetilmezse dağınıklığa dönüşebilir. Bu yazıda mezun yılını verimli geçirmek için önceki sınavın analizinden günlük rutine kadar uygulanabilir bir yol haritası sunuyoruz." },

      { type: "h2", text: "Mezun YKS hazırlık sürecinin avantajları ve riskleri" },
      { type: "p", text: "Mezun öğrencinin en büyük avantajı, elinde gerçek bir sınav deneyimi ve sonuç verisi bulunmasıdır. Hangi testte ne kadar net yaptığınızı, sınav anında nerede zorlandığınızı biliyorsunuz. Bu bilgi, sıfırdan başlayan bir öğrenciye göre çok daha isabetli bir plan kurmanızı sağlar." },
      {
        type: "table",
        caption: "Mezun yılının fırsatları ve dikkat edilmesi gerekenler",
        head: ["Fırsat", "Risk", "Önlem"],
        rows: [
          ["Okul yükü yok, zaman esnek", "Plansızlık ve geç kalkma", "Sabit başlama saati ve haftalık program"],
          ["Önceki sınavın verisi elde", "Aynı yöntemi tekrar etme", "Sonucu ayrıntılı analiz etmek"],
          ["Konuları bir kez görmüş olmak", "Bildiğini sanma yanılgısı", "Konu taramasıyla eksik tespiti"],
          ["Sınav deneyimi", "Motivasyon düşüşü ve yalnızlık", "Düzenli rehberlik ve çalışma ortamı"],
        ],
      },

      { type: "h2", text: "1. Adım: Önceki YKS sonucunuzu analiz edin" },
      { type: "p", text: "Mezun yılına başlarken yapılacak ilk iş, bir önceki sınavın soğukkanlı bir değerlendirmesidir. Burada amaç kendinizi suçlamak değil, veriyi okumaktır." },
      { type: "ul", items: [
        "Her testteki doğru, yanlış ve boş sayılarınızı yazın. Netin doğru sayısından yanlışların dörtte biri çıkarılarak hesaplandığını hatırlayın.",
        "Yanlış sayısının yüksek olduğu testlerde aceleci işaretleme olup olmadığını sorgulayın.",
        "Boş bıraktığınız soruların bilgi eksikliğinden mi, süre yetmemesinden mi kaynaklandığını ayırın.",
        "Hedeflediğiniz bölüm için hangi testlerde ne kadar artış gerektiğini belirleyin. Puan hesaplaması için ÖSYM'nin o yıl yayımladığı kılavuzu esas alın.",
      ] },
      { type: "p", text: "Kurumumuzdaki [mezun programı](/tr/services/mezun) da tam olarak bu analizle başlar: Önceki YKS sonucunun değerlendirilmesinin ardından kişiye özel bir plan hazırlanır." },

      { type: "h2", text: "2. Adım: Kişiye özel bir plan kurun" },
      { type: "p", text: "Mezun öğrencilerin seviyeleri birbirinden çok farklıdır. Bir öğrencinin TYT'si güçlü, AYT'si zayıf olabilir; bir başkası puan türü değiştirmeyi düşünüyor olabilir. Bu yüzden hazır bir program yerine kişiye özel bir plan gerekir." },
      { type: "h3", text: "Planın üç evresi" },
      { type: "ol", items: [
        "**Konu tamamlama evresi:** Analizde ortaya çıkan eksik konular önceliklendirilir. Hem TYT hem AYT için sistemli bir konu tekrarı yapılır.",
        "**Pekiştirme evresi:** Konu testleri ve karma testlerle bilgiler kalıcı hâle getirilir; deneme sıklığı artırılır.",
        "**Deneme ve ince ayar evresi:** Tam deneme ağırlıklı çalışılır, her denemenin ardından analiz yapılır ve süre yönetimi geliştirilir.",
      ] },
      { type: "p", text: "TYT ve AYT arasındaki dengeyi nasıl kuracağınıza dair ayrıntılı öneriler için [TYT AYT çalışma stratejisi](/tr/blog/tyt-ayt-calisma-stratejisi) yazımıza göz atabilirsiniz." },

      { type: "cta", title: "Önceki sonucunuzu birlikte değerlendirelim", text: "Mezun programımızda ilk adım, önceki YKS sonucunuzun analizidir. Size özel planı konuşmak için ön görüşme ayarlayalım.", label: "Ücretsiz Ön Görüşme Al" },

      { type: "h2", text: "3. Adım: Günlük rutini sabitleyin" },
      { type: "p", text: "Okul zili olmadığında günü yapılandırmak tamamen size kalır. Bu nedenle mezun öğrenciler için en kritik alışkanlık, her gün aynı saatte başlamaktır. Gün içinde ders blokları, kısa molalar ve tekrar zamanları net olmalıdır. Hafta sonları da tamamen boş bırakılmamalı; deneme ve analiz için kullanılabilir." },
      { type: "p", text: "Evde çalışmak bazı öğrenciler için verimli olsa da, mezun öğrencilerin önemli bir kısmı ev ortamında dikkatini toplamakta zorlanır. Bir kurumda, kütüphanede ya da sabit bir çalışma alanında düzenli olarak bulunmak, okul yılındaki rutini yeniden kurmaya yardımcı olur. Önemli olan, çalışma yerinin her gün aynı olması ve orada yalnızca ders çalışmaya odaklanılmasıdır. Ders saatleri dışında kalan zamanı da kendi soru çözümünüz ve tekrarlarınız için planlamayı unutmayın; birebir dersler ya da grup dersleri tek başına yeterli değildir, asıl ilerleme bireysel çalışmayla gelir." },
      { type: "ul", items: [
        "Sabah saatlerini en zorlandığınız derse ayırın.",
        "Gün sonunda o gün çözülen yanlışları kısaca gözden geçirin.",
        "Haftada bir gün planı değerlendirip bir sonraki haftayı düzenleyin.",
        "Telefon ve sosyal medya kullanımını belirli saatlerle sınırlayın.",
      ] },
      { type: "p", text: "Örnek bir haftalık şablon için [haftalık ders çalışma programı](/tr/blog/haftalik-ders-calisma-programi) yazımızı inceleyebilirsiniz." },

      { type: "h2", text: "4. Adım: Deneme ve analiz döngüsü" },
      { type: "p", text: "Mezun yılında deneme, ilerlemeyi ölçmenin en somut yoludur. Ancak deneme sayısını artırmak tek başına netleri yükseltmez. Her denemeden sonra yanlışların konu bazında kaydedilmesi ve bir sonraki haftanın planına yansıtılması gerekir. Yalnızca deneme pratiğine ihtiyaç duyan öğrenciler için [Deneme Kulübü](/tr/services/deneme-kulubu) haftalık YKS denemeleri ve net analizi sunar." },

      { type: "h2", text: "5. Adım: Motivasyonu ve psikolojik dengeyi koruyun" },
      { type: "p", text: "Arkadaşlarının üniversiteye başladığını görmek, mezun öğrencide yalnızlık ve geride kalma hissi yaratabilir. Bu duygular normaldir ve yönetilebilir. Düzenli bir çalışma ortamı, aynı hedefe sahip arkadaşlar ve bir rehber öğretmenle yapılan görüşmeler motivasyonu korumada büyük rol oynar. [Rehberlik hizmetimiz](/tr/rehberlik) birebir görüşme ve psikolojik destek içerir. Sınav dönemine yaklaşırken yaşanan gerginlik için [sınav kaygısı ile başa çıkma](/tr/blog/sinav-kaygisi-ile-basa-cikma) yazımızdaki öneriler de faydalı olabilir." },

      { type: "h2", text: "Kurs mu, birebir destek mi?" },
      { type: "p", text: "Mezun öğrenciler için hem grup dersleri hem de birebir dersler değerli olabilir. Grup ortamı disiplin ve rutin sağlarken, birebir ders belirli eksiklere yoğunlaşmayı kolaylaştırır. Zekeriyaköy Nazmi Arıkan Fen Bilimleri mezun programında esnek program ve birebir ders imkânı bir arada sunulur. Hangisinin size uygun olduğunu düşünüyorsanız [özel ders mi kurs mu](/tr/blog/ozel-ders-mi-kurs-mu) karşılaştırmamız karar vermenize yardımcı olur." },
    ],
    faq: [
      { q: "Mezun YKS hazırlığına ne zaman başlamalıyım?", a: "Sonuçlar açıklandıktan sonra kısa bir dinlenme döneminin ardından, önceki sınavın analiziyle başlamak en verimli yoldur. Erken başlamak konu tamamlama evresine daha fazla zaman bırakır." },
      { q: "Mezun öğrenciler puan türü değiştirebilir mi?", a: "Evet, öğrenciler hedeflerine göre farklı bir puan türüne hazırlanabilir. Bu kararın önceki netler ve yeni hedefin gerektirdiği konu yükü dikkate alınarak rehber öğretmenle birlikte verilmesi önerilir." },
      { q: "Mezun programında birebir ders imkânı var mı?", a: "Kurumumuzun [mezun programında](/tr/services/mezun) kişiye özel plan ve esnek programın yanında birebir ders imkânı da bulunur." },
    ],
    relatedPrograms: ["mezun", "deneme-kulubu"],
    relatedPosts: ["tyt-ayt-calisma-stratejisi", "ozel-ders-mi-kurs-mu", "sinav-kaygisi-ile-basa-cikma"],
  },

  // ---------------------------------------------------------------------------
  // 5. Özel ders mi kurs mu
  // ---------------------------------------------------------------------------
  {
    slug: "ozel-ders-mi-kurs-mu",
    title: "Özel Ders mi Kurs mu? Çocuğunuz İçin Doğru Seçimi Yapma Rehberi",
    metaTitle: "Özel Ders mi Kurs mu? Avantajlar ve Doğru Seçim Rehberi",
    description: "Özel ders mi kurs mu daha uygun? İki seçeneği karşılaştırma tablosuyla inceleyin; hangi durumda hangisinin işe yaradığını ve karma modeli bu rehberde öğrenin.",
    keyword: "özel ders mi kurs mu",
    category: "Veli Rehberi",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt: "Özel ders mi, kurs mu? Her iki seçeneğin güçlü ve zayıf yönlerini tarafsız bir tabloyla karşılaştırdık; hangi durumda hangisinin, ne zaman da ikisinin birlikte mantıklı olduğunu anlattık.",
    blocks: [
      { type: "p", text: "LGS ya da YKS yaklaştığında velilerin en sık sorduğu sorulardan biri şudur: Özel ders mi kurs mu? Bu sorunun herkes için geçerli tek bir cevabı yok. Bir öğrenci için birebir ders en verimli yol olabilirken, bir başkası için grup ortamı ve düzenli deneme çok daha fazla katkı sağlayabilir. Bu yazıda iki seçeneği tarafsız biçimde karşılaştırıyor, hangi durumda hangisinin öne çıktığını ve ikisini birleştiren karma modeli ele alıyoruz." },

      { type: "h2", text: "Özel ders mi kurs mu? Temel farklar" },
      { type: "p", text: "Özel ders, bir öğretmenin tek bir öğrenciyle (bazen çok küçük bir grupla) çalıştığı modeldir. Kurs ise belirli bir program dahilinde, sınıf ortamında, genellikle deneme sınavları ve rehberlikle desteklenen bir hazırlık sürecidir. Aşağıdaki tablo iki modelin güçlü ve zayıf yönlerini yan yana koyar." },
      {
        type: "table",
        caption: "Özel ders ve kursun karşılaştırması",
        head: ["Kriter", "Özel ders", "Kurs"],
        rows: [
          ["Kişiselleştirme", "Çok yüksek; tamamen öğrencinin hızına göre", "Programa bağlı; seviye gruplarıyla kısmen kişiselleşir"],
          ["Program bütünlüğü", "Öğretmene ve planlamaya bağlı", "Tüm dersleri kapsayan yapılandırılmış takvim"],
          ["Deneme ve analiz", "Genellikle ayrıca organize edilmesi gerekir", "Çoğunlukla programın parçasıdır"],
          ["Sosyal ortam ve rekabet", "Yok ya da sınırlı", "Akranlarla birlikte çalışma ve motivasyon"],
          ["Rehberlik", "Genellikle kapsam dışında", "Birçok kurumda programa dahildir"],
          ["Esneklik", "Gün ve saat esnekliği yüksek", "Sabit ders programı"],
          ["Disiplin ve rutin", "Öğrencinin öz disiplinine daha çok bağlı", "Düzenli ders saatleri rutin oluşturur"],
        ],
      },

      { type: "h2", text: "Özel ders hangi durumlarda mantıklıdır?" },
      { type: "ul", items: [
        "Öğrencinin belirli bir derste ciddi ve odaklı bir eksiği varsa.",
        "Diğer derslerde iyi durumda olup yalnızca bir iki konuda destek gerekiyorsa.",
        "Öğrenci sınıf ortamında soru sormaktan çekiniyorsa ve birebir ortamda daha rahat öğreniyorsa.",
        "Programı çok yoğun olduğu için sabit ders saatlerine uyum sağlayamıyorsa.",
      ] },
      { type: "p", text: "Özel dersin en büyük gücü, tamamen öğrenciye odaklanmasıdır. Ancak tek başına yürütüldüğünde tüm derslerin dengeli ilerlemesi, düzenli deneme ve rehberlik gibi unsurların ayrıca planlanması gerekir." },
      { type: "p", text: "Özel ders seçerken öğretmenin sınav sistemine ne kadar hâkim olduğu, dersin bir plana göre ilerleyip ilerlemediği ve ilerlemenin nasıl ölçüldüğü sorgulanmalıdır. Yalnızca ödev yardımı ya da o haftaki konunun tekrarıyla sınırlı kalan dersler, kısa vadede rahatlatıcı olsa da sınav hazırlığında beklenen etkiyi yaratmayabilir. Hedefi, süresi ve ölçme yöntemi belli olan özel dersler çok daha verimli sonuç verir. Ayrıca veli olarak dersin içeriği hakkında düzenli bilgi almanız, sürecin doğru yönde ilerleyip ilerlemediğini anlamanızı kolaylaştırır." },

      { type: "h2", text: "Kurs hangi durumlarda öne çıkar?" },
      { type: "ul", items: [
        "Sınav tüm dersleri kapsıyorsa ve dengeli bir ilerleme gerekiyorsa.",
        "Öğrenci düzenli bir rutin ve dışarıdan bir takvim olduğunda daha verimli çalışıyorsa.",
        "Düzenli deneme, net analizi ve rehberlik ihtiyacı varsa.",
        "Akranlarıyla birlikte çalışmak öğrencinin motivasyonunu artırıyorsa.",
      ] },
      { type: "p", text: "Örneğin LGS'ye hazırlanan bir öğrenci için [8. sınıf programı](/tr/services/8-sinif) haftada 14 ders saatiyle tüm dersleri yapılandırılmış bir takvimle ilerletir. YKS'ye hazırlanan bir son sınıf öğrencisi için [12. sınıf programı](/tr/services/12-sinif) haftada 18 ders saati, haftada iki tam YKS denemesi ve net analizi içerir. Bu tür bir bütünlüğü yalnızca özel derslerle kurmak hem planlama hem de zaman açısından zordur." },

      { type: "cta", title: "Çocuğunuza hangisi uygun, birlikte bakalım", text: "Öğrencinin mevcut durumunu ve hedefini konuşarak kurs, birebir destek ya da ikisinin birlikte nasıl kurgulanabileceğini değerlendirelim.", label: "Ücretsiz Ön Görüşme Al" },

      { type: "h2", text: "Karma model: Kurs ve birebir destek bir arada" },
      { type: "p", text: "Pek çok öğrenci için en verimli çözüm, iki modelden birini seçmek değil, ikisini doğru oranda birleştirmektir. Karma modelde öğrenci kursta tüm derslerin yapılandırılmış programını, denemeleri ve rehberliği alır; deneme analizlerinde tekrar tekrar ortaya çıkan belirli eksikler için ise birebir destekle çalışır." },
      { type: "h3", text: "Karma model nasıl kurgulanır?" },
      { type: "ol", items: [
        "Kurs programına başlanır ve ilk denemelerle bir başlangıç seviyesi belirlenir.",
        "Birkaç deneme sonucunda sürekli tekrar eden eksik konular tespit edilir.",
        "Yalnızca bu konulara yönelik, süresi ve hedefi belli birebir destek planlanır.",
        "Eksik kapandığında birebir destek azaltılır ya da başka bir konuya kaydırılır.",
      ] },
      { type: "p", text: "Bu yaklaşım, birebir dersin kişiselleştirme gücünü kursun bütünlüğüyle birleştirir ve gereksiz ders yükünün önüne geçer. Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nde örneğin [mezun programı](/tr/services/mezun) kişiye özel plan ve birebir ders imkânını grup çalışmasıyla birlikte sunar." },

      { type: "h2", text: "Karar verirken sorulacak sorular" },
      { type: "p", text: "Seçim yapmadan önce aşağıdaki soruları çocuğunuzla birlikte cevaplamanız faydalı olur:" },
      { type: "ul", items: [
        "Eksikler tek bir derste mi, yoksa birden fazla derse mi yayılmış?",
        "Öğrenci tek başına düzenli çalışabiliyor mu, yoksa dış bir rutine mi ihtiyaç duyuyor?",
        "Düzenli deneme ve analiz desteği nereden sağlanacak?",
        "Rehberlik, hedef belirleme ve tercih süreci için kimden destek alınacak?",
        "Öğrencinin haftalık programında gerçekçi olarak ne kadar zaman var?",
      ] },
      { type: "p", text: "Kurs seçeneğini değerlendiriyorsanız kurumları karşılaştırmak için [Sarıyer dershane seçimi kontrol listemizi](/tr/blog/sariyer-dershane-secimi) kullanabilirsiniz. Hangi model seçilirse seçilsin, evde tutarlı bir çalışma düzeni kurmak için [haftalık ders çalışma programı](/tr/blog/haftalik-ders-calisma-programi) rehberimiz de yol gösterici olacaktır." },

      { type: "h2", text: "Sonuç" },
      { type: "p", text: "Özel ders ve kurs birbirine rakip değil, farklı ihtiyaçlara cevap veren iki araçtır. Kapsamlı bir sınav hazırlığında kursun yapısı ve rehberliği temel oluştururken, birebir destek belirli eksikleri kapatmada etkili bir tamamlayıcı olabilir. Doğru seçim, öğrencinin mevcut durumu, çalışma alışkanlıkları ve hedefi birlikte değerlendirildiğinde ortaya çıkar. Bu değerlendirmeyi bir rehber öğretmenle yapmak isterseniz [rehberlik hizmetimize](/tr/rehberlik) göz atabilirsiniz." },
    ],
    faq: [
      { q: "Özel ders mi kurs mu daha etkili?", a: "Bu, öğrencinin ihtiyacına bağlıdır. Eksik tek bir derste yoğunlaşıyorsa özel ders, tüm derslerde dengeli ilerleme, deneme ve rehberlik gerekiyorsa kurs genellikle daha uygun olur." },
      { q: "Kursa giden bir öğrenci ayrıca özel ders almalı mı?", a: "Her zaman gerekmez. Deneme analizlerinde sürekli tekrar eden belirli eksikler varsa, süresi ve hedefi belli birebir destek kursu tamamlayabilir." },
      { q: "Karma modeli nasıl planlayabilirim?", a: "Önce kurs programı ve ilk denemelerle seviye belirlenir, ardından eksik konulara yönelik birebir destek eklenir. Bu planı birlikte kurmak için [iletişim sayfamızdan](/tr/contact) ön görüşme talep edebilirsiniz." },
    ],
    relatedPrograms: ["8-sinif", "12-sinif", "mezun"],
    relatedPosts: ["sariyer-dershane-secimi", "mezun-yks-hazirlik", "haftalik-ders-calisma-programi"],
  },
];
