import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Leaf, Cloud, Hammer } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function AboutSection() {
  const iconMap: Record<string, React.ReactNode> = {
    eco: <Leaf className="w-6 h-6" />,
    cloud: <Cloud className="w-6 h-6" />,
    hammer: <Hammer className="w-6 h-6" />,
  };

  return (
    <section id="tentang" className="w-full py-20 lg:py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">
            Warisan Lokal & Kualitas Dunia
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight mb-4">
            Dedikasi Craftsmanship & Inovasi Lokal
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            {siteConfig.description} Berawal dari sentra kerajinan sepatu legendaris di
            Bandung, kami memadukan ketelitian para artisan berpengalaman puluhan
            tahun dengan riset biomekanik ergonomi modern.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Artisan Visual Card */}
          <div className="lg:col-span-5 relative flex flex-col justify-end overflow-hidden rounded-3xl min-h-[420px] bg-surface-container shadow-sm group">
            <Image
              src="/images/artisan-workshop.png"
              alt="Pengrajin sepatu lokal Shoees di workshop Bandung"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/40 to-transparent" />
            <div className="relative z-10 p-8 text-white">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary text-xs font-bold uppercase mb-3 shadow-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Karya Anak Bangsa</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Ketelitian di Setiap Jahitan
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                Setiap pasang sepatu melewati lebih dari 48 langkah perakitan manual
                dengan inspeksi ketat untuk menjamin ketahanan masa pakai optimal.
              </p>
            </div>
          </div>

          {/* Right 3 Core Strengths */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {siteConfig.strengths.map((strength) => (
              <div
                key={strength.id}
                className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex items-start gap-5 border border-surface-container-high/60"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${strength.badgeColor}`}
                >
                  {iconMap[strength.icon] || <Leaf className="w-6 h-6" />}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-on-surface mb-1">
                    {strength.title}
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

