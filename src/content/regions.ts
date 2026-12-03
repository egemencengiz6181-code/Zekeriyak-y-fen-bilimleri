import type { Region } from './types';

// Hizmet bölgeleri — kurumun bulunduğu Zekeriyaköy/Uskumruköy'e komşu semtler.
//
// BİLİNÇLİ OLARAK HARİÇ TUTULANLAR:
// - Zekeriyaköy: ana sayfanın hedef anahtar kelimesi; ayrı sayfa açmak
//   ana sayfayla aynı aramada yarışırdı (anahtar kelime yamyamlığı).
// - Tarabya, Ferahevler ve çevresi: ABD Eğitim Kurumları'nın Tarabya Final ve
//   Tarabya Yıldız kurumlarının bölgesi; kardeş kurumla rekabet edilmez.
//
// Ulaşım metinlerinde dakika/süre verilmez; toplu taşıma hatları değiştiği için
// hat numarası yazılmaz.

export const regions: Region[] = [
  {
    slug: 'uskumrukoy-dershane',
    name: 'Uskumruköy',
    district: 'Sarıyer',
    locative: "Uskumruköy'de",
    ablative: "Uskumruköy'den",
    metaTitle: 'Uskumruköy Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Uskumruköy dershane arayan aileler için: Kilyos Caddesi'ndeki kurumumuzda 7. sınıftan mezuna LGS ve YKS hazırlık, deneme kulübü ve birebir rehberlik.",
    h1: 'Uskumruköy Dershane: Kapınızın Önünde LGS ve YKS Hazırlığı',
    intro: [
      "Uskumruköy, kurumumuzun bulunduğu yer. Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Uskumruköy'de Kilyos Caddesi No: 238/2 adresinde öğrencilerini ağırlıyor. Bu yüzden Uskumruköy'de oturan bir öğrenci için \"dershaneye gitmek\" çoğu zaman uzun bir yolculuk değil, okul sonrası kısa bir geçiş anlamına geliyor.",
      'Okul çıkışıyla ders arasındaki sürenin kısa olması, özellikle 8. ve 12. sınıfta günün en verimli saatlerini yolda değil masada geçirmek demek. Etüt, deneme ve rehberlik görüşmelerine katılmak da kolaylaşıyor; bir dersi kaçıran öğrenci aynı hafta içinde telafi edebiliyor.',
    ],
    access: [
      "Kurum, Uskumruköy'ün ana aksı olan Kilyos Caddesi üzerinde yer alıyor. Mahallenin iç sokaklarından yürüyerek ya da kısa bir araç yolculuğuyla ulaşılabiliyor.",
      'Ayrıntılı rota için sayfadaki "Yol tarifi al" butonunu kullanabilirsiniz; Google Haritalar, bulunduğunuz noktadan kuruma en uygun yolu gösterecektir.',
    ],
    local: [
      {
        title: 'Okul sonrası boşa giden zaman yok',
        text: 'Yakınlık sayesinde öğrenci okul çıkışında eve uğrayıp dinlenebilir ve derse yine zamanında yetişebilir. Bu küçük fark, uzun sınav maratonunda yorgunluğu belirgin biçimde azaltır.',
      },
      {
        title: 'Etüt ve soru çözümüne kolay erişim',
        text: 'Kuruma yakın oturan öğrenciler ders saatleri dışındaki etüt ve soru çözüm saatlerinden daha rahat yararlanır. Takıldığı soruyu ertesi güne bırakmadan sorabilir.',
      },
      {
        title: 'Veliyle yüz yüze iletişim',
        text: 'Veli görüşmeleri ve gelişim raporu değerlendirmeleri için kuruma uğramak kolay. Rehberlik birimiyle düzenli görüşmek, öğrencinin sürecini birlikte yönetmeyi sağlar.',
      },
    ],
    faq: [
      {
        q: "Uskumruköy'de kurumunuzun tam adresi nedir?",
        a: 'Adresimiz Uskumruköy, Zekeriyaköy Mahallesi, Kilyos Caddesi No: 238/2, Sarıyer/İstanbul. Yol tarifi için sayfadaki butonu kullanabilir veya 0212 201 58 48 numarasından bize ulaşabilirsiniz.',
      },
      {
        q: 'Okul çıkışında doğrudan derse gelmek mümkün mü?',
        a: 'Ders saatleri sınıf düzeyine göre planlanır. Öğrencinin okul saatlerine uygun grubu ön görüşmede birlikte belirliyoruz.',
      },
      {
        q: 'Yakında oturan öğrenciler etütlere ayrıca katılabilir mi?',
        a: 'Etüt ve soru çözüm saatleri programın parçasıdır. Hangi günlerde yapıldığını [iletişim sayfamızdan](/tr/contact) ya da telefonla öğrenebilirsiniz.',
      },
    ],
    neighbors: ['kilyos-dershane', 'kisirkaya-dershane', 'bahcekoy-dershane', 'demircikoy-dershane'],
    focusPrograms: ['8-sinif', '12-sinif', 'deneme-kulubu'],
  },
  {
    slug: 'kilyos-dershane',
    name: 'Kilyos',
    district: 'Sarıyer',
    locative: "Kilyos'ta",
    ablative: "Kilyos'tan",
    metaTitle: 'Kilyos Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Kilyos dershane seçeneği arayan aileler için: Kilyos Caddesi üzerindeki kurumumuzda LGS, TYT-AYT ve mezun programları, haftalık deneme ve rehberlik.",
    h1: 'Kilyos Dershane Arayanlar İçin LGS ve YKS Hazırlık Programları',
    intro: [
      "Kilyos (resmî adıyla Kumköy), Karadeniz kıyısındaki plajları ve sakin yaşamıyla bilinir. Ancak yaz aylarının hareketli sahil beldesi, okul döneminde sınava hazırlanan öğrenciler için farklı bir ihtiyaç doğurur: düzenli, ulaşılabilir ve öğrenciyi yakından takip eden bir kurs.",
      "Kilyos'tan Zekeriyaköy yönüne uzanan Kilyos Caddesi, kurumumuza giden yolun ta kendisi. Zekeriyaköy Nazmi Arıkan Fen Bilimleri bu cadde üzerinde, Uskumruköy'de yer alıyor. Böylece Kilyos'taki öğrenciler, şehir merkezine inmeden LGS ve YKS hazırlığını sürdürebiliyor.",
    ],
    access: [
      "Kilyos'tan kuruma, Kilyos Caddesi üzerinden Zekeriyaköy yönüne ilerleyerek ulaşılır. Yol üzerindeki Uskumruköy'de kurumumuzu bulursunuz.",
      'Toplu taşıma hatları ve saatleri dönem dönem değişebildiği için güncel seçenekleri İETT üzerinden kontrol etmenizi öneririz. Rota için "Yol tarifi al" butonunu kullanabilirsiniz.',
    ],
    local: [
      {
        title: 'Sahil beldesinde kış dönemi planlaması',
        text: 'Okul döneminde Kilyos sakinleşir; bu da evde çalışmak için iyi bir ortam sunar. Kurumdaki dersleri evdeki sessiz çalışma saatleriyle birleştiren haftalık bir plan, bu avantajı başarıya dönüştürür.',
      },
      {
        title: 'Hava koşullarına karşı esnek telafi',
        text: 'Karadeniz kıyısında kış aylarında hava ve yol koşulları zaman zaman zorlaşabilir. Kaçırılan bir dersin konusu etüt saatlerinde ve rehber öğretmen takibiyle telafi edilir.',
      },
      {
        title: 'Üniversite kampüsüne komşu bir hedef',
        text: "Boğaziçi Üniversitesi'nin Kilyos yerleşkesi de bu bölgede yer alıyor. Üniversite hedefi somut olarak görünen öğrencilerle YKS hedefini ve puan türünü erken netleştirmek motivasyonu artırır.",
      },
    ],
    faq: [
      {
        q: "Kilyos'tan kurumunuza nasıl gelinir?",
        a: "Kilyos Caddesi üzerinden Zekeriyaköy yönüne ilerleyince Uskumruköy'de kurumumuza ulaşırsınız. Adres: Kilyos Caddesi No: 238/2. En güncel rota için sayfadaki yol tarifi butonunu kullanın.",
      },
      {
        q: 'Kötü hava nedeniyle kaçırılan dersler telafi ediliyor mu?',
        a: 'Kaçırılan konular etüt saatlerinde ve rehber öğretmenin takibiyle tamamlanır. Ayrıntıları ön görüşmede konuşabiliriz.',
      },
    ],
    neighbors: ['uskumrukoy-dershane', 'demircikoy-dershane', 'gumusdere-dershane', 'rumelifeneri-dershane'],
    focusPrograms: ['8-sinif', '11-sinif', '12-sinif'],
  },
  {
    slug: 'demircikoy-dershane',
    name: 'Demirciköy',
    district: 'Sarıyer',
    locative: "Demirciköy'de",
    ablative: "Demirciköy'den",
    metaTitle: 'Demirciköy Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Demirciköy dershane arayan aileler için Zekeriyaköy'deki kurumumuz: LGS ve YKS hazırlık, kişiye özel çalışma planı, haftalık deneme ve veli bilgilendirme.",
    h1: 'Demirciköy Dershane İhtiyacına Yakın Çözüm: LGS ve YKS Kursu',
    intro: [
      "Demirciköy, Sarıyer'in Karadeniz kıyısına yakın, ormanlarla çevrili sakin köy-mahallelerinden biri. Bu sakinlik ders çalışmak için büyük bir avantaj; ancak bölgede sınav hazırlığına yönelik seçeneklerin sınırlı olması aileleri çoğu zaman uzak merkezlere yönlendiriyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Demirciköy'deki öğrencilere şehir merkezine gitmeden, Sarıyer'in kuzeyinde kalarak LGS ve YKS hazırlığı yapma imkânı sunuyor. Küçük gruplarda bireysel takip, deneme analizi ve rehberlik aynı çatı altında.",
    ],
    access: [
      "Demirciköy'den kuruma Sarıyer'in kuzeyindeki yollarla, Kilyos Caddesi bağlantısı üzerinden ulaşılır. Kurum, Zekeriyaköy ile Kilyos arasındaki Uskumruköy'de yer alıyor.",
      'Öğrencinin geliş-gidiş planını ders saatlerine göre birlikte yapmak için ön görüşmede ulaşım durumunuzu paylaşmanız yeterli.',
    ],
    local: [
      {
        title: 'Sessiz ortamı verimli çalışmaya dönüştürmek',
        text: "Demirciköy'ün sakin yapısı evde odaklanmayı kolaylaştırır. Kurumda verilen ödev ve konu tekrarlarını haftalık bir programla eve taşımak, bu ortamın değerini artırır.",
      },
      {
        title: 'Haftada daha az ama daha verimli geliş',
        text: 'Uzakta oturan öğrenciler için ders günlerini toplu planlamak önemli. Aynı gün ders, etüt ve deneme analizini birleştiren bir düzen, yol yükünü azaltır.',
      },
      {
        title: 'Uzaktan takip ve veli raporları',
        text: 'Velilerin her hafta kuruma gelmesi gerekmez. Deneme sonuçları ve gelişim raporları düzenli olarak paylaşılır, gerektiğinde telefonla görüşme planlanır.',
      },
    ],
    faq: [
      {
        q: 'Demirciköy gibi uzak bir yerden düzenli gelmek zor olmaz mı?',
        a: 'Ders günlerini mümkün olduğunca toplu planlıyor, aynı gün içinde ders, etüt ve deneme analizini birleştiriyoruz. Böylece haftalık geliş sayısı azalır.',
      },
      {
        q: "Velilerin süreci takip etmesi için kuruma sık gelmesi gerekir mi?",
        a: 'Hayır. Deneme sonuçları ve gelişim raporları düzenli paylaşılır; [rehberlik birimimiz](/tr/rehberlik) gerektiğinde telefonla görüşme planlar.',
      },
    ],
    neighbors: ['kilyos-dershane', 'gumusdere-dershane', 'kisirkaya-dershane', 'uskumrukoy-dershane'],
    focusPrograms: ['7-sinif', '8-sinif', '12-sinif'],
  },
  {
    slug: 'gumusdere-dershane',
    name: 'Gümüşdere',
    district: 'Sarıyer',
    locative: "Gümüşdere'de",
    ablative: "Gümüşdere'den",
    metaTitle: 'Gümüşdere Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Gümüşdere dershane arayan öğrenciler için Zekeriyaköy'deki kurumumuz: LGS, TYT-AYT ve mezun programları, deneme kulübü ve birebir rehberlik desteği.",
    h1: 'Gümüşdere Dershane Seçeneği: Sarıyer’in Kuzeyinde LGS ve YKS',
    intro: [
      "Gümüşdere, Sarıyer'in Karadeniz'e bakan kuzey kesiminde, doğayla iç içe bir mahalle. Burada büyüyen öğrenciler için sınav yılları, hem okul hem kurs için yol planlamasının da önem kazandığı bir dönem.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Gümüşdere'ye en yakın seçeneklerden biri olarak Sarıyer'in kuzeyinde, Uskumruköy'de hizmet veriyor. 7. sınıftan mezun öğrencilere kadar her seviyeye uygun programlarımızla öğrencinin hedefine göre bir yol haritası çiziyoruz.",
    ],
    access: [
      "Gümüşdere'den kuruma Sarıyer'in kuzey yolları ve Kilyos Caddesi bağlantısı üzerinden ulaşılır. Kurum, Kilyos Caddesi No: 238/2 adresinde.",
      'Rota için "Yol tarifi al" butonunu kullanabilir, ulaşım konusundaki sorularınızı ön görüşmede bize iletebilirsiniz.',
    ],
    local: [
      {
        title: 'Lise seçiminde geniş düşünmek',
        text: "Sarıyer'in kuzeyinde oturan aileler için LGS tercihi, okulun konumu ve ulaşım koşullarıyla birlikte değerlendirilmelidir. Rehberlik görüşmelerinde puan kadar ulaşılabilirliği de konuşuyoruz.",
      },
      {
        title: 'Deneme kulübüyle sınav alışkanlığı',
        text: 'Gerçek sınav koşullarına alışmak, özellikle kalabalık sınav salonlarından uzak büyüyen öğrenciler için önemlidir. Haftalık denemeler bu deneyimi düzenli hale getirir.',
      },
      {
        title: 'Uzun yol için akıllı ders planı',
        text: 'Yol süresini hesaba katan bir haftalık program, ders ve dinlenme dengesini korur. Rehber öğretmen bu planı öğrenciyle birlikte hazırlar.',
      },
    ],
    faq: [
      {
        q: 'Gümüşdere’den gelen öğrenciler için ders saatleri ayarlanabiliyor mu?',
        a: 'Grupların saatleri sınıf düzeyine göre belirlenir. Ulaşım durumunuzu ön görüşmede paylaşırsanız size en uygun grubu birlikte seçeriz.',
      },
      {
        q: 'LGS tercihinde okulun uzaklığını da konuşuyor musunuz?',
        a: 'Evet. Tercih danışmanlığında puan ve yüzdelik dilim kadar ulaşım koşullarını da değerlendiriyoruz. Ayrıntılar için [LGS tercih rehberimize](/tr/blog/lgs-tercih-rehberi) göz atabilirsiniz.',
      },
    ],
    neighbors: ['demircikoy-dershane', 'kilyos-dershane', 'kisirkaya-dershane', 'gokturk-dershane'],
    focusPrograms: ['8-sinif', 'deneme-kulubu', 'mezun'],
  },
  {
    slug: 'rumelifeneri-dershane',
    name: 'Rumelifeneri',
    district: 'Sarıyer',
    locative: "Rumelifeneri'nde",
    ablative: "Rumelifeneri'nden",
    metaTitle: 'Rumelifeneri Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      'Rumelifeneri dershane arayan aileler için: Sarıyer’in kuzeyindeki kurumumuzda LGS ve YKS hazırlık, haftalık deneme, net analizi ve birebir rehberlik.',
    h1: 'Rumelifeneri Dershane Arayanlar İçin LGS ve YKS Hazırlığı',
    intro: [
      "Rumelifeneri, İstanbul Boğazı'nın Karadeniz'e açıldığı noktada, tarihi deniz feneri ve balıkçı barınağıyla bilinen bir mahalle. Şehrin en kuzey uçlarından birinde yaşamak, sınav hazırlığında ulaşımı ve zamanı iyi planlamayı gerektiriyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Rumelifeneri'ndeki öğrencilere Sarıyer'in kuzeyinde kalarak LGS ve YKS'ye hazırlanma imkânı sunuyor. Programlarımız düzenli deneme, net analizi ve rehberlik görüşmeleriyle öğrencinin gelişimini adım adım izliyor.",
    ],
    access: [
      "Rumelifeneri'nden kuruma Sarıyer'in kuzey yolları üzerinden, Zekeriyaköy yönüne ilerleyerek ulaşılır. Kurum, Zekeriyaköy ile Kilyos arasındaki Uskumruköy'de, Kilyos Caddesi üzerinde.",
      'En uygun güzergâh için sayfadaki "Yol tarifi al" butonunu kullanabilirsiniz.',
    ],
    local: [
      {
        title: 'Uzak mesafe, planlı hafta',
        text: 'Şehrin kuzey ucunda yaşayan öğrenciler için ders günlerini toplu planlamak ve evde çalışma saatlerini sabitlemek çok önemli. Haftalık programı rehber öğretmenle birlikte oluşturuyoruz.',
      },
      {
        title: 'Deneme sonrası birebir analiz',
        text: 'Kuruma her gelişin en verimli hale gelmesi için deneme sonrası analizleri ders günleriyle aynı güne denk getiriyoruz. Öğrenci yanlışlarını aynı gün öğretmeniyle inceliyor.',
      },
      {
        title: 'Motivasyonu yüksek tutmak',
        text: 'Uzun bir hazırlık sürecinde motivasyon dalgalanabilir. Rehberlik birimimizin düzenli görüşmeleri, öğrencinin hedefini canlı tutmasına yardımcı olur.',
      },
    ],
    faq: [
      {
        q: "Rumelifeneri'nden haftada kaç gün gelmek gerekir?",
        a: 'Bu, seçilen programa göre değişir; örneğin 8. sınıf programı haftada 14, 12. sınıf programı haftada 18 ders saatidir. Ders günlerini ön görüşmede birlikte planlıyoruz.',
      },
      {
        q: 'Deneme sınavlarına her hafta gelmek zorunlu mu?',
        a: '[Deneme Kulübü](/tr/services/deneme-kulubu) düzenli katılımla en çok verimi verir. Gelemediğiniz haftalar için rehber öğretmeninizle alternatif bir plan yapılabilir.',
      },
    ],
    neighbors: ['rumelikavagi-dershane', 'kilyos-dershane', 'uskumrukoy-dershane'],
    focusPrograms: ['8-sinif', '12-sinif', 'deneme-kulubu'],
  },
  {
    slug: 'rumelikavagi-dershane',
    name: 'Rumelikavağı',
    district: 'Sarıyer',
    locative: "Rumelikavağı'nda",
    ablative: "Rumelikavağı'ndan",
    metaTitle: 'Rumelikavağı Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Rumelikavağı dershane arayan öğrenciler için Zekeriyaköy'deki kurumumuz: 7. sınıftan mezuna LGS ve YKS programları, deneme kulübü ve rehberlik desteği.",
    h1: 'Rumelikavağı Dershane Seçeneği: LGS ve YKS Hazırlık Kursu',
    intro: [
      "Rumelikavağı, Boğaz kıyısında iskelesi ve balıkçılarıyla bilinen, Sarıyer'in kuzeyindeki sahil mahallelerinden biri. Mahallede yaşayan öğrenciler için sınav hazırlığı çoğu zaman \"merkeze mi inmeli, yakında mı kalmalı\" sorusuyla başlıyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Rumelikavağı'na kıyı yolunun trafiğine girmeden ulaşılabilecek, Sarıyer'in kuzeyindeki bir seçenek. 7. sınıftan mezun öğrencilere kadar tüm seviyelere yönelik programlarımızla hizmet veriyoruz.",
    ],
    access: [
      "Rumelikavağı'ndan kuruma Sarıyer'in iç kesimlerine uzanan yollarla, Zekeriyaköy yönüne çıkarak ulaşılır. Kurum Uskumruköy'de, Kilyos Caddesi üzerindedir.",
      'Toplu taşıma seçenekleri için güncel İETT bilgilerini kontrol etmenizi, rota için "Yol tarifi al" butonunu kullanmanızı öneririz.',
    ],
    local: [
      {
        title: 'Kıyı trafiğinden uzak bir rota',
        text: "Boğaz kıyısındaki yoğun saatler yerine Sarıyer'in kuzeyine yönelen bir güzergâh, okul çıkışı derse yetişmeyi kolaylaştırabilir. Ders saatlerini bu güzergâha göre planlıyoruz.",
      },
      {
        title: 'Ortaokuldan liseye kesintisiz takip',
        text: '7. sınıfta başlayan bir öğrenciyi LGS sürecinde, ardından lise yıllarında ve YKS hazırlığında aynı rehberlik anlayışıyla takip edebiliyoruz.',
      },
      {
        title: 'Sınav kaygısına karşı erken destek',
        text: 'Sınav yaklaştıkça artan kaygıyı erken fark etmek önemlidir. Rehberlik görüşmeleri ve düzenli denemeler, öğrencinin sınava alışmasını sağlar.',
      },
    ],
    faq: [
      {
        q: "Rumelikavağı'ndan kurumunuza ulaşım kolay mı?",
        a: "Kurum Sarıyer'in kuzeyinde, Zekeriyaköy-Kilyos aksında yer alıyor. En uygun rota için sayfadaki yol tarifi butonunu kullanabilir, sorularınızı 0212 201 58 48 numarasından iletebilirsiniz.",
      },
      {
        q: '7. sınıftan başlayan öğrenci liseye geçince de devam edebilir mi?',
        a: 'Evet. [7. sınıf](/tr/services/7-sinif) ve [8. sınıf](/tr/services/8-sinif) programlarından sonra lise ve YKS programlarımızla süreci aynı kurumda sürdürebilir.',
      },
    ],
    neighbors: ['rumelifeneri-dershane', 'bahcekoy-dershane', 'uskumrukoy-dershane'],
    focusPrograms: ['7-sinif', '8-sinif', '10-sinif'],
  },
  {
    slug: 'bahcekoy-dershane',
    name: 'Bahçeköy',
    district: 'Sarıyer',
    locative: "Bahçeköy'de",
    ablative: "Bahçeköy'den",
    metaTitle: 'Bahçeköy Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Bahçeköy dershane arayan aileler için Zekeriyaköy'deki kurumumuz: LGS ve YKS hazırlık, 10. ve 11. sınıf programları, deneme analizi ve rehberlik.",
    h1: 'Bahçeköy Dershane Arayanlara: Yakında LGS ve YKS Hazırlığı',
    intro: [
      "Bahçeköy, Belgrad Ormanı'nın girişinde yer alan ve orman fakültesi yerleşkesiyle de bilinen bir Sarıyer mahallesi. Doğaya yakın bu yaşam alanında büyüyen öğrenciler için düzenli ve yakın bir sınav hazırlık kurumu, şehir merkezine bağımlılığı azaltıyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Bahçeköy'e komşu Zekeriyaköy'de, Uskumruköy'deki binasında LGS ve YKS hazırlığı sunuyor. Özellikle lise yıllarını erken değerlendirmek isteyen öğrenciler için 10. ve 11. sınıf programlarımız güçlü bir temel oluşturuyor.",
    ],
    access: [
      "Bahçeköy'den kuruma Sarıyer'in kuzey kesimindeki yollarla Zekeriyaköy yönüne ilerleyerek ulaşılır. Kurum Kilyos Caddesi No: 238/2 adresindedir.",
      'Rota bilgisi için "Yol tarifi al" butonunu kullanabilirsiniz.',
    ],
    local: [
      {
        title: 'Lise yıllarını erken değerlendirmek',
        text: "YKS'de fark çoğu zaman 10. ve 11. sınıfta atılan temelle oluşur. Bahçeköy'deki lise öğrencileri için bu yıllarda TYT temelini sağlamlaştıran programlar sunuyoruz.",
      },
      {
        title: 'Alan seçiminde rehberlik',
        text: 'Sayısal, eşit ağırlık veya sözel alan seçimi, öğrencinin ilgisi ve güçlü yönleriyle birlikte değerlendirilmelidir. Rehberlik birimimiz bu kararda öğrenci ve veliyle birlikte çalışır.',
      },
      {
        title: 'Doğayla iç içe bir yaşamda düzenli rutin',
        text: 'Açık havada vakit geçirmek dinlenmenin önemli bir parçası. Haftalık programda çalışma ve dinlenme saatlerini dengelemek, uzun soluklu hazırlıkta tükenmişliği önler.',
      },
    ],
    faq: [
      {
        q: '10. sınıfta kursa başlamak erken mi?',
        a: 'Hayır. [10. sınıf programımız](/tr/services/10-sinif) TYT temelini ve alan derslerini güçlendirir; 11. ve 12. sınıfta yük önemli ölçüde hafifler.',
      },
      {
        q: 'Alan seçimi konusunda destek veriyor musunuz?',
        a: 'Evet. [Rehberlik](/tr/rehberlik) görüşmelerinde öğrencinin ilgi ve başarı durumuna göre alan seçimini birlikte değerlendiriyoruz.',
      },
    ],
    neighbors: ['kisirkaya-dershane', 'kemerburgaz-dershane', 'uskumrukoy-dershane', 'rumelikavagi-dershane'],
    focusPrograms: ['10-sinif', '11-sinif', '8-sinif'],
  },
  {
    slug: 'kisirkaya-dershane',
    name: 'Kısırkaya',
    district: 'Sarıyer',
    locative: "Kısırkaya'da",
    ablative: "Kısırkaya'dan",
    metaTitle: 'Kısırkaya Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Kısırkaya dershane arayan aileler için komşu Zekeriyaköy'deki kurumumuz: LGS ve YKS hazırlık, açık lise desteği, haftalık deneme ve veli raporları.",
    h1: 'Kısırkaya Dershane İhtiyacı İçin Komşu Zekeriyaköy’de Kurs',
    intro: [
      "Kısırkaya, Zekeriyaköy'e komşu, Sarıyer'in kırsal dokusunu koruyan mahallelerinden biri. Geniş arazileri ve sakin yaşamıyla bilinen bu bölgede, sınav hazırlığı için en yakın seçenekler genellikle Zekeriyaköy çevresinde bulunuyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Kısırkaya'daki öğrencilere komşu mahallede, Uskumruköy'de hizmet veriyor. LGS ve YKS programlarının yanı sıra açık lise öğrencilerine yönelik destek programımızla farklı eğitim yollarındaki öğrencilere de ulaşıyoruz.",
    ],
    access: [
      "Kısırkaya'dan kuruma Zekeriyaköy yönündeki bağlantı yollarıyla ulaşılır. Kurum, Zekeriyaköy ile Kilyos arasındaki Uskumruköy'de, Kilyos Caddesi üzerindedir.",
      'Güzergâh için "Yol tarifi al" butonunu kullanabilirsiniz.',
    ],
    local: [
      {
        title: 'Komşu mahallede güvenilir bir adres',
        text: 'Yakın mesafe, velilerin kurumla yüz yüze iletişimini kolaylaştırır. Ön görüşme, deneme dersi ve veli toplantıları için uzun yol gerekmez.',
      },
      {
        title: 'Açık lise öğrencilerine destek',
        text: 'Örgün eğitim dışında okuyan öğrenciler için açık lise sınavları ile YKS hazırlığını birlikte yürüten esnek bir program sunuyoruz.',
      },
      {
        title: 'Kişiye özel çalışma takvimi',
        text: "Her öğrencinin okul, aile ve ulaşım düzeni farklıdır. Rehber öğretmen, öğrencinin haftasını bu koşullara göre gerçekçi bir takvime dönüştürür.",
      },
    ],
    faq: [
      {
        q: 'Açık lisede okuyan öğrenci de kursa katılabilir mi?',
        a: 'Evet. [Açık Lise programımız](/tr/services/acik-lise) açık lise dönem sınavlarına ve YKS hazırlığına birlikte destek verir.',
      },
      {
        q: 'Kayıttan önce kurumu görmek mümkün mü?',
        a: 'Elbette. Ön görüşme için randevu alarak kurumumuzu ziyaret edebilir, programlar hakkında bilgi alabilirsiniz.',
      },
    ],
    neighbors: ['uskumrukoy-dershane', 'bahcekoy-dershane', 'gokturk-dershane', 'demircikoy-dershane'],
    focusPrograms: ['acik-lise', '8-sinif', '12-sinif'],
  },
  {
    slug: 'gokturk-dershane',
    name: 'Göktürk',
    district: 'Eyüpsultan',
    locative: "Göktürk'te",
    ablative: "Göktürk'ten",
    metaTitle: 'Göktürk Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Göktürk dershane arayan aileler için Zekeriyaköy'deki kurumumuz: LGS, TYT-AYT, mezun programı, haftalık deneme ve birebir rehberlik ile hedef odaklı hazırlık.",
    h1: 'Göktürk Dershane Arayanlar İçin LGS ve YKS Hazırlık Kursu',
    intro: [
      "Göktürk, Eyüpsultan ilçesinde, Belgrad Ormanı'nın kenarında site yaşamıyla öne çıkan bir semt. Burada yaşayan aileler, çocuklarının sınav hazırlığı için çoğu zaman yoğun şehir merkezleri yerine kuzeydeki daha sakin seçenekleri değerlendiriyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Göktürk'e komşu Sarıyer'in kuzeyinde, Zekeriyaköy-Uskumruköy aksında hizmet veriyor. LGS'den YKS'ye, mezun programından deneme kulübüne kadar farklı ihtiyaçlara yönelik programlarımızla Göktürk'teki öğrencilere de kapımız açık.",
    ],
    access: [
      "Göktürk'ten kuruma, Kemerburgaz ve Sarıyer'in kuzey bağlantı yolları üzerinden Zekeriyaköy yönüne ilerleyerek ulaşılır. Kurum Kilyos Caddesi No: 238/2 adresindedir.",
      'Bulunduğunuz siteden en uygun güzergâhı görmek için "Yol tarifi al" butonunu kullanabilirsiniz.',
    ],
    local: [
      {
        title: 'Merkez trafiği yerine kuzey rotası',
        text: "Göktürk'ten şehir merkezine inmek yerine kuzeydeki bir kuruma yönelmek, yoğun saatlerde trafikte geçen zamanı azaltabilir. Ders saatlerini ulaşım koşullarına göre planlıyoruz.",
      },
      {
        title: 'Hedef liseye ve üniversiteye net bir yol haritası',
        text: 'Hedefi yüksek öğrenciler için düzenli deneme, konu bazlı net analizi ve rehberlik görüşmeleri bir araya geldiğinde ilerleme ölçülebilir hale gelir.',
      },
      {
        title: 'Mezun öğrenciler için esnek program',
        text: 'Bir yılını yeniden YKS hazırlığına ayıran mezun öğrenciler için önceki sınav sonucunu analiz eden, kişiye özel ve esnek bir program sunuyoruz.',
      },
    ],
    faq: [
      {
        q: "Göktürk'ten Zekeriyaköy'deki kurumunuza gelmek mantıklı mı?",
        a: "Göktürk, Sarıyer'in kuzeyine komşudur. Merkez trafiğine girmeden kuzey bağlantılarıyla ulaşılabildiği için birçok aile için pratik bir seçenektir. Rota için sayfadaki yol tarifi butonunu kullanabilirsiniz.",
      },
      {
        q: 'Mezun öğrenciler için programınız var mı?',
        a: 'Evet. [Mezun YKS programımız](/tr/services/mezun) önceki sınav sonucunun analizi, kişiye özel plan ve birebir ders imkânı içerir.',
      },
      {
        q: 'Deneme sınavlarına dışarıdan katılmak mümkün mü?',
        a: '[Deneme Kulübü](/tr/services/deneme-kulubu) tüm sınıf düzeylerine açıktır. Katılım koşulları için bizimle iletişime geçebilirsiniz.',
      },
    ],
    neighbors: ['kemerburgaz-dershane', 'kisirkaya-dershane', 'bahcekoy-dershane', 'gumusdere-dershane'],
    focusPrograms: ['8-sinif', '12-sinif', 'mezun'],
  },
  {
    slug: 'kemerburgaz-dershane',
    name: 'Kemerburgaz',
    district: 'Eyüpsultan',
    locative: "Kemerburgaz'da",
    ablative: "Kemerburgaz'dan",
    metaTitle: 'Kemerburgaz Dershane | LGS ve YKS Kursu – Nazmi Arıkan',
    description:
      "Kemerburgaz dershane arayan öğrenciler için Zekeriyaköy'deki kurumumuz: LGS ve YKS hazırlık, 11. ve 12. sınıf programları, deneme kulübü ve rehberlik.",
    h1: 'Kemerburgaz Dershane Seçeneği: Kuzeyde LGS ve YKS Hazırlığı',
    intro: [
      "Kemerburgaz, adını bölgedeki tarihi su kemerlerinden alan ve kent ormanıyla bilinen bir Eyüpsultan semti. Son yıllarda gelişen konut alanlarıyla birlikte, bölgedeki ailelerin kaliteli ve ulaşılabilir eğitim desteği arayışı da artıyor.",
      "Zekeriyaköy Nazmi Arıkan Fen Bilimleri, Kemerburgaz'a kuzeyden komşu Sarıyer'de, Uskumruköy'de hizmet veriyor. Özellikle YKS'nin belirleyici yılları olan 11. ve 12. sınıfta yoğun ve planlı bir hazırlık sunuyoruz.",
    ],
    access: [
      "Kemerburgaz'dan kuruma, Göktürk ve Sarıyer'in kuzey bağlantı yolları üzerinden Zekeriyaköy yönüne ilerleyerek ulaşılır. Kurum Uskumruköy'de, Kilyos Caddesi üzerindedir.",
      'En uygun rota için "Yol tarifi al" butonunu kullanabilirsiniz.',
    ],
    local: [
      {
        title: 'YKS’nin belirleyici yıllarına odak',
        text: '11. sınıfta TYT ve AYT konularını sırasıyla işlemek, 12. sınıfta ise yoğun deneme ve tekrarla ilerlemek, hazırlığı yönetilebilir kılar.',
      },
      {
        title: 'Haftada iki tam deneme ile ritim',
        text: '12. sınıf programımızda haftada iki tam YKS denemesi ve ardından detaylı net analizi yapılır. Öğrenci hangi konuda ne kadar ilerlediğini somut olarak görür.',
      },
      {
        title: 'Tercih döneminde yanınızdayız',
        text: 'Sınav sonrası üniversite ve bölüm tercihinde puan, sıralama ve öğrencinin ilgileri birlikte değerlendirilir; tercih listesi rehberlik birimiyle hazırlanır.',
      },
    ],
    faq: [
      {
        q: '11. sınıfta kursa başlamak için geç mi?',
        a: 'Hayır. [11. sınıf programımız](/tr/services/11-sinif) TYT ve AYT konularını planlı biçimde işler; bu yıl iyi değerlendirildiğinde 12. sınıf çok daha verimli geçer.',
      },
      {
        q: '12. sınıfta kaç deneme yapılıyor?',
        a: '[12. sınıf programımızda](/tr/services/12-sinif) haftada iki tam YKS denemesi ve ardından net analizi yapılır.',
      },
    ],
    neighbors: ['gokturk-dershane', 'bahcekoy-dershane', 'kisirkaya-dershane'],
    focusPrograms: ['11-sinif', '12-sinif', 'deneme-kulubu'],
  },
];

export function getRegion(slug: string): Region | undefined {
  return regions.find((r) => r.slug === slug);
}
