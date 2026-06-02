/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Clock, ShieldCheck, HeartPulse } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // JSON-LD dynamic script markup to inject in DOM body for search spiders (Google, Yandex etc.)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'РусВинт Сургут - Завод винтовых свай',
    'image': 'https://surgut.rusvint.ru/images/factory-rendered.png',
    '@id': 'https://surgut.rusvint.ru',
    'url': 'https://surgut.rusvint.ru',
    'telephone': '+73462779234',
    'priceRange': '₽₽',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Индустриальная улица, 21/1',
      'addressLocality': 'Сургут',
      'addressRegion': 'Ханты-Мансийский автономный округ - Югра',
      'postalCode': '628400',
      'addressCountry': 'RU'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 61.2541,
      'longitude': 73.4124
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      'opens': '08:00',
      'closes': '20:00'
    },
    'sameAs': [
      'https://vk.com/rusvint_surgut',
      'https://t.me/rusvint_ru'
    ]
  };

  return (
    <footer id="app-footer" class="bg-slate-900 text-slate-400 text-xs py-12 border-t border-slate-800">
      
      {/* Inject Schema JSON-LD seamlessly for excellent crawlability */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
        
        {/* Foot Col 1: Brand description details */}
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center space-x-2.5">
            <span class="text-white text-base font-black tracking-tight uppercase">РусВинт Сургут</span>
            <span class="bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.2 rounded font-sans leading-none uppercase">Завод</span>
          </div>
          <p class="text-slate-400 text-xs leading-relaxed max-w-sm font-semibold">
            Проектирование, сертифицированное автоматизированное производство и профессиональная установка винтовых свай СВС и СВСД по стандартам ГОСТ в Тюменской области, ХМАО и ЯНАО.
          </p>
          <div class="flex items-center space-x-2 text-[10px] text-orange-400 font-bold uppercase tracking-wider">
            <ShieldCheck class="w-4 h-4 shrink-0 text-orange-500" />
            <span>Официальная письменная гарантия 5 лет</span>
          </div>
        </div>

        {/* Foot Col 2: Navigation Links */}
        <div class="md:col-span-3 space-y-4">
          <h4 class="text-white text-xs font-black uppercase tracking-wider font-mono">
            Карта продукции
          </h4>
          <ul class="space-y-2 font-medium font-sans">
            <li>
              <button onClick={() => setActiveTab('catalog')} class="hover:text-white transition-colors cursor-pointer text-left">
                Однолопастные сваи СВС
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('catalog')} class="hover:text-white transition-colors cursor-pointer text-left">
                Двухлопастные сваи СВСД
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('catalog')} class="hover:text-white transition-colors cursor-pointer text-left">
                Стальные оголовки ОГ
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('calculator')} class="hover:text-white transition-colors cursor-pointer text-left">
                Калькулятор сметы
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('services')} class="hover:text-white transition-colors cursor-pointer text-left">
                Монтажные услуги под ключ
              </button>
            </li>
          </ul>
        </div>

        {/* Foot Col 3: Technical Coordinates */}
        <div class="md:col-span-4 space-y-4">
          <h4 class="text-white text-xs font-black uppercase tracking-wider font-mono">
            Контакты в Сургуте
          </h4>
          <ul class="space-y-2.5 text-xs text-slate-400 font-semibold leading-relaxed">
            <li class="flex items-start space-x-2.5">
              <MapPin class="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>г. Сургут, Индустриальная улица, 21/1. Здание Офиса продаж РусВинт.</span>
            </li>
            <li class="flex items-center space-x-2.5">
              <Phone class="w-4 h-4 text-orange-500 shrink-0" />
              <a href="tel:+73462779234" class="text-slate-300 hover:text-white transition-colors font-mono font-bold">
                +7 (3462) 77-92-34
              </a>
            </li>
            <li class="flex items-center space-x-2.5">
              <Mail class="w-4 h-4 text-orange-500 shrink-0" />
              <a href="mailto:surgut@rusvint.ru" class="text-slate-300 hover:text-white transition-colors font-mono">
                surgut@rusvint.ru
              </a>
            </li>
            <li class="flex items-center space-x-2.5">
              <Clock class="w-4 h-4 text-orange-500 shrink-0" />
              <span>Дежурные менеджеры — ежедневно: с 08:00 до 20:00</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom credits block */}
      <div class="max-w-7xl mx-auto px-4 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 font-semibold space-y-4 md:space-y-0">
        <div>
          <span>© {currentYear} Завод винтовых свай «РусВинт Сургут». Все права защищены.</span>
        </div>
        <div class="flex items-center space-x-4">
          <a href="#" class="hover:text-slate-300 transition-colors">Политика конфиденциальности</a>
          <a href="#" class="hover:text-slate-300 transition-colors">Пользовательское соглашение</a>
          <span class="text-[9px] font-mono text-slate-600">v3.5.0-react</span>
        </div>
      </div>
    </footer>
  );
}
