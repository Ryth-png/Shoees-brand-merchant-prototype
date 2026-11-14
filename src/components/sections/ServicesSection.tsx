import React from 'react';
import { Ruler, Sparkles, RefreshCw, Truck, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ServicesSection() {
  const iconMap: Record<string, React.ReactNode> = {
    ruler: <Ruler className="w-6 h-6" />,
    sparkles: <Sparkles className="w-6 h-6" />,
    'refresh-cw': <RefreshCw className="w-6 h-6" />,
    truck: <Truck className="w-6 h-6" />,
  };

  const colorVariants: Record<string, { bg: string; text: string; link: string }> = {
    primary: {
      bg: 'bg-primary-container',
      text: 'text-on-primary',
      link: 'text-primary hover:text-primary-container',
    },
    secondary: {
      bg: 'bg-secondary-container',
      text: 'text-on-secondary',
      link: 'text-secondary-container hover:text-secondary',
    },
    tertiary: {
      bg: 'bg-tertiary-container',
      text: 'text-on-tertiary',
      link: 'text-tertiary-container hover:text-primary',
    },
  };

  return (
    <section id="layanan" className="w-full py-20 lg:py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">
              Standar Pelayanan Utama
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              Layanan Eksklusif {siteConfig.name}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Pengalaman berbelanja sepatu yang lebih personal, aman, transparan, dan
            tanpa rasa khawatir mulai dari konsultasi ukuran hingga pengiriman kilat.
          </p>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service) => {
            const variant = colorVariants[service.variant] || colorVariants.primary;
            return (
              <div
                key={service.id}
                className="flex flex-col bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-surface-container-high/60 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${variant.bg} ${variant.text} flex items-center justify-center mb-6 shadow-sm`}
                >
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-base font-bold text-on-surface mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed flex-grow">
                  {service.description}
                </p>
                <div
                  className={`mt-6 pt-2 flex items-center ${variant.link} text-xs font-bold gap-1.5 cursor-pointer`}
                >
                  <span>{service.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

