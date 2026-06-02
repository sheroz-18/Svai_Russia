/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ShieldCheck, Hammer, ArrowRight } from 'lucide-react';

interface InstallationServicesProps {
  onServiceClick: (serviceTitle: string, desc: string) => void;
}

export default function InstallationServices({ onServiceClick }: InstallationServicesProps) {
  const services = [
    {
      title: 'ЗАМЕНА ФУНДАМЕНТА ПОД КЛЮЧ',
      priceText: 'Цена от 11368 руб.',
      imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=500&q=80',
      description: 'Производим полноценную замену фундаментов любой сложности под готовыми деревянными строениями.',
    },
    {
      title: 'УСЛУГА - ПОДНЯТИЕ ДОМОВ',
      priceText: 'Расчет по проекту',
      imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=500&q=80',
      description: 'Быстрое и безопасное поднятие домов гидравлическими домкратами для реконструкции и усиления фундамента.',
    },
    {
      title: 'УСТАНОВКА ТЕРРАСЫ НА ВИНТОВЫХ ОПОРАХ',
      priceText: 'Оптом и в розницу',
      imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=500&q=80',
      description: 'Изготовление террасы любой сложности - достаточно заказать их в нашей компании в Сургуте со скидкой.',
    },
    {
      title: 'УСТАНОВКА СВАЙ',
      priceText: 'Монтаж за 1 день',
      imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=500&q=80',
      description: 'Профессиональная установка свайных изделий любой сложности и диаметра в Сургуте за одну рабочую смену.',
    },
    {
      title: 'КУПИТЬ ВОРОТА НА МЕТАЛЛИЧЕСКИХ ОПОРАХ',
      priceText: 'Цена от 7235 руб.',
      imageUrl: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=500&q=80',
      description: 'Установка винтовых изделий и откатных/распашных ворот за 1 день с гарантией качественного хода ворот.',
    },
    {
      title: 'МЕТАЛЛИЧЕСКИЕ СВАИ',
      priceText: 'Прямые цены завода',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80',
      description: 'Купить сертифицированные сваи винтовые из высококлассного сплава металла под ключ напрямую с завода в Сургуте.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header Accent */}
      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-black text-slate-700 tracking-wider uppercase font-sans">
          НЕ ТОЛЬКО ПРОДАЖА - УСЛУГИ ПО МОНТАЖУ
        </h2>
        <div className="w-16 h-1 bg-sky-500 mx-auto mt-2.5 rounded-full"></div>
      </div>

      {/* Grid containing 6 cards matching mockup aspect of 3-col Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((srv, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.015 }}
            onClick={() => onServiceClick(srv.title, srv.description)}
            className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col items-center justify-between text-center group h-full"
            id={`installation-service-${i}`}
          >
            {/* Title in striking bold deep blue / accent exactly like image */}
            <div className="mb-4">
              <h3 className="text-sm md:text-base font-extrabold text-blue-600 uppercase tracking-tight leading-snug group-hover:text-orange-500 transition-colors">
                {srv.title}
              </h3>
            </div>

            {/* Framed Image Container with slight outer border */}
            <div className="w-full aspect-[16/9] rounded-lg overflow-hidden bg-slate-100 border border-slate-200/60 shadow-inner relative">
              <img
                src={srv.imageUrl}
                alt={srv.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
              />
              {/* Badge text at the top corner of image indicating price */}
              <div className="absolute top-2 right-2 bg-slate-900/80 text-white font-mono text-[10px] uppercase font-bold px-2 py-1 rounded">
                {srv.priceText}
              </div>
            </div>

            {/* Description Text matching the original text form */}
            <div className="mt-4 flex-1">
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-semibold">
                {srv.description}
              </p>
            </div>

            {/* Tiny visual Arrow feedback indicators */}
            <div className="mt-4 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:text-orange-500 transition-colors uppercase tracking-wider space-x-1">
              <span>Запросить смету</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
