import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';

// **kalın** ve [metin](/yol) sözdizimini React düğümlerine çevirir.
// Sunucu bileşeni — istemciye JS gönderilmez.
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

function renderLink(label: string, href: string, key: number): ReactNode {
  const cls =
    'text-primary font-semibold underline decoration-primary/30 underline-offset-4 hover:decoration-primary transition-colors';
  if (/^https?:\/\//.test(href)) {
    return (
      <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
      </a>
    );
  }
  if (href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a key={key} href={href} className={cls}>
        {label}
      </a>
    );
  }
  return (
    <Link key={key} href={href} className={cls}>
      {label}
    </Link>
  );
}

export function inline(text: string): ReactNode {
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m) {
      // Link metninde **kalın** varsa sadeleştir.
      return renderLink(m[1].replace(/\*\*/g, ''), m[2], i);
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function RichText({ text }: { text: string }) {
  return <>{inline(text)}</>;
}
