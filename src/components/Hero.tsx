/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Sparkles, Truck, Users, ArrowRight, Table } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  const stats = [
    { value: '80+ лет', label: 'Срок службы свай по паспорту' },
    { value: '1 день', label: 'Монтаж свайного поля под ключ' },
    { value: '3,500+', label: 'Разработанных проектов в ХМАО' },
    { value: '100%', label: 'Контроль сварного шва по ГОСТ' }
  ];

  const features = [
    {
      icon: <Shield class="w-6 h-6 text-orange-500" />,
      title: 'Собственное заводское производство',
      description: 'Изготавливаем продукцию на автоматизированных линиях из новых стальных труб ведущих холдингов РФ (Северсталь, НЛМК). Никакого б/у или лежалого проката.'
    },
    {
      icon: <Sparkles class="w-6 h-6 text-orange-500" />,
      title: 'Усиленная защита от коррозии',
      description: 'Все изделия обрабатываются струйным методом от окалины и покрываются двухкомпонентным полиуретановым грунтом толщиной более 120 мкм. Сваи не гниют в суровых кислых сургутских почвах.'
    },
    {
      icon: <Truck class="w-6 h-6 text-orange-500" />,
      title: 'Свой парк спецтехники и доставки',
      description: 'Доставим заказ манипуляторами прямо на ваш строительный объект в Сургуте, Нефтеюганске, Когалыме или Лянторе. Монтаж ямобурами или ручными гидровращателями.'
    },
    {
      icon: <Users class="w-6 h-6 text-orange-500" />,
      title: 'Инженеры высшей квалификации',
      description: 'Бесплатный расчет нагрузок и помощь в планировании свайного поля. Выезжаем на пробное закручивание, определяем плотный несущий слой почвы для уверенного монтажа.'
    }
  ];

  return (
    <div id="hero-section" class="relative overflow-hidden bg-slate-900 text-white selection:bg-orange-500 selection:text-white">
      {/* Background Graphic Accents */}
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.12),transparent_45%)]"></div>
      <div class="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Grid Pattern Background */}
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#33415510_1px,transparent_1px),linear-gradient(to_bottom,#33415510_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div class="max-w-7xl mx-auto px-4 pt-16 pb-20 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div class="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Promo Badge */}
            <div class="inline-flex items-center space-x-2 bg-orange-500/10 border border-orange-500/30 px-3.5 py-1.5 rounded-full text-orange-400 text-xs font-semibold tracking-wide uppercase leading-none">
              <span>Прямые поставки от завода РусВинт</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Винтовые сваи в Сургуте <br />
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
                по цене производителя
              </span>
            </h1>

            <p class="text-slate-300 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Продажа сертифицированных винтовых свай СВС и оголовков с доставкой по ХМАО и ЯНАО. Профессиональный монтаж фундаментов под ключ за 1 день с гарантией на прочность 5 лет.
            </p>

            {/* Quick Actions */}
            <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-to-calculator-btn"
                onClick={() => setActiveTab('calculator')}
                class="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold px-8 py-4.5 rounded-lg text-base transform hover:-translate-y-0.5 transition-all shadow-lg hover:shadow-orange-500/30 cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Онлайн-калькулятор фундамента</span>
                <ArrowRight class="w-5 h-5" />
              </button>
              
              <button
                id="hero-to-catalog-btn"
                onClick={() => setActiveTab('catalog')}
                class="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold px-8 py-4.5 rounded-lg text-base transition-colors border border-slate-700 hover:border-slate-600 shadow-md cursor-pointer flex items-center justify-center space-x-2"
              >
                <Table class="w-5 h-5 text-orange-400" />
                <span>Открыть Каталог</span>
              </button>
            </div>

            {/* Micro Advantages */}
            <div class="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-sm text-slate-400 font-medium font-sans">
              <span class="flex items-center space-x-1.5"><span class="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> <span>Заводская сталь ГОСТ</span></span>
              <span class="flex items-center space-x-1.5"><span class="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> <span>Двухкомпактная окраска</span></span>
              <span class="flex items-center space-x-1.5"><span class="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> <span>Паспорт качества ОТК</span></span>
            </div>
          </div>

          {/* Hero Right Media (Engineering Layout Schema Render) */}
          <div class="lg:col-span-5 relative mt-6 lg:mt-0">
            <div class="bg-gradient-to-br from-slate-800 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-700/80 shadow-2xl relative overflow-hidden backdrop-blur-md">
              <div class="absolute top-0 right-0 p-4 font-mono text-[9px] text-orange-500/40 tracking-widest uppercase">
                BluePrint v2.8
              </div>

              {/* Title inside schematic */}
              <div class="mb-6 pb-4 border-b border-slate-700/50">
                <span class="text-xs font-bold text-orange-400 uppercase tracking-wider font-mono">Схема СВС-108/3000</span>
                <h3 class="text-lg font-bold text-white mt-1">Винтовая свая однолопастная</h3>
              </div>

              {/* Graphical representation of screw pile */}
              <div class="relative py-8 flex flex-col items-center justify-center">
                {/* Pile Cap Indicator */}
                <div class="w-24 h-4 bg-orange-500 rounded-sm relative shadow-inner z-10">
                  <span class="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-orange-400 uppercase tracking-widest font-mono">Оголовок</span>
                </div>
                {/* Steel adapter cap */}
                <div class="w-16 h-3 bg-slate-700 rounded-sm"></div>
                {/* Screw Pipe Shaft */}
                <div class="w-8 h-44 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 relative flex items-center justify-center border-x border-slate-600 shadow-md">
                  <div class="absolute top-1/2 -translate-y-1/2 w-0.5 h-full bg-white/10"></div>
                  <span class="absolute left-10 text-[10px] text-slate-400 font-mono tracking-wider font-semibold">Ø 108 мм</span>
                  <span class="absolute right-10 top-1/3 text-[10px] text-slate-400 font-mono tracking-wider font-semibold">t = 4.0 мм</span>
                </div>
                {/* Screw Blade helix */}
                <div class="relative w-full flex justify-center -mt-6">
                  {/* Visual helix propeller wing left */}
                  <div class="w-14 h-3 bg-gradient-to-tl from-orange-600 to-orange-400 rounded-l-full transform -rotate-12 origin-right shadow-lg"></div>
                  {/* Shaft tail tip */}
                  <div class="w-8 h-8 bg-gradient-to-b from-slate-700 to-slate-900 border-x border-b border-slate-600 relative z-10 shadow-lg" style={{ clipPath: 'polygon(100% 0, 0 0, 50% 100%)' }}></div>
                  {/* Visual helix propeller wing right */}
                  <div class="w-14 h-3 bg-gradient-to-tr from-orange-600 to-orange-400 rounded-r-full transform rotate-12 origin-left shadow-lg"></div>
                  
                  <span class="absolute top-6 left-1/2 -translate-x-1/2 mt-1 text-[10px] text-orange-400 font-mono font-bold uppercase tracking-wider">Лопасть Ø 300 мм</span>
                </div>
              </div>

              {/* Schematic Specifications */}
              <div class="mt-4 pt-4 border-t border-slate-700/50 grid grid-cols-2 gap-4 text-xs font-mono text-slate-400">
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-semibold">Несущая способность</p>
                  <p class="text-sm font-bold text-slate-200 mt-0.5">до 7.5 тонн</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-semibold">Марка стали ствола</p>
                  <p class="text-sm font-bold text-slate-200 mt-0.5">Ст3сп5 (Новый прокат)</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-semibold">Длина опоры</p>
                  <p class="text-sm font-bold text-slate-200 mt-0.5">1500 – 6000 мм</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-semibold">Угол конуса острия</p>
                  <p class="text-sm font-bold text-slate-200 mt-0.5">60° (Точный рез)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Counter Section */}
      <div class="bg-slate-950/80 py-8 border-y border-slate-800">
        <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((stat, i) => (
            <div key={i} class="space-y-1">
              <p class="text-3xl md:text-4xl font-extrabold text-orange-500 tracking-tight font-mono">{stat.value}</p>
              <p class="text-xs md:text-sm text-slate-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Production & Factory Details Section */}
      <div class="bg-white text-slate-900 py-16 md:py-20">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span class="text-orange-500 font-bold text-sm uppercase tracking-wider">Преимущества завода Русский Винт</span>
            <h2 class="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Почему 9 из 10 застройщиков Сургута заказывают свайный фундамент у нас
            </h2>
            <p class="text-slate-600 text-base md:text-lg leading-relaxed">
              Мы не перепродаем продукцию сторонних цехов. Мы контролируем каждый технологический шаг: от раскроя стального листа до готового фундамента на вашем объекте.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {features.map((feat, i) => (
              <div key={i} class="flex items-start space-x-4 bg-slate-50 p-6 sm:p-8 rounded-xl border border-slate-100/80 shadow-xs hover:shadow-md hover:border-slate-200/60 transition-all duration-300">
                <div class="p-3 bg-orange-100 rounded-lg shrink-0">
                  {feat.icon}
                </div>
                <div class="space-y-2">
                  <h3 class="text-lg md:text-xl font-bold text-slate-900">{feat.title}</h3>
                  <p class="text-slate-600 text-sm md:text-base leading-relaxed">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
