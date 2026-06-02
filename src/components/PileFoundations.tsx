/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Home, Compass, Anchor, Hammer, Layers, ShieldCheck } from 'lucide-react';

interface PileFoundationsProps {
  onOrderClick: (title: string, price: string) => void;
}

export default function PileFoundations({ onOrderClick }: PileFoundationsProps) {
  const items = [
    {
      title: 'ФУНДАМЕНТ НА СВАЯХ',
      price: 'от 17572 руб.',
      rawPrice: 17572,
      imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=500&q=80',
      description: 'Базовый силовой каркас для любых типов ИЖС построек на винтовых свих серии СВС.',
    },
    {
      title: 'СВАИ ПОД ДОМ',
      price: 'от 20613 руб.',
      rawPrice: 20613,
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=80',
      description: 'Капитальный сверхпрочный фундамент под жилые коттеджи из бруса, блоков и каркаса.',
    },
    {
      title: 'БАНЯ НА СВАЯХ',
      price: 'от 16123 руб.',
      rawPrice: 16123,
      imageUrl: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=500&q=80',
      description: 'Влагонепроницаемый быстровозводимый фундамент для бань и саун с отводом коммуникаций.',
    },
    {
      title: 'ПИРС НА СВАЯХ',
      price: 'от 11869 руб.',
      rawPrice: 11869,
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80',
      description: 'Гидроизолированные опоры для пирсов, причалов и мостиков в болотистых водоемах ХМАО.',
    },
    {
      title: 'СВАИ ПОД ЗАБОР',
      price: 'от 13460 руб.',
      rawPrice: 13460,
      imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=500&q=80',
      description: 'Надежное ограждение территории, устойчивое к сильным ветровым нагрузкам пучения.',
    },
    {
      title: 'ТЕРРАСА НА СВАЯХ',
      price: 'от 12123 руб.',
      rawPrice: 12123,
      imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=500&q=80',
      description: 'Легкие изящные опоры для возведения веранд, открытых настилов и беседок.',
    },
    {
      title: 'ЦОКОЛЬ НА СВАЯХ',
      price: 'от 15327 руб.',
      rawPrice: 15327,
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80',
      description: 'Облицовка и утепление цокольной части винтового фундамента под ключ.',
    },
    {
      title: 'ГАРАЖ НА СВАЯХ',
      price: 'от 14164 руб.',
      rawPrice: 14164,
      imageUrl: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=500&q=80',
      description: 'Стабильные полы и стены для стоянки легковых и грузовых авто любой массы.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-wider uppercase font-sans">
          Свайные Фундаменты
        </h2>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -6 }}
            className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between group h-full"
          >
            {/* Title Section */}
            <div className="p-4 bg-slate-50 border-b border-rose-100 text-center">
              <h3 className="text-sm font-black text-orange-600 tracking-wide uppercase">
                {item.title}
              </h3>
            </div>

            {/* Image display with floating price tag */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
              {/* Badged Price Sticker tag */}
              <div className="absolute bottom-3 left-3 bg-orange-500 text-white font-mono text-xs font-black px-3 py-1.5 rounded-lg shadow-md border-r-4 border-orange-600">
                {item.price}
              </div>
            </div>

            {/* Description details */}
            <div className="p-4 flex-1 flex flex-col justify-between text-xs text-slate-500 font-semibold leading-relaxed">
              <p className="mb-4">{item.description}</p>
            </div>

            {/* CTA Buy Button */}
            <button
              onClick={() => onOrderClick(item.title, item.price)}
              className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-black text-xs uppercase tracking-widest py-3.5 transition-colors duration-200 cursor-pointer text-center select-none"
            >
              ЗАКАЗАТЬ
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
