'use client';

import React from 'react';
import Reveal from '@/components/ui/reveal';
import { MAPS } from '@/config/site';

export default function LocationMap() {
  return (
    <section className="w-full h-[450px] relative overflow-hidden group bg-background">
      <iframe
        src={MAPS.embed}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        // invert yalnızca koyu temada: açık temada harita ters (negatif)
        // görünüyordu. Hover'da filtre tamamen kalkıyor.
        className="grayscale contrast-125 dark:invert-[.9] transition-all duration-1000 group-hover:grayscale-0 group-hover:invert-0 group-hover:contrast-100"
        title="Zekeriyaköy Nazmi Arıkan Fen Bilimleri konumu – Google Haritalar"
      />
      
      {/* Sanatsal Geçiş Katmanları */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.9)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background via-background/80 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
      
      {/* Konum Etiketi */}
      <Reveal className="absolute bottom-12 left-12 p-6 rounded-3xl bg-background/95 border border-black/10 dark:border-white/10 pointer-events-none z-20 hidden md:block">
        <div className="text-primary-light font-bold text-xs uppercase tracking-widest mb-2">Konum</div>
        <div className="text-slate-900 dark:text-white font-medium">Kilyos Caddesi No: 238/2, Uskumruköy</div>
        <div className="text-slate-500 dark:text-white/40 text-sm font-light">Sarıyer / İstanbul</div>
      </Reveal>
    </section>
  );
}
