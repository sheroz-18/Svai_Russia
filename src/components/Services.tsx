/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Hammer, AlertTriangle, ArrowRight, CheckCircle, Flame, Grid } from 'lucide-react';

export default function Services() {
  const [testBookingName, setTestBookingName] = useState('');
  const [testBookingPhone, setTestBookingPhone] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const steps = [
    {
      num: '01',
      title: 'Разметка и выравнивание осей',
      desc: 'Инженер размечает территорию участка согласно утвержденному свайному плану. Углы ортогонируют точными геометрическими измерениями; перепады высот фиксируются лазерным нивелиром.'
    },
    {
      num: '02',
      title: 'Профессиональное завинчивание',
      desc: 'Погружение свай СВС производится ниже расчетного уровня глубины промерзания почвы в Сургуте (~2.2 метра). Мы закручиваем машинным способом (с гидравлическим контролем момента упора) или вручную.'
    },
    {
      num: '03',
      title: 'Подрезка по лазерному горизонту',
      desc: 'После погружения все свайные стволы срезаются в единый горизонтальный уровень при помощи ротационного лазерного прибора. Допустимая погрешность — не более 2 мм.'
    },
    {
      num: '04',
      title: 'Заполнение бетоном полости',
      desc: 'Внутренняя труба заливается цементным раствором марки М300 или засыпается сухой цементно-песчаной смесью (ЦПС). Это исключает доступ кислорода и полностью предохраняет сталь от внутренней коррозии.'
    },
    {
      num: '05',
      title: 'Монтаж оголовков и защитный лак',
      desc: 'На сваи надеваются и привариваются стальные оголовки (150х150 или 200х200 мм). Все сварные швы зачищаются от шлака и тщательно обрабатываются цинконаполненной грунтовкой против ржавчины.'
    }
  ];

  const handleTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testBookingName || !testBookingPhone) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setTestBookingName('');
      setTestBookingPhone('');
    }, 4500);
  };

  return (
    <div id="services-section" class="max-w-7xl mx-auto px-4 py-12 space-y-16">
      
      {/* 1. SECTION INTRODUCTION */}
      <div class="text-center max-w-3xl mx-auto space-y-3">
        <span class="text-orange-500 font-bold text-xs uppercase tracking-widest">Профессиональное ИЖС строительство</span>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          Монтаж свайно-винтового фундамента в Сургуте за 1 день
        </h2>
        <p class="text-slate-600 text-sm md:text-base leading-relaxed">
          Суровый сибирский климат диктует повышенные требования к фундаментам. Мы монтируем опоры строго по строительным регламентам ГОСТ и СНиП, гарантируя вековую прочность вашего строения.
        </p>
      </div>

      {/* 2. CHRONOLOGICAL PROCESS STEPS */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {steps.map((st, i) => (
          <div key={i} class="bg-white p-5 rounded-xl border border-slate-100 shadow-xs relative flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
            <span class="text-3xl font-black font-mono text-slate-200 block border-b border-slate-100 pb-2">
              {st.num}
            </span>
            <div class="space-y-1.5 flex-1">
              <h3 class="text-base font-bold text-slate-900 leading-tight">{st.title}</h3>
              <p class="text-slate-500 text-xs leading-relaxed font-semibold">{st.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. METAL ROSTWERK ACCENT */}
      <div class="bg-slate-900 rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-850 relative overflow-hidden text-white">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.1),transparent_40%)]"></div>
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div class="lg:col-span-8 space-y-4 text-center lg:text-left">
            <span class="text-orange-400 font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1.5">
              <Flame class="w-4 h-4 text-orange-400" />
              <span>Ростверк повышенной жесткости</span>
            </span>
            <h3 class="text-2xl md:text-3xl font-black text-white leading-tight">
              Силовая обвязка металлом для сложных ИЖС участков
            </h3>
            <p class="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
              Если высота выступающей части свай на уклоне превышает 50–60 см, либо грунт имеет высокую водонасыщенность, мы монтируем горизонтальную и диагональную связь металлическим уголком или силовым швеллером марки П16/П20. Это фиксирует сваи и пресекает любые горизонтальные раскачивания.
            </p>
          </div>
          <div class="lg:col-span-4 flex justify-center">
            <div class="bg-slate-950 p-5 rounded-xl border border-slate-800 text-xs font-mono text-slate-400 w-full max-w-xs space-y-3.5 shadow-xl">
              <span class="text-orange-400 font-bold uppercase tracking-widest text-[9px] block">Типичные регламенты обвязки</span>
              <ul class="space-y-2 list-none">
                <li class="flex items-center space-x-2">
                  <CheckCircle class="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Уголок 50х50х5 — диагональный крепеж</span>
                </li>
                <li class="flex items-center space-x-2">
                  <CheckCircle class="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Швеллер П16/П18 — верхний пояс стен</span>
                </li>
                <li class="flex items-center space-x-2">
                  <CheckCircle class="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Профтруба 60х30 — легкие перегородки</span>
                </li>
              </ul>
              <span class="block bg-orange-500/10 text-orange-400 text-[10px] py-1 text-center font-bold border border-orange-500/20 rounded">
                Сварка под контролем НАКС
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. GEOLOGY TEST CONTRACTING CTA */}
      <div class="bg-orange-500/5 rounded-2xl p-6 sm:p-8 md:p-10 border border-orange-200 flex flex-col lg:flex-row justify-between items-center gap-8 shadow-xs">
        <div class="max-w-xl space-y-4">
          <div class="bg-orange-500/10 border border-orange-500/20 text-orange-600 text-xs px-3.5 py-1 rounded-full font-bold w-fit uppercase">
            Выезд инженера-технолога
          </div>
          <h3 class="text-2xl font-black text-slate-900 leading-tight">
            Заказать выездное пробное закручивание свай (Быстрая геология грунта)
          </h3>
          <p class="text-slate-600 text-sm leading-relaxed font-semibold">
            Стоимость услуги составляет <strong class="text-slate-900 font-bold font-mono">2,000 руб.</strong>, но при заказе последующего монтажа фундамента у нас эта сумма вносится как аванс и <strong class="text-orange-500 font-bold">услуга становится БЕСПЛАТНОЙ!</strong> Наш специалист приедет, произведет бурение, определит тип грунта и необходимый размер свай.
          </p>
        </div>

        {/* Action Form */}
        <div class="bg-white p-6 rounded-xl border border-orange-200/50 shadow-md w-full max-w-sm shrink-0">
          {!bookingSuccess ? (
            <form onSubmit={handleTestSubmit} class="space-y-4 font-sans">
              <span class="block text-xs font-black uppercase text-slate-700 tracking-wider">
                Заказать пробное закручивание
              </span>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Ваше Имя</label>
                <input
                  type="text"
                  required
                  value={testBookingName}
                  onChange={(e) => setTestBookingName(e.target.value)}
                  placeholder="Михаил"
                  class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Телефон *</label>
                <input
                  type="tel"
                  required
                  value={testBookingPhone}
                  onChange={(e) => setTestBookingPhone(e.target.value)}
                  placeholder="+7 (912) 456-78-90"
                  class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                />
              </div>
              <button
                type="submit"
                class="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition-colors shadow-md shadow-orange-500/10 cursor-pointer"
              >
                Оформить заявку за 2 000 ₽
              </button>
            </form>
          ) : (
            <div class="text-center py-6 flex flex-col items-center space-y-3">
              <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                <CheckCircle class="w-7 h-7" />
              </div>
              <h4 class="text-lg font-bold text-slate-900">Заявка зарегистрирована!</h4>
              <p class="text-xs text-slate-600 leading-relaxed max-w-xs font-semibold">
                Инженер завода свяжется с вами в течение 10 минут, согласует дату и точное время прибытия на ваш участок в Сургуте.
              </p>
              <span class="text-[10px] text-slate-400 font-mono animate-pulse">Ожидайте СМС уведомления...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
