'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function NewsSection() {
  const [articles, setArticles] = useState<any[]>(siteConfig.featuredNews);

  useEffect(() => {
    const fetchLiveNews = async () => {
      try {
        const res = await fetch('/api/news');
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            setArticles(json.data);
          }
        }
      } catch (err) {
        // Fallback to static articles from siteConfig
      }
    };
    fetchLiveNews();
  }, []);

  return (
    <section id="berita" className="w-full py-20 lg:py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-2 block">
              Editorial & Sorotan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              Kabar & Inspirasi Gaya
            </h2>
          </div>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Ikuti perkembangan inovasi material, peluncuran edisi terbatas, tren
            sneakerhead urban, dan kolaborasi kreatif studio {siteConfig.name}.
          </p>
        </div>

        {/* Dynamic Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {articles.map((post) => (
            <article
              key={post.id}
              className="flex flex-col rounded-2xl bg-surface-container-lowest overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-surface-container-high/60"
            >
              <div className="relative w-full h-52 bg-surface-container overflow-hidden">
                <Image
                  src={post.thumbnail_path || post.image || '/images/hero-sneaker.png'}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-secondary-container text-on-secondary text-xs font-bold uppercase shadow-sm">
                  {post.category || 'Berita'}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-on-surface-variant text-xs mb-2.5">
                  <Calendar className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span>
                    {post.date ||
                      (post.created_at
                        ? new Date(post.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })
                        : 'Terbaru')}
                  </span>
                  <span>•</span>
                  <span>{post.readTime || '3 Menit Baca'}</span>
                </div>

                <h3 className="text-base font-bold text-on-surface mb-2.5 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-3 mb-6 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="inline-flex items-center gap-1.5 text-primary text-xs font-bold group-hover:text-secondary-container transition-colors">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Action Button Centered */}
        <div className="flex justify-center">
          <Link
            href="#berita"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary text-sm font-bold transition-all shadow-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>Lihat Semua Berita & Artikel</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
