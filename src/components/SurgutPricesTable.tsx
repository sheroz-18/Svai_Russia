/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, HelpCircle } from 'lucide-react';

interface SurgutPricesTableProps {
  onOrderClick: (title: string, price: string) => void;
  onGoToCatalog: () => void;
}

export default function SurgutPricesTable({ onOrderClick, onGoToCatalog }: SurgutPricesTableProps) {
  const tableData = [
    { diameter: '57 мм.', price: '1083 руб.', install: '920 руб.', desc: 'Для легких заборов и ограждений' },
    { diameter: '76 мм.', price: '1308 руб.', install: '1022 руб.', desc: 'Для веранд, беседок и пирсов' },
    { diameter: '89 мм.', price: '1359 руб.', install: '1022 руб.', desc: 'Для бань, пристроек и гаражей' },
    { diameter: '108 мм. (ст. 3.5 мм)', price: '1583 руб.', install: '1022 руб.', desc: 'Для каркасных и деревянных домов' },
    { diameter: '108 мм. (ст. 4.0 мм)', price: '1640 руб.', install: '1022 руб.', desc: 'Для блочных и тяжелых строений' },
    { diameter: '133 мм.', price: '2400 руб.', install: '1230 руб.', desc: 'Для промышленных опор и ангаров' },
  ];

  const handleOrder = (row: typeof tableData[0]) => {
    onOrderClick(`Свая ${row.diameter}`, `от ${row.price} + монтаж от ${row.install}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Table Header Section */}
      <div className="text-center mb-8 space-y-2">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-slate-800 tracking-tight uppercase">
          ЦЕНЫ НА ВИНТОВЫЕ СВАИ СУРГУТ В МАЕ
        </h2>
        <div className="w-16 h-1 bg-orange-500 mx-auto mt-2 rounded-full"></div>
        <p className="text-xs text-slate-500 font-semibold max-w-lg mx-auto leading-relaxed">
          Актуальная стоимость качественных свай от завода «Русский Винт» и профессионального монтажа за одну смену.
        </p>
      </div>

      {/* Styled Responsive Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-md overflow-hidden">
        {/* Table Head (Orange styled row matching the exact look from the mockup, only with modern typography) */}
        <div className="grid grid-cols-3 bg-orange-500 text-white font-black text-xs md:text-sm uppercase tracking-wider text-center py-4.5 border-b border-orange-600">
          <div className="py-1">Диаметр сваи</div>
          <div className="py-1 border-x border-orange-400">Цена сваи от</div>
          <div className="py-1">Цена монтажа от</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-slate-100">
          {tableData.map((row, idx) => (
            <div 
              key={idx} 
              className="grid grid-cols-3 items-center text-center text-xs md:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors py-4 px-1"
            >
              {/* Diameter Column */}
              <div className="space-y-1">
                <span className="text-slate-900 font-black font-sans">{row.diameter}</span>
                <span className="hidden md:block text-[10px] text-slate-400 font-normal">{row.desc}</span>
              </div>

              {/* Pile Price Column */}
              <div className="text-orange-600 font-black font-mono">
                {row.price}
              </div>

              {/* Install Price Column */}
              <div className="flex flex-col md:flex-row items-center justify-center space-y-1.5 md:space-y-0 md:space-x-3">
                <span className="font-mono text-slate-600">{row.install}</span>
                <button
                  onClick={() => handleOrder(row)}
                  className="bg-orange-500 hover:bg-orange-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer uppercase tracking-tight"
                >
                  Заказать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA to explore more in the full Catalog */}
      <div className="mt-6 text-center space-y-3">
        <p className="text-xs text-slate-400 font-medium">
          * Цены указаны со скидкой за объем напрямую с производства. Возможен расчет свай нестандартной длины (до 12 метров).
        </p>
        <button
          onClick={onGoToCatalog}
          className="inline-flex items-center space-x-2 text-xs md:text-sm font-extrabold text-blue-600 hover:text-orange-500 transition-colors uppercase tracking-wider group"
        >
          <span>Перейти в полный интерактивный каталог</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
