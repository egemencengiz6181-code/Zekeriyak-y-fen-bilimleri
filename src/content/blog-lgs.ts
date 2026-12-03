import type { BlogPost } from './types';

export const lgsPosts: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────
  // 1) LGS hazırlık
  // ─────────────────────────────────────────────────────────────
  {
    slug: "lgs-hazirlik-rehberi",
    title: "LGS Hazırlık Rehberi: 8. Sınıfta Adım Adım Çalışma Planı",
    metaTitle: "LGS Hazırlık Rehberi: Adım Adım Çalışma Planı | Zekeriyaköy",
    description:
      "LGS hazırlık sürecini sınav yapısı, ders ders öncelikler, deneme takvimi ve net analiziyle anlatan rehber. 8. sınıf öğrencileri ve veliler için pratik bir plan.",
    keyword: "LGS hazırlık",
    category: "LGS",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "LGS hazırlık sürecinde neye, ne zaman ve ne kadar çalışılmalı? Sınavın yapısından deneme takvimine kadar 8. sınıf için uygulanabilir bir yol haritası.",
    blocks: [
      {
        type: "p",
        text: "LGS hazırlık süreci, 8. sınıf öğrencisinin ilk kez gerçek anlamda uzun soluklu bir sınava odaklandığı dönemdir. Bu süreçte başarıyı belirleyen şey, tek tek çok saat çalışmaktan çok; sınavın yapısını tanımak, öncelikleri doğru belirlemek ve düzenli bir tekrar–deneme döngüsü kurmaktır. Bu rehberde hem öğrencilerin hem de velilerin sık sorduğu sorulara, sahada işe yarayan yöntemlerle yanıt veriyoruz.",
      },
      { type: "h2", text: "LGS'nin Yapısı: Önce Sınavı Tanıyın" },
      {
        type: "p",
        text: "LGS iki oturumdan oluşur ve toplam **90 soru** içerir. Sözel oturumda 75 dakikada 50 soru, sayısal oturumda ise 80 dakikada 40 soru çözülür. Her derste 3 yanlış 1 doğruyu götürür; bu nedenle emin olunmayan soruda rastgele işaretleme yapmak çoğu zaman net kaybettirir.",
      },
      {
        type: "table",
        caption: "LGS oturumları, soru sayıları ve katsayılar",
        head: ["Oturum", "Ders", "Soru sayısı", "Katsayı"],
        rows: [
          ["Sözel (75 dk)", "Türkçe", "20", "4"],
          ["Sözel (75 dk)", "T.C. İnkılap Tarihi ve Atatürkçülük", "10", "1"],
          ["Sözel (75 dk)", "Din Kültürü ve Ahlak Bilgisi", "10", "1"],
          ["Sözel (75 dk)", "Yabancı Dil", "10", "1"],
          ["Sayısal (80 dk)", "Matematik", "20", "4"],
          ["Sayısal (80 dk)", "Fen Bilimleri", "20", "4"],
        ],
      },
      {
        type: "p",
        text: "Tablodan çıkan en önemli sonuç şudur: Türkçe, Matematik ve Fen Bilimleri katsayısı 4 olduğu için puana en büyük etkiyi bu üç ders yapar. Ancak katsayısı 1 olan derslerde kolay alınabilecek netler de sıralamada fark yaratır; bu dersleri ihmal etmek yerine kısa ama düzenli tekrarlarla sağlam tutmak gerekir. Netlerin puana nasıl yansıdığını merak ediyorsanız [LGS puan hesaplama rehberimize](/tr/blog/lgs-puan-hesaplama) göz atabilirsiniz.",
      },
      { type: "h2", text: "LGS Hazırlık Sürecini Dönemlere Ayırın" },
      {
        type: "p",
        text: "Bir yıllık hazırlığı tek parça düşünmek öğrenciyi yorar. Süreci üç döneme ayırmak hem motivasyonu korur hem de neyin ne zaman yapılacağını netleştirir.",
      },
      { type: "h3", text: "1. Dönem: Konu öğrenimi ve temel sağlamlaştırma" },
      {
        type: "p",
        text: "Okul müfredatıyla paralel ilerlenir. Her konu bitiminde o konuya ait yeni nesil sorular çözülür. Bu dönemde amaç hız değil, anlamaktır. 7. sınıf konularında eksik varsa (özellikle matematikte cebirsel ifadeler, fende kuvvet ve madde konuları) bu eksikler erken kapatılmalıdır. Temeli erken atmak isteyen ailelerin [7. sınıf programımızı](/tr/services/7-sinif) incelemesini öneririz.",
      },
      { type: "h3", text: "2. Dönem: Pekiştirme ve düzenli deneme" },
      {
        type: "p",
        text: "Konuların büyük kısmı tamamlandıktan sonra haftalık deneme düzenine geçilir. Her denemenin ardından yanlış ve boş bırakılan sorular tek tek incelenir; hatanın kaynağı (bilgi eksikliği, dikkat hatası, süre yetmemesi) not edilir. Asıl gelişme, deneme çözmekten çok bu analiz aşamasında yaşanır.",
      },
      { type: "h3", text: "3. Dönem: Genel tekrar ve sınav provası" },
      {
        type: "p",
        text: "Son dönemde yeni konu öğrenmek yerine zayıf kalan kazanımlar tekrar edilir. Denemeler gerçek sınav saatinde ve süresinde çözülerek vücut saati sınav gününe alıştırılır. Uyku ve beslenme düzeni bu dönemde en az ders kadar önemlidir.",
      },
      {
        type: "cta",
        title: "LGS sürecini birlikte planlayalım",
        text: "Öğrencinizin mevcut seviyesini ve hedefini birlikte değerlendirip ona özel bir hazırlık yol haritası çıkaralım.",
        label: "Ücretsiz Ön Görüşme Al",
      },
      { type: "h2", text: "Ders Ders LGS Hazırlık Önerileri" },
      {
        type: "ul",
        items: [
          "**Türkçe:** Her gün paragraf sorusu çözmek ve düzenli kitap okumak okuma hızını ve anlama becerisini birlikte geliştirir. Sözel mantık ve görsel yorumlama sorularına ayrıca zaman ayırın.",
          "**Matematik:** Yeni nesil sorular uzun metinlerle gelir; önce soruyu sadeleştirip verilenleri yazma alışkanlığı kazanın. Çarpanlar–katlar, üslü ve kareköklü ifadeler sağlam olmadan ilerlemek zordur.",
          "**Fen Bilimleri:** Deney ve grafik yorumlama soruları ağırlıktadır. Konuyu ezberlemek yerine neden–sonuç ilişkisini kavramak, tablo ve grafik okumayı pratik etmek gerekir.",
          "**İnkılap Tarihi ve Din Kültürü:** Kronoloji ve kavram tabloları hazırlamak, kısa ama sık tekrarlarla bilgiyi kalıcı hale getirir.",
          "**Yabancı Dil:** Kelime bilgisi ve diyalog tamamlama sorularında düzenli tekrar belirleyicidir; her gün kısa bir kelime çalışması yeterli olabilir.",
        ],
      },
      { type: "h2", text: "Deneme ve Net Analizi Nasıl Yapılır?" },
      {
        type: "ol",
        items: [
          "Denemeyi gerçek sınav süresinde, kesintisiz çözün.",
          "Sonuçları ders ders kaydedin; doğru, yanlış ve boş sayılarını ayrı tutun.",
          "Her yanlışı \"bilmiyordum\", \"dikkatsizlik\" veya \"süre yetmedi\" olarak etiketleyin.",
          "Bir sonraki haftanın çalışma planını bu etiketlere göre güncelleyin.",
          "Netleri tek bir denemeye göre değil, birkaç denemenin eğilimine göre değerlendirin.",
        ],
      },
      {
        type: "p",
        text: "Deneme sonuçlarında dalgalanma olması doğaldır. Bir hafta yüksek, bir hafta düşük gelen netler öğrenciyi paniğe sürüklememelidir; önemli olan, birkaç haftalık ortalamanın yukarı doğru gitmesidir. Bu yüzden sonuçları bir defterde ya da basit bir tabloda takip etmek, gelişimi somut olarak görmeyi kolaylaştırır.",
      },
      {
        type: "p",
        text: "Düzenli deneme ortamı arayan öğrenciler için [Deneme Kulübü](/tr/services/deneme-kulubu) haftalık LGS formatında denemeler, net analizi ve grup değerlendirmesi sunar. Haftanın nasıl bölüneceği konusunda ise [haftalık ders çalışma programı](/tr/blog/haftalik-ders-calisma-programi) yazımızdaki örnek tablodan yararlanabilirsiniz.",
      },
      { type: "h2", text: "Velilere Düşen Rol" },
      {
        type: "p",
        text: "Veli desteği, sürekli net sormaktan çok öğrencinin çalışabileceği sakin bir ortam sağlamak ve süreci birlikte planlamaktır. Kötü geçen bir denemeyi felaket gibi değil, öğrenme fırsatı gibi ele almak öğrencinin özgüvenini korur. Kaygının arttığını fark ettiğinizde [sınav kaygısı ile başa çıkma](/tr/blog/sinav-kaygisi-ile-basa-cikma) yazımızdaki önerilere başvurabilir, gerekirse [rehberlik servisimizle](/tr/rehberlik) görüşebilirsiniz.",
      },
      { type: "h2", text: "Zekeriyaköy'de LGS'ye Hazırlık" },
      {
        type: "p",
        text: "Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nde [8. sınıf LGS programı](/tr/services/8-sinif) haftada 14 ders saati olarak planlanır ve Apotemi yayınlarıyla yürütülür. Programa haftalık LGS formatında deneme, net analizi ile sınav kaygısı ve zaman yönetimi desteği eşlik eder. Amaç, öğrencinin yalnızca konuları bitirmesi değil, sınav gününe hazır ve dengeli bir şekilde gelmesidir.",
      },
    ],
    faq: [
      {
        q: "LGS hazırlığına ne zaman başlamak gerekir?",
        a: "En verimli başlangıç, 8. sınıfın başında düzenli bir plan kurmaktır. 7. sınıfta temel eksikleri kapatmak ise 8. sınıftaki yükü belirgin şekilde hafifletir.",
      },
      {
        q: "LGS için günde kaç saat çalışılmalı?",
        a: "Tek bir doğru süre yoktur; okul sonrası düzenli ve odaklı 2-3 saatlik çalışma çoğu öğrenci için sürdürülebilir bir başlangıçtır. Önemli olan sürenin değil, sürekliliğin ve deneme sonrası analizin korunmasıdır.",
      },
      {
        q: "Haftada kaç deneme çözülmeli?",
        a: "Konu öğrenimi sürerken haftada bir genel deneme çoğu öğrenci için yeterlidir. Asıl fark, her denemeden sonra yapılan yanlış analizinde ortaya çıkar.",
      },
    ],
    relatedPrograms: ["8-sinif", "7-sinif", "deneme-kulubu"],
    relatedPosts: ["lgs-puan-hesaplama", "lgs-tercih-rehberi", "haftalik-ders-calisma-programi"],
  },

  // ─────────────────────────────────────────────────────────────
  // 2) LGS puan hesaplama
  // ─────────────────────────────────────────────────────────────
  {
    slug: "lgs-puan-hesaplama",
    title: "LGS Puan Hesaplama: Net ve Ağırlıklı Net Nasıl Bulunur?",
    metaTitle: "LGS Puan Hesaplama: Net ve Ağırlıklı Net Nasıl Bulunur?",
    description:
      "LGS puan hesaplama nasıl yapılır? Net hesabı, katsayılar ve ağırlıklı net örnek tabloyla anlatıldı; resmi puanın neden yalnızca MEB'den geldiğini öğrenin.",
    keyword: "LGS puan hesaplama",
    category: "LGS",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "Netinizi ve ağırlıklı netinizi nasıl hesaplayacağınızı örnek bir tabloyla anlattık. Bu hesabın neden yalnızca bir tahmin olduğunu da açıklıyoruz.",
    blocks: [
      {
        type: "p",
        text: "LGS puan hesaplama, deneme sonuçlarını değerlendiren her öğrenci ve velinin merak ettiği bir konudur. Ancak işin başında önemli bir gerçeği bilmek gerekir: Netlerinizi doğru hesaplayabilir, ağırlıklı netinizi bulabilir ve bundan yola çıkarak puanınız hakkında fikir edinebilirsiniz; fakat resmi LGS puanını yalnızca Milli Eğitim Bakanlığı (MEB) belirler. Bu yazıda neyin hesaplanabildiğini, neyin hesaplanamadığını adım adım açıklıyoruz.",
      },
      { type: "h2", text: "LGS'de Net Nasıl Hesaplanır?" },
      {
        type: "p",
        text: "LGS'de her ders için net ayrı hesaplanır ve **3 yanlış 1 doğruyu götürür**. Formül şöyledir: Net = Doğru sayısı − (Yanlış sayısı ÷ 3). Boş bırakılan sorular neti etkilemez. Örneğin Matematik'te 15 doğru ve 3 yanlışı olan bir öğrencinin neti 15 − 1 = 14 olur.",
      },
      {
        type: "ul",
        items: [
          "Sözel oturum: 50 soru, 75 dakika (Türkçe 20, İnkılap Tarihi 10, Din Kültürü 10, Yabancı Dil 10).",
          "Sayısal oturum: 40 soru, 80 dakika (Matematik 20, Fen Bilimleri 20).",
          "Toplam soru sayısı 90'dır; her dersin neti kendi içinde hesaplanır.",
        ],
      },
      { type: "h2", text: "Katsayılar ve Ağırlıklı Net" },
      {
        type: "p",
        text: "Dersler puana eşit etki etmez. Türkçe, Matematik ve Fen Bilimleri'nin katsayısı 4; T.C. İnkılap Tarihi ve Atatürkçülük, Din Kültürü ve Ahlak Bilgisi ile Yabancı Dil'in katsayısı 1'dir. Her dersin neti katsayısıyla çarpılıp toplandığında **ağırlıklı net** elde edilir. Tüm soruları doğru yapan bir öğrencinin ağırlıklı neti 20×4×3 + 30×1 = 270 olur; bu, ulaşılabilecek en yüksek ağırlıklı nettir.",
      },
      { type: "h3", text: "Örnek ağırlıklı net hesabı" },
      {
        type: "table",
        caption: "Örnek bir öğrencinin deneme sonucu ve ağırlıklı neti",
        head: ["Ders", "Doğru", "Yanlış", "Net", "Katsayı", "Ağırlıklı net"],
        rows: [
          ["Türkçe", "17", "3", "16", "4", "64"],
          ["Matematik", "15", "3", "14", "4", "56"],
          ["Fen Bilimleri", "16", "3", "15", "4", "60"],
          ["İnkılap Tarihi", "9", "0", "9", "1", "9"],
          ["Din Kültürü", "8", "0", "8", "1", "8"],
          ["Yabancı Dil", "8", "0", "8", "1", "8"],
          ["Toplam", "73", "9", "70", "—", "205"],
        ],
      },
      {
        type: "p",
        text: "Bu örnekte öğrencinin toplam neti 70, ağırlıklı neti ise 205'tir. Dikkat ederseniz katsayısı 4 olan üç dersteki 1 netlik artış, ağırlıklı nete 4 puan ekler; katsayısı 1 olan derslerde ise 1 puan. Bu yüzden çalışma planında Türkçe, Matematik ve Fen'e daha fazla zaman ayırmak mantıklıdır. Ders bazında öncelikleri [LGS hazırlık rehberimizde](/tr/blog/lgs-hazirlik-rehberi) ayrıntılı olarak ele aldık.",
      },
      {
        type: "cta",
        title: "Deneme sonuçlarınızı birlikte yorumlayalım",
        text: "Netlerinizin hangi derslerde, hangi kazanımlarda arttırılabileceğini uzman kadromuzla birlikte inceleyelim.",
        label: "Ücretsiz Ön Görüşme Al",
      },
      { type: "h2", text: "LGS Puan Hesaplama Neden Sadece Tahmindir?" },
      {
        type: "p",
        text: "LGS puanı 100 ile 500 arasında bir değerdir. MEB bu puanı doğrudan netlerden değil, **standart puanlar** üzerinden hesaplar. Standart puan; her testte o yıl sınava giren tüm öğrencilerin ortalamasına ve puanların ne kadar dağıldığına (standart sapma) göre belirlenir. Yani aynı net, sınavın zor geçtiği bir yılda daha yüksek, kolay geçtiği bir yılda daha düşük bir puana karşılık gelebilir.",
      },
      {
        type: "p",
        text: "Bu nedenle internette gördüğünüz \"net girin, puanınızı öğrenin\" türü araçlar ya da deneme yayınlarının verdiği puanlar, yalnızca geçmiş yıllara dayalı **tahmini** değerlerdir. Resmi sonuç, sınavdan sonra MEB tarafından açıklanır. Tahmini puanı bir pusula olarak kullanmak faydalıdır; ancak hedef okul seçimi gibi kararları tek bir tahmine dayandırmamak gerekir.",
      },
      { type: "h3", text: "Standart puan mantığını basitçe anlamak" },
      {
        type: "p",
        text: "Standart puanı şöyle düşünebilirsiniz: Bir testte netiniz ortalamanın ne kadar üzerinde ya da altındaysa, puanınız da o ölçüde yükselir veya düşer. Herkesin zorlandığı bir Matematik testinde 15 net, ortalamanın çok üzerinde kalabilir ve güçlü bir standart puana dönüşebilir. Herkesin rahat çözdüğü bir testte ise aynı 15 net, ortalamaya daha yakın kalır. Bu hesaplamada sınava giren tüm öğrencilerin sonuçları kullanıldığı için, sınav günü bireysel olarak yapılacak bir hesapla resmi puana ulaşmak mümkün değildir.",
      },
      { type: "h3", text: "Sık yapılan hesaplama hataları" },
      {
        type: "ul",
        items: [
          "Yanlışları toplam üzerinden düşmek: Net her ders için ayrı hesaplanır, ardından katsayıyla çarpılır.",
          "Katsayıyı unutmak: Toplam net aynı olsa bile netlerin hangi derslerden geldiği ağırlıklı neti değiştirir.",
          "Deneme yayınının puanını kesin sonuç sanmak: Her yayın kendi tahmin yöntemini kullanır.",
        ],
      },
      { type: "h2", text: "Tahmini Puanı Doğru Kullanmak" },
      {
        type: "ol",
        items: [
          "Tek bir deneme yerine son birkaç denemenin ortalama ağırlıklı netini takip edin.",
          "Farklı yayınların denemelerini karşılaştırırken zorluk farkını hesaba katın.",
          "Ağırlıklı netteki artışı ders ders izleyin; hangi dersin daha hızlı geliştiğini görün.",
          "Hedef okul araştırmasında puandan çok yüzdelik dilim kavramını da inceleyin.",
        ],
      },
      {
        type: "p",
        text: "Puan ile yüzdelik dilim arasındaki ilişki ve okul seçimi konusunu [LGS tercih rehberimizde](/tr/blog/lgs-tercih-rehberi) anlattık. Netlerin düzenli takibi için haftalık denemeler büyük kolaylık sağlar; [Deneme Kulübü](/tr/services/deneme-kulubu) bu ihtiyaca yönelik LGS formatında denemeler ve net analizi sunar.",
      },
      { type: "h2", text: "Netleri Artırmak İçin Pratik Öneriler" },
      {
        type: "ul",
        items: [
          "Yanlışlarınızı türlerine göre ayırın: bilgi eksikliği, dikkat hatası, süre yetmemesi.",
          "Emin olmadığınız soruda rastgele işaretleme yapmayın; 3 yanlışın 1 doğruyu götürdüğünü unutmayın.",
          "Katsayısı 1 olan derslerde kısa ve sık tekrarlarla tam nete yaklaşmaya çalışın.",
          "Süre yönetimini her denemede ayrıca değerlendirin; özellikle sözel oturumda paragraf sorularına yetecek zaman bırakın.",
        ],
      },
      {
        type: "p",
        text: "Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nin [8. sınıf LGS programında](/tr/services/8-sinif) her hafta yapılan denemelerin ardından ders ve kazanım bazında net analizi yapılır; öğrencinin bir sonraki haftaki çalışma planı bu analize göre şekillenir.",
      },
    ],
    faq: [
      {
        q: "Netlerimle kesin LGS puanımı hesaplayabilir miyim?",
        a: "Hayır. MEB puanı, o yılki tüm adayların ortalama ve standart sapmasına dayanan standart puanlarla hesaplar; netlerden yapılan her hesap tahmindir. Resmi puan yalnızca MEB tarafından açıklanır.",
      },
      {
        q: "LGS'de en yüksek ağırlıklı net kaçtır?",
        a: "Türkçe, Matematik ve Fen'den 20'şer net (katsayı 4) ile diğer üç dersten toplam 30 net (katsayı 1) alındığında ağırlıklı net 270 olur. Bu, ulaşılabilecek en yüksek değerdir.",
      },
      {
        q: "Boş bırakılan sorular neti düşürür mü?",
        a: "Hayır, boş sorular neti etkilemez. Yalnızca yanlış cevaplar, her 3 yanlış için 1 doğru olacak şekilde netten düşülür.",
      },
    ],
    relatedPrograms: ["8-sinif", "deneme-kulubu"],
    relatedPosts: ["lgs-hazirlik-rehberi", "lgs-tercih-rehberi", "sinav-kaygisi-ile-basa-cikma"],
  },

  // ─────────────────────────────────────────────────────────────
  // 3) LGS tercih
  // ─────────────────────────────────────────────────────────────
  {
    slug: "lgs-tercih-rehberi",
    title: "LGS Tercih Rehberi: Okul Seçerken Nelere Dikkat Edilmeli?",
    metaTitle: "LGS Tercih Rehberi: Doğru Lise Seçimi İçin İpuçları",
    description:
      "LGS tercih döneminde merkezi yerleştirme, yerel yerleştirme, yüzdelik dilim ve tercih sıralaması nasıl düşünülmeli? Veliler ve öğrenciler için adım adım rehber.",
    keyword: "LGS tercih",
    category: "LGS",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "Merkezi ve yerel yerleştirme arasındaki farkı, yüzdelik dilimin önemini ve tercih listesini oluştururken izlenecek adımları sade bir dille anlattık.",
    blocks: [
      {
        type: "p",
        text: "LGS tercih dönemi, bir yıllık emeğin karşılığını en doğru şekilde almak için verilen kritik bir karardır. Aynı puana sahip iki öğrenci, tercih listelerini nasıl oluşturduklarına bağlı olarak çok farklı okullara yerleşebilir. Bu yazıda tercih sisteminin temel mantığını, okul türlerini ve listeyi hazırlarken dikkat edilmesi gereken noktaları açıklıyoruz.",
      },
      { type: "h2", text: "LGS Tercih Sistemi Nasıl İşler?" },
      {
        type: "p",
        text: "Liselere geçişte iki farklı yerleştirme yolu vardır. Birincisi, LGS puanıyla öğrenci alan okullara yapılan **merkezi yerleştirme**; ikincisi ise öğrencinin adresine göre yapılan **yerel yerleştirmedir**. Sınava girmeyen öğrenciler de yerel yerleştirmeyle bir liseye yerleşebilir; sınava giren öğrenciler ise her iki yolu da değerlendirebilir.",
      },
      {
        type: "table",
        caption: "Merkezi ve yerel yerleştirmenin karşılaştırması",
        head: ["Özellik", "Merkezi yerleştirme", "Yerel yerleştirme"],
        rows: [
          ["Belirleyici ölçüt", "LGS puanı ve tercih sırası", "Adres bilgisi ve okul kontenjanı"],
          ["Okul örnekleri", "Fen liseleri, sosyal bilimler liseleri, proje okulları, bazı Anadolu liseleri", "Adrese yakın Anadolu liseleri, meslek liseleri ve diğer okullar"],
          ["Sınav şartı", "LGS'ye girmiş olmak gerekir", "Sınav şartı aranmaz"],
          ["Kurallar", "MEB'in o yıl yayımladığı tercih kılavuzu", "MEB'in o yıl yayımladığı tercih kılavuzu"],
        ],
      },
      {
        type: "p",
        text: "Tercih sayısı, takvim ve başvuru adımları her yıl MEB'in o yıl yayımladığı tercih kılavuzunda duyurulur. Tercihler genellikle e-Okul üzerinden, okul rehberlik servislerinin desteğiyle yapılır. Kılavuzu dikkatle okumak, bu sürecin ilk ve en önemli adımıdır.",
      },
      {
        type: "p",
        text: "Merkezi yerleştirme ile öğrenci alan okullarda yerleşme, yalnızca puana değil, öğrencinin tercih listesindeki sıralamaya da bağlıdır. Yerel yerleştirmede ise adres bilgisi ön plandadır; bu nedenle e-Okul'daki adres kaydının güncel olması önemlidir. İki yolu birlikte düşünmek, öğrencinin açıkta kalma riskini azaltır.",
      },
      { type: "h2", text: "Yüzdelik Dilim ve Taban Puan Kavramları" },
      {
        type: "p",
        text: "Okulların bir önceki yerleştirmede aldığı son öğrencinin puanına **taban puan**, bu puanın tüm adaylar içindeki sırasını gösteren orana ise **yüzdelik dilim** denir. LGS puanı her yıl sınavın zorluğuna göre değişebildiği için, okulları karşılaştırırken yüzdelik dilime bakmak genellikle daha sağlıklı bir yöntemdir. Puanın nasıl oluştuğunu [LGS puan hesaplama](/tr/blog/lgs-puan-hesaplama) yazımızda ayrıntılı olarak açıkladık.",
      },
      {
        type: "p",
        text: "Unutulmaması gereken nokta, geçmiş yılların taban puanlarının ve yüzdelik dilimlerinin yalnızca bir fikir verdiğidir. Kontenjanlar ve talep her yıl değişebilir; bu yüzden hiçbir okul için \"kesin girerim\" ya da \"kesin giremem\" demek doğru olmaz.",
      },
      {
        type: "p",
        text: "Yüzdelik dilimi yorumlarken şunu da akılda tutmak gerekir: Okulun kontenjanı küçükse, birkaç öğrencinin tercih değişikliği bile taban puanı belirgin şekilde oynatabilir. Bu nedenle hedef okulların son birkaç yıllık verilerine birlikte bakmak ve tek bir yıla göre karar vermemek daha güvenli bir yaklaşımdır.",
      },
      { type: "h2", text: "LGS Tercih Listesi Nasıl Hazırlanır?" },
      {
        type: "ol",
        items: [
          "**Kılavuzu okuyun:** Tercih kuralları, okul türleri ve kontenjanlar için MEB'in o yıl yayımladığı tercih kılavuzunu temel alın.",
          "**Yüzdelik diliminizi belirleyin:** Sonuç belgenizdeki yüzdelik dilimi, okulların geçmiş yıllardaki yüzdelik dilimleriyle karşılaştırın.",
          "**Okulları üç gruba ayırın:** Hayal okulları, gerçekçi okullar ve güvenceli okullar. Listede her gruptan okul bulunmasına dikkat edin.",
          "**Gerçek tercih sırasını kullanın:** Yerleştirme puan ve tercih sırasına göre yapılır; listeyi en çok istediğiniz okuldan başlayarak sıralayın.",
          "**Okulları yerinde tanıyın:** Mümkünse okul ziyaretlerine katılın; yabancı dil hazırlık sınıfı, pansiyon ve ulaşım gibi koşulları inceleyin.",
          "**Son kontrolü yapın:** Listeyi onaylamadan önce rehber öğretmeninizle birlikte gözden geçirin.",
        ],
      },
      {
        type: "cta",
        title: "Tercih listenizi uzmanlarla birlikte gözden geçirin",
        text: "Öğrencinin ilgi alanlarına ve yüzdelik dilimine uygun bir tercih stratejisi için rehberlik ekibimizle görüşebilirsiniz.",
        href: "/tr/contact",
        label: "Ücretsiz Ön Görüşme Al",
      },
      { type: "h2", text: "Okul Seçerken Puan Dışında Nelere Bakılmalı?" },
      {
        type: "ul",
        items: [
          "Öğrencinin ilgi alanı ve uzun vadeli hedefi (sayısal, sözel, dil gibi)",
          "Okulun eğitim dili ve yabancı dil hazırlık sınıfı olup olmadığı",
          "Evden okula ulaşım süresi ve günlük düzene etkisi",
          "Okulun sosyal, sanatsal ve sportif imkânları",
          "Öğrencinin okul ortamında kendini nasıl hissedeceği",
        ],
      },
      {
        type: "p",
        text: "Yüksek puanlı bir okul her öğrenci için en doğru seçenek olmayabilir. Öğrencinin kendini mutlu ve motive hissettiği bir ortam, lise boyunca sürecek başarının da temelini oluşturur. Lise yıllarında YKS'ye nasıl hazırlanılacağını merak edenler [TYT-AYT çalışma stratejisi](/tr/blog/tyt-ayt-calisma-stratejisi) yazımıza da göz atabilir.",
      },
      { type: "h2", text: "Tercih Dönemine Nasıl Hazırlanılır?" },
      {
        type: "p",
        text: "LGS tercih kararı, sonuçların açıklandığı birkaç günde verilecek kadar basit değildir. Hazırlığa sınavdan önce başlamak, tercih döneminin aceleye gelmeden ve sakin biçimde geçmesini sağlar.",
      },
      {
        type: "ul",
        items: [
          "Sınavdan önceki aylarda ilgi duyulan okulların tanıtım günlerini ve web sitelerini takip edin.",
          "Öğrencinin hangi derslerden keyif aldığını, hangi alanda kendini güçlü hissettiğini birlikte konuşun.",
          "Deneme sonuçlarındaki genel eğilimi izleyerek hedef aralığını gerçekçi biçimde belirleyin.",
          "Sonuçlar açıklandığında karşılaştırma yapabilmek için ilgilendiğiniz okulların geçmiş yıl verilerini önceden bir listede toplayın.",
        ],
      },
      { type: "h2", text: "Sık Yapılan Tercih Hataları" },
      {
        type: "ul",
        items: [
          "Yalnızca hayal okullarını yazıp güvenceli seçenek bırakmamak",
          "Çevredeki kişilerin tercihlerini körü körüne kopyalamak",
          "Tek bir yılın taban puanına bakarak karar vermek",
          "Kılavuzdaki özel koşulları (ör. yetenek sınavı, pansiyon şartları) gözden kaçırmak",
        ],
      },
      {
        type: "p",
        text: "Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nde [rehberlik hizmetimiz](/tr/rehberlik) kapsamında birebir görüşmelerle öğrencinin hedefleri ve sonuçları birlikte değerlendirilir; veliler süreç boyunca düzenli olarak bilgilendirilir. Tercih aşamasına gelmeden önce güçlü bir hazırlık için [8. sınıf LGS programımızı](/tr/services/8-sinif) ve [LGS hazırlık rehberimizi](/tr/blog/lgs-hazirlik-rehberi) inceleyebilirsiniz.",
      },
    ],
    faq: [
      {
        q: "LGS'ye girmeyen öğrenci liseye yerleşebilir mi?",
        a: "Evet. Sınava girmeyen öğrenciler adrese dayalı yerel yerleştirme ile liselere yerleşebilir. Ayrıntılı kurallar MEB'in o yıl yayımladığı tercih kılavuzunda yer alır.",
      },
      {
        q: "Tercih yaparken puana mı yüzdelik dilime mi bakmalıyım?",
        a: "Puan her yıl sınavın zorluğuna göre değişebildiği için okulları karşılaştırırken yüzdelik dilime bakmak genellikle daha sağlıklıdır. Yine de geçmiş yıl verileri yalnızca fikir verir, kesinlik taşımaz.",
      },
      {
        q: "Tercih listesinde okulları nasıl sıralamalıyım?",
        a: "Yerleştirme puan ve tercih sırasına göre yapıldığı için listeyi en çok istediğiniz okuldan başlayarak sıralamalısınız. Listede hayal, gerçekçi ve güvenceli okulların dengeli bir karışımı bulunmalıdır.",
      },
    ],
    relatedPrograms: ["8-sinif", "7-sinif"],
    relatedPosts: ["lgs-puan-hesaplama", "lgs-hazirlik-rehberi", "sariyer-dershane-secimi"],
  },

  // ─────────────────────────────────────────────────────────────
  // 4) Haftalık ders çalışma programı
  // ─────────────────────────────────────────────────────────────
  {
    slug: "haftalik-ders-calisma-programi",
    title: "Haftalık Ders Çalışma Programı Nasıl Hazırlanır? Örnek Tablolarla",
    metaTitle: "Haftalık Ders Çalışma Programı: LGS ve YKS İçin Örnekler",
    description:
      "Haftalık ders çalışma programı nasıl hazırlanır? LGS'ye hazırlanan 8. sınıflar ve YKS'ye hazırlanan lise öğrencileri için örnek tablolar ve pratik ipuçları.",
    keyword: "haftalık ders çalışma programı",
    category: "Rehberlik",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "Okul, kurs ve dinlenmeyi dengeleyen bir haftalık plan nasıl kurulur? 8. sınıf ve lise öğrencileri için örnek tablolarla adım adım anlattık.",
    blocks: [
      {
        type: "p",
        text: "İyi hazırlanmış bir haftalık ders çalışma programı, öğrencinin \"bugün ne çalışsam?\" sorusuyla vakit kaybetmesini önler ve emeğin dağınık değil, hedefe yönelik harcanmasını sağlar. Program; okul saatlerini, kurs derslerini, tekrarı, deneme çözmeyi ve dinlenmeyi bir arada düşünmelidir. Bu yazıda LGS'ye hazırlanan 8. sınıf öğrencileri ve YKS'ye hazırlanan lise öğrencileri için örnek tablolarla bir yol haritası sunuyoruz.",
      },
      { type: "h2", text: "Haftalık Ders Çalışma Programı Hazırlamanın 5 Adımı" },
      {
        type: "ol",
        items: [
          "**Sabit saatleri yerleştirin:** Okul, kurs, servis ve uyku saatlerini önce tabloya yazın. Geriye kalan boşluklar gerçek çalışma süreniz olur.",
          "**Öncelikleri belirleyin:** Son denemelerdeki yanlış analizine bakarak hangi derslere daha fazla zaman ayrılacağına karar verin.",
          "**Blokları kısa tutun:** 40-50 dakikalık çalışma ve 10 dakikalık mola düzeni çoğu öğrencide dikkati daha uzun süre korur.",
          "**Tekrara yer açın:** Haftalık planda o hafta işlenen konuların tekrarı için ayrı bir zaman dilimi olsun.",
          "**Boş zaman bırakın:** Spor, hobi ve aileyle geçirilen zaman programın parçasıdır; tamamen dolu bir plan sürdürülemez.",
        ],
      },
      {
        type: "p",
        text: "Program bir kez yazılıp unutulacak bir belge değildir. Her hafta sonunda 10 dakika ayırıp neyin işlediğini, neyin aksadığını değerlendirmek ve bir sonraki haftayı buna göre güncellemek gerekir.",
      },
      { type: "h2", text: "8. Sınıf İçin Örnek Haftalık Program (LGS)" },
      {
        type: "p",
        text: "Aşağıdaki tablo, okul sonrası yaklaşık 2-3 saat çalışabilen bir 8. sınıf öğrencisi için örnek olarak hazırlanmıştır. Kurs günleri öğrencinin kendi programına göre değiştirilmelidir.",
      },
      {
        type: "table",
        caption: "8. sınıf öğrencisi için örnek haftalık ders çalışma programı",
        head: ["Gün", "1. blok (45 dk)", "2. blok (45 dk)", "3. blok (30 dk)"],
        rows: [
          ["Pazartesi", "Matematik konu + soru", "Türkçe paragraf", "İngilizce kelime"],
          ["Salı", "Fen Bilimleri konu + soru", "İnkılap Tarihi tekrar", "Kitap okuma"],
          ["Çarşamba", "Matematik yeni nesil soru", "Türkçe dil bilgisi", "Din Kültürü tekrar"],
          ["Perşembe", "Fen grafik ve deney soruları", "Türkçe paragraf", "İngilizce diyalog"],
          ["Cuma", "Haftalık tekrar (eksik konular)", "Serbest", "Kitap okuma"],
          ["Cumartesi", "LGS denemesi (sözel + sayısal)", "Deneme analizi", "Dinlenme"],
          ["Pazar", "Yanlışların tekrarı", "Haftalık plan değerlendirmesi", "Dinlenme"],
        ],
      },
      {
        type: "p",
        text: "Bu örnekte Türkçe, Matematik ve Fen'e daha fazla blok ayrılmıştır; çünkü bu derslerin LGS'deki katsayısı 4'tür. Neden böyle bir dağılım yapıldığını [LGS hazırlık rehberimizde](/tr/blog/lgs-hazirlik-rehberi) ayrıntılı olarak açıkladık. Kurumumuzun [8. sınıf LGS programı](/tr/services/8-sinif) haftada 14 ders saati ve haftalık deneme ile bu planın omurgasını oluşturabilir.",
      },
      {
        type: "cta",
        title: "Öğrencinize özel haftalık plan çıkaralım",
        text: "Okul, kurs ve sosyal hayatı dengeleyen kişisel bir çalışma programı için rehberlik ekibimizle görüşün.",
        label: "Ücretsiz Ön Görüşme Al",
      },
      { type: "h2", text: "Lise Öğrencileri İçin Örnek Haftalık Program (YKS)" },
      {
        type: "p",
        text: "Lise öğrencilerinde haftalık ders çalışma programı, sınıf düzeyine göre farklılaşır. 10. sınıfta okul derslerine ve temel konulara ağırlık verilirken 11. ve 12. sınıfta TYT ve AYT dengesi ön plana çıkar. Aşağıdaki tablo 11. sınıf sayısal öğrencisi için örnek bir dağılımdır.",
      },
      {
        type: "table",
        caption: "11. sınıf sayısal öğrencisi için örnek haftalık program",
        head: ["Gün", "1. blok (50 dk)", "2. blok (50 dk)", "3. blok (50 dk)"],
        rows: [
          ["Pazartesi", "AYT Matematik", "TYT Türkçe paragraf", "Okul ödevleri"],
          ["Salı", "AYT Fizik", "TYT Matematik", "Okul ödevleri"],
          ["Çarşamba", "AYT Kimya", "TYT Sosyal tekrar", "Problem çözümü"],
          ["Perşembe", "AYT Matematik", "AYT Biyoloji", "Okul ödevleri"],
          ["Cuma", "Haftalık tekrar", "Serbest", "Dinlenme"],
          ["Cumartesi", "TYT denemesi", "Deneme analizi", "AYT eksik konu"],
          ["Pazar", "Branş denemesi", "Yanlışların tekrarı", "Plan değerlendirmesi"],
        ],
      },
      {
        type: "p",
        text: "12. sınıf ve mezun öğrencilerde deneme sıklığı artar ve konu öğrenimi yerini daha çok tekrara bırakır. TYT ve AYT arasındaki zaman dağılımı için [TYT-AYT çalışma stratejisi](/tr/blog/tyt-ayt-calisma-stratejisi) yazımıza, sınıf düzeyine uygun program için [11. sınıf](/tr/services/11-sinif) ve [12. sınıf](/tr/services/12-sinif) sayfalarımıza göz atabilirsiniz.",
      },
      { type: "h2", text: "Sınıf Düzeyine Göre Öncelikler" },
      {
        type: "p",
        text: "Her öğrencinin programı aynı olmamalıdır. 7. sınıfta amaç, okul derslerini düzenli tekrar etmek ve kitap okuma alışkanlığı kazanmaktır; çalışma süresi kısa ama istikrarlı olmalıdır. 8. sınıfta LGS'ye yönelik soru çözümü ve haftalık deneme programın merkezine yerleşir. 10. sınıfta okul başarısı ile TYT temel konuları birlikte yürütülür. 11. sınıfta AYT konularına geçiş hızlanır, 12. sınıf ve mezun öğrencilerde ise deneme ve tekrar ağırlık kazanır. Mezun öğrencilerin daha esnek ama daha disiplinli bir plana ihtiyaç duyduğunu [mezun YKS hazırlık](/tr/blog/mezun-yks-hazirlik) yazımızda ayrıca ele aldık.",
      },
      { type: "h2", text: "Programı Sürdürülebilir Kılmanın İpuçları" },
      {
        type: "ul",
        items: [
          "Her çalışma bloğunun başında hedefi netleştirin: \"Matematik çalışacağım\" yerine \"üslü ifadelerden 30 soru çözeceğim\".",
          "Telefonu çalışma süresince başka bir odada tutun; bildirimler odaklanmayı sanıldığından fazla böler.",
          "Uyku saatini sabit tutun; gece geç saatlere kadar çalışmak ertesi günün verimini düşürür.",
          "Aksayan bir günü telafi etmek için tüm haftayı yeniden yazmayın; sadece eksik kalan bloğu boş bir zamana taşıyın.",
          "Küçük ilerlemeleri fark edin ve kutlayın; motivasyon, sonuç kadar süreçten de beslenir.",
        ],
      },
      { type: "h2", text: "Velilere Not" },
      {
        type: "p",
        text: "Programı öğrenciyle birlikte hazırlamak, ona dışarıdan verilmiş bir liste hazırlamaktan çok daha etkilidir. Velinin rolü, planı denetlemekten çok sakin bir çalışma ortamı sağlamak ve haftalık değerlendirmeye destek olmaktır. Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nde [rehberlik servisimiz](/tr/rehberlik) birebir görüşmelerle öğrenciye özel çalışma planı oluşturur ve veli raporlarıyla süreci şeffaf biçimde paylaşır.",
      },
    ],
    faq: [
      {
        q: "Haftalık ders çalışma programında günde kaç saat olmalı?",
        a: "Okul günlerinde 8. sınıf öğrencileri için 2-3 saat, lise öğrencileri için 3-4 saat sürdürülebilir bir başlangıçtır. Süreyi kademeli artırmak ve dinlenmeye yer bırakmak, uzun vadede daha verimlidir.",
      },
      {
        q: "Program tutmazsa ne yapmalıyım?",
        a: "Programın tutmaması genellikle fazla yüklü planlanmasından kaynaklanır. Hafta sonunda aksayan blokları belirleyip planı gerçekçi bir seviyeye çekin; gerekirse [rehberlik servisimizden](/tr/rehberlik) destek alın.",
      },
    ],
    relatedPrograms: ["8-sinif", "11-sinif", "12-sinif"],
    relatedPosts: ["lgs-hazirlik-rehberi", "tyt-ayt-calisma-stratejisi", "sinav-kaygisi-ile-basa-cikma"],
  },

  // ─────────────────────────────────────────────────────────────
  // 5) Sınav kaygısı
  // ─────────────────────────────────────────────────────────────
  {
    slug: "sinav-kaygisi-ile-basa-cikma",
    title: "Sınav Kaygısı ile Başa Çıkma: Öğrenci ve Veliler İçin Rehber",
    metaTitle: "Sınav Kaygısı ile Başa Çıkma: 7 Etkili Yöntem | Zekeriyaköy",
    description:
      "Sınav kaygısı ile başa çıkmak için nefes egzersizi, uyku düzeni, deneme pratiği ve düşünce yönetimi gibi uygulanabilir yöntemler ile velilere pratik öneriler.",
    keyword: "sınav kaygısı",
    category: "Rehberlik",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "Sınav kaygısı neden olur ve nasıl yönetilir? Öğrencilerin hemen uygulayabileceği teknikleri ve velilerin destekleyici tutumunu bir arada anlattık.",
    blocks: [
      {
        type: "p",
        text: "Sınav kaygısı, LGS ya da YKS'ye hazırlanan pek çok öğrencinin bir noktada yaşadığı, son derece doğal bir duygudur. Belirli bir düzeyde kaygı, insanı harekete geçirir ve dikkatli olmasını sağlar. Ancak kaygı yoğunlaştığında bildiği soruları yapamama, zihnin \"boşalması\" ya da denemelerden kaçınma gibi sonuçlar doğurabilir. İyi haber şu ki sınav kaygısı, doğru yöntemlerle yönetilebilen bir durumdur.",
      },
      { type: "h2", text: "Sınav Kaygısı Neden Ortaya Çıkar?" },
      {
        type: "p",
        text: "Kaygının temelinde genellikle sınav sonucuna yüklenen büyük anlam yatar. \"Bu sınav her şeyi belirleyecek\", \"Ailemi hayal kırıklığına uğratırsam ne olur?\" gibi düşünceler, bedenin alarm sistemini devreye sokar. Hazırlık eksikliği hissi, başkalarıyla sürekli kıyaslanma ve mükemmeliyetçilik de kaygıyı besleyen yaygın etkenlerdir.",
      },
      {
        type: "table",
        caption: "Sınav kaygısının sık görülen belirtileri",
        head: ["Alan", "Örnek belirtiler"],
        rows: [
          ["Bedensel", "Kalp çarpıntısı, terleme, mide bulantısı, baş ağrısı, uykusuzluk"],
          ["Düşünsel", "\"Yapamayacağım\" düşünceleri, dikkat dağınıklığı, zihnin boşalması"],
          ["Duygusal", "Gerginlik, huzursuzluk, çabuk sinirlenme, karamsarlık"],
          ["Davranışsal", "Çalışmayı erteleme, denemelerden kaçınma, sınavda soruları sürekli değiştirme"],
        ],
      },
      { type: "h2", text: "Sınav Kaygısı ile Başa Çıkmanın 7 Etkili Yolu" },
      { type: "h3", text: "1. Nefes egzersizi yapın" },
      {
        type: "p",
        text: "Kaygı anında nefes hızlanır ve yüzeyselleşir. Burnunuzdan 4 saniyede nefes alıp 4 saniye tutmak ve ağzınızdan 6 saniyede yavaşça vermek, bedenin sakinleşmesine yardımcı olur. Bu egzersizi yalnızca sınavda değil, evde de günde birkaç kez tekrarlamak, gerektiğinde kolayca uygulanmasını sağlar.",
      },
      { type: "h3", text: "2. Uyku düzenini koruyun" },
      {
        type: "p",
        text: "Yetersiz uyku hem dikkati hem de duygu kontrolünü zayıflatır. Özellikle sınava yakın dönemde her gün aynı saatte yatıp kalkmak, gece geç saatlere kadar çalışmaktan çok daha faydalıdır. Yatmadan önce ekran süresini azaltmak uykuya geçişi kolaylaştırır.",
      },
      { type: "h3", text: "3. Denemelerle sınav ortamına alışın" },
      {
        type: "p",
        text: "Bilinmeyen durumlar kaygıyı artırır. Gerçek sınav süresinde ve sınav saatinde çözülen denemeler, sınav gününü tanıdık bir deneyime dönüştürür. Kurumumuzun [Deneme Kulübü](/tr/services/deneme-kulubu) haftalık LGS ve YKS formatında denemelerle bu alışmayı düzenli hale getirmeyi amaçlar.",
      },
      { type: "h3", text: "4. Düşüncelerinizi yeniden çerçeveleyin" },
      {
        type: "p",
        text: "\"Bu sınavı kazanamazsam her şey biter\" düşüncesi yerine \"Elimden gelenin en iyisini yapacağım; bu sınav hayatımdaki önemli adımlardan sadece biri\" demeyi deneyin. Olumsuz bir düşünce geldiğinde onu bir kâğıda yazmak ve \"Bunun kanıtı ne?\" diye sormak, düşüncenin gücünü azaltır.",
      },
      {
        type: "cta",
        title: "Sınav sürecinde yalnız değilsiniz",
        text: "Rehberlik ekibimizle birebir görüşerek öğrencinizin kaygısını ve çalışma düzenini birlikte değerlendirelim.",
        label: "Ücretsiz Ön Görüşme Al",
      },
      { type: "h3", text: "5. Küçük ve ulaşılabilir hedefler koyun" },
      {
        type: "p",
        text: "\"Bu hafta tüm matematiği bitireceğim\" gibi büyük hedefler, gerçekleşmediğinde kaygıyı artırır. Bunun yerine günlük, ölçülebilir hedefler koyun. Gerçekçi bir plan oluşturmak için [haftalık ders çalışma programı](/tr/blog/haftalik-ders-calisma-programi) yazımızdaki örnek tablolardan yararlanabilirsiniz.",
      },
      { type: "h3", text: "6. Bedeni hareket ettirin" },
      {
        type: "p",
        text: "Kısa yürüyüşler, esneme hareketleri ya da sevdiğiniz bir spor, biriken gerginliğin atılmasına yardımcı olur. Gün içinde çalışma bloklarının arasına eklenen 10 dakikalık hareket molaları zihni de tazeler.",
      },
      {
        type: "p",
        text: "Beslenme de bu dengenin bir parçasıdır. Öğün atlamamak, gün içinde yeterince su içmek ve özellikle akşam saatlerinde kafeinli içecekleri sınırlamak hem uyku kalitesini hem de gün içindeki odaklanmayı destekler. Bunlar küçük alışkanlıklar gibi görünse de kaygıyla baş etmede önemli bir zemin oluşturur.",
      },
      { type: "h3", text: "7. Sınav anı için bir plan yapın" },
      {
        type: "ul",
        items: [
          "Takıldığınız soruyu işaretleyip geçin, sonra geri dönün.",
          "Zihniniz boşaldığında kalemi bırakın, üç derin nefes alın ve kolay bir soruyla devam edin.",
          "Çevrenizdeki öğrencilerin hızına değil, kendi süre planınıza odaklanın.",
        ],
      },
      { type: "h2", text: "Sınavdan Önceki Gün ve Sınav Sabahı" },
      {
        type: "p",
        text: "Sınavdan önceki gün yeni konu çalışmak yerine kısa notlara göz atmak ve erken yatmak en iyisidir. Sınava götürülecek kimlik, kalem ve silgi gibi malzemeleri akşamdan hazırlamak, sabah telaşını azaltır.",
      },
      {
        type: "ul",
        items: [
          "Sabah her zamanki saatinizde kalkın ve alışık olduğunuz hafif bir kahvaltı yapın.",
          "Sınav yerine erken gidin; son dakika koşturması bedeni gereksiz yere alarma geçirir.",
          "Kapıda arkadaşlarınızla \"hangi konuya çalıştın\" konuşmalarına girmeyin; bu tür sohbetler kaygıyı bulaşıcı hale getirebilir.",
          "Kitapçığı açmadan önce birkaç yavaş nefes alın ve ilk soruya acele etmeden başlayın.",
        ],
      },
      {
        type: "p",
        text: "Sınav bittikten sonra cevap anahtarına hemen bakıp kendinizi yıpratmak yerine biraz dinlenmek, ikinci oturuma ya da sonraki günlere daha sakin başlamanızı sağlar.",
      },
      { type: "h2", text: "Velilere Öneriler: Destekleyici Tutum Nasıl Olmalı?" },
      {
        type: "p",
        text: "Veli tutumu, öğrencinin kaygı düzeyini doğrudan etkiler. Sürekli net sormak, başka çocuklarla kıyaslamak ya da sınavı \"hayat memat meselesi\" gibi sunmak, iyi niyetle yapılsa da kaygıyı artırabilir.",
      },
      {
        type: "ul",
        items: [
          "Sonuçtan çok emeği ve çabayı takdir edin.",
          "Kötü geçen bir denemeden sonra suçlamak yerine \"Bundan ne öğrendik?\" diye sorun.",
          "Evde sakin ve düzenli bir ortam sağlayın; sınav dönemini evin tek gündemi haline getirmeyin.",
          "Çocuğunuzu dinleyin; duygularını küçümsemeden kabul edin.",
        ],
      },
      {
        type: "p",
        text: "LGS sürecindeki genel planlama için [LGS hazırlık rehberimize](/tr/blog/lgs-hazirlik-rehberi) göz atabilirsiniz. Zekeriyaköy Nazmi Arıkan Fen Bilimleri'nde [rehberlik hizmeti](/tr/rehberlik) birebir görüşme, psikolojik destek ve veli raporlarını kapsar; [8. sınıf LGS programımızda](/tr/services/8-sinif) da sınav kaygısı ve zaman yönetimi desteği yer alır.",
      },
      { type: "h2", text: "Ne Zaman Profesyonel Destek Alınmalı?" },
      {
        type: "p",
        text: "Kaygı; uyku, iştah, okul hayatı ya da sosyal ilişkiler gibi günlük yaşamı belirgin ve uzun süreli biçimde etkiliyorsa, bir psikolojik danışman ya da psikologdan destek almak en doğru adımdır. Yardım istemek bir zayıflık değil, kendine gösterilen özenin bir parçasıdır.",
      },
    ],
    faq: [
      {
        q: "Biraz sınav kaygısı yaşamak normal mi?",
        a: "Evet. Belirli bir düzeyde kaygı dikkati artırır ve hazırlığa motive eder. Sorun, kaygının bildiğiniz soruları yapmanızı engelleyecek kadar yoğunlaşmasıdır.",
      },
      {
        q: "Sınav sabahı kaygıyı azaltmak için ne yapılabilir?",
        a: "Her zamanki saatinizde kalkın, hafif bir kahvaltı yapın ve son dakikada yeni konuya bakmayın. Sınav başlamadan önce birkaç kez yavaş nefes egzersizi yapmak bedeni sakinleştirir.",
      },
      {
        q: "Çocuğumun kaygısı çok yoğunsa ne yapmalıyım?",
        a: "Kaygı günlük yaşamı belirgin şekilde etkiliyorsa bir psikolojik danışman ya da psikologdan destek alınmalıdır. Kurumumuzdaki [rehberlik servisi](/tr/rehberlik) de ilk adımda yol göstermek için görüşmeye hazırdır.",
      },
    ],
    relatedPrograms: ["8-sinif", "deneme-kulubu"],
    relatedPosts: ["lgs-hazirlik-rehberi", "haftalik-ders-calisma-programi", "mezun-yks-hazirlik"],
  },
];
