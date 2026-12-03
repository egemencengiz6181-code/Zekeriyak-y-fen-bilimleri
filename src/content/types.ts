// İçerik tipleri — blog yazıları ve bölge sayfaları bu yapıları kullanır.
//
// Metin alanlarında (p, li, tablo hücresi, SSS cevabı, cta metni) iki satır içi
// sözdizimi desteklenir:
//   **kalın metin**
//   [bağlantı metni](/tr/services/8-sinif)   ← iç linkler /tr ile başlar
// Harici linkler (https://...) yeni sekmede ve rel="noopener" ile açılır.

export type ProgramSlug =
  | '7-sinif'
  | '8-sinif'
  | '10-sinif'
  | '11-sinif'
  | '12-sinif'
  | 'mezun'
  | 'acik-lise'
  | 'deneme-kulubu';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | {
      type: 'cta';
      title: string;
      text: string;
      /** Verilmezse buton ön kayıt formunu (açılır pencere) açar. */
      href?: string;
      label?: string;
    };

export interface Faq {
  q: string;
  a: string;
}

export type BlogCategory = 'LGS' | 'YKS' | 'Rehberlik' | 'Veli Rehberi';

export interface BlogPost {
  slug: string;
  /** Sayfadaki H1. */
  title: string;
  /** <title> etiketi — marka eki EKLENMEZ, olduğu gibi kullanılır (~50-62 karakter). */
  metaTitle: string;
  /** Meta açıklama — 150-160 karakter. */
  description: string;
  /** Tek ana anahtar kelime. */
  keyword: string;
  category: BlogCategory;
  /** ISO tarih: YYYY-MM-DD */
  datePublished: string;
  dateModified: string;
  /** Liste sayfasında görünen 1-2 cümlelik özet. */
  excerpt: string;
  blocks: Block[];
  faq: Faq[];
  relatedPrograms: ProgramSlug[];
  /** Diğer yazıların slug'ları. */
  relatedPosts: string[];
}

export interface Region {
  /** URL: /tr/bolgeler/{slug} — her zaman "-dershane" ile biter. */
  slug: string;
  /** Görünen ad: "Göktürk" */
  name: string;
  /** "Sarıyer" | "Eyüpsultan" */
  district: string;
  /** -de/-da ekli hali: "Göktürk'te" */
  locative: string;
  /** -den/-dan ekli hali: "Göktürk'ten" */
  ablative: string;
  metaTitle: string;
  description: string;
  h1: string;
  intro: string[];
  /** Kuruma ulaşım — genel ifadeler, süre uydurulmaz. */
  access: string[];
  /** Bölgeye özgü 3 madde. */
  local: { title: string; text: string }[];
  faq: Faq[];
  /** Komşu bölgelerin slug'ları. */
  neighbors: string[];
  /** Bu bölgede öne çıkan programlar. */
  focusPrograms: ProgramSlug[];
}
