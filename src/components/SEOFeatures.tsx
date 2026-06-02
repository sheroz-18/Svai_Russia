/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { faqList, reviews } from '../data/products';
import { HelpCircle, ChevronDown, ChevronUp, Star, MessageSquareCode, BadgeAlert } from 'lucide-react';

export default function SEOFeatures() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="seo-features-section" class="max-w-7xl mx-auto px-4 py-12 space-y-16">
      
      {/* 1. FAQS ACCORDION SECTION (FOR DENSE ORGANIC SEO SEARCHES) */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Intro FAQ */}
        <div class="lg:col-span-4 space-y-4">
          <div class="p-3 bg-orange-100 text-orange-600 rounded-lg w-fit shrink-0">
            <HelpCircle class="w-6 h-6" />
          </div>
          <h2 class="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            Полезная информация для заказчиков Сибири
          </h2>
          <p class="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
            Мы собрали самые популярные вопросы застройщиков Сургута и ХМАО относительно несущих параметров винтовых свай СВС, сибирских грунтов и особенностей зимнего монтажа.
          </p>
          <div class="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-start space-x-2 text-xs text-slate-500 font-medium">
            <BadgeAlert class="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
            <span>
              Все ответы подготовлены главным инженером-технологом завода СК «РусВинт» в соответствии со сводом правил СП 50-102-2003.
            </span>
          </div>
        </div>

        {/* Right FAQ Accordion Rows */}
        <div class="lg:col-span-8 bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                class="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
                id={`faq-accordion-item-${idx}`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  class="w-full flex items-center justify-between text-left py-2 font-bold text-slate-900 hover:text-orange-500 transition-colors text-sm sm:text-base cursor-pointer focus:outline-none"
                >
                  <span class="pr-4">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp class="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown class="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>

                <div
                  class={`transition-all overflow-hidden duration-300 ${
                    isOpen ? 'max-h-96 opacity-100 mt-2.5' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p class="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold bg-slate-50 p-4 rounded-lg border border-slate-100/50">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CUSTOMER REVIEW TESTIMONIALS SECTION */}
      <div class="space-y-8">
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <span class="text-orange-500 font-bold text-xs uppercase tracking-widest">Честные отзывы ХМАО</span>
          <h3 class="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Отзывы владельцев о фундаментах Русский Винт
          </h3>
          <p class="text-slate-500 text-xs sm:text-sm font-medium">
            Мы собираем реальные отзывы жителей Сургута, Нефтеюганска и Лянтора после испытаний наших фундаментов зимними морозами пучения.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div 
              key={rev.id} 
              class="bg-white p-6 rounded-xl border border-slate-100 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              id={`review-card-${rev.id}`}
            >
              <div class="space-y-3">
                {/* Rating score stars */}
                <div class="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} class="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Text block */}
                <p class="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                  «{rev.text}»
                </p>
              </div>

              {/* Author and localized coordinates */}
              <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span class="block font-bold text-slate-900 text-xs sm:text-sm">{rev.author}</span>
                  <span class="block text-[10px] text-slate-400 font-mono mt-0.5">{rev.location}</span>
                </div>
                <div class="text-right">
                  <span class="block text-[9px] bg-slate-100 text-slate-500 font-bold uppercase px-2 py-0.5 rounded font-sans tracking-wide">
                    {rev.buildingType}
                  </span>
                  <span class="block text-[9px] text-slate-400 font-mono mt-1 font-semibold">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
