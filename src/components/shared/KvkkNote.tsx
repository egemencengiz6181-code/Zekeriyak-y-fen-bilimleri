import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Veri toplayan her formda, gönder butonunun üstünde gösterilen bilgilendirme. */
export default function KvkkNote({ className }: { className?: string }) {
  const link = 'underline underline-offset-2 hover:text-primary transition-colors';
  return (
    <p className={cn('text-xs leading-relaxed text-slate-500 dark:text-white/45', className)}>
      Formu göndererek paylaştığınız bilgilerin, size dönüş yapılması amacıyla{' '}
      <Link href="/tr/kvkk-aydinlatma-metni" target="_blank" className={link}>
        KVKK Aydınlatma Metni
      </Link>{' '}
      kapsamında işleneceğini bildiğinizi kabul edersiniz. Ayrıntılar için{' '}
      <Link href="/tr/gizlilik-politikasi" target="_blank" className={link}>
        Gizlilik ve Çerez Politikası
      </Link>
      &apos;nı inceleyebilirsiniz.
    </p>
  );
}
