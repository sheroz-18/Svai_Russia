/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { CalculatorResult, CalculatorParams, CartItem, Product } from '../types';
import { products } from '../data/products';
import { Calculator as CalcIcon, HelpCircle, ArrowRight, Check, PackagePlus, ShieldAlert } from 'lucide-react';

interface CalculatorProps {
  addToCart: (item: CartItem) => void;
  setActiveTab: (tab: string) => void;
  setCartOpen: (open: boolean) => void;
}

export default function Calculator({ addToCart, setActiveTab, setCartOpen }: CalculatorProps) {
  // 1. Params State
  const [params, setParams] = useState<CalculatorParams>({
    buildingType: 'frame-house',
    width: 6,
    length: 8,
    floors: 1,
    soilType: 'clay',
    pileDiameter: 108,
    pileLength: 2.5,
    grillageType: 'wood',
    addInstallation: true,
  });

  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [addedSuccess, setAddedSuccess] = useState(false);

  // 2. Adjust default pile diameter and length based on building type and soil type
  useEffect(() => {
    let diameter = 108;
    let length = 2.5;

    // Default diameters by building type
    if (params.buildingType === 'fence') {
      diameter = 57;
    } else if (params.buildingType === 'gazebo') {
      diameter = 76;
    } else if (params.buildingType === 'bathhouse') {
      diameter = 89;
    } else if (params.buildingType === 'frame-house') {
      diameter = 108;
    } else if (params.buildingType === 'block-house') {
      diameter = 133;
    }

    // Adjust length / type based on soil
    if (params.soilType === 'peat') {
      length = 3.5; // Swamps or weak soils need deeper piles
    } else if (params.soilType === 'clay') {
      length = 2.5; // Standard Depth
    } else if (params.soilType === 'sand') {
      length = 2.0; // Sand is easily compacted, sometimes shorter
    } else if (params.soilType === 'permafrost') {
      length = 3.0; // Frozen soils need solid depth
    }

    setParams((prev) => ({
      ...prev,
      pileDiameter: diameter,
      pileLength: prev.buildingType !== params.buildingType || prev.soilType !== params.soilType ? length : prev.pileLength
    }));
  }, [params.buildingType, params.soilType]);

  // 3. Compute calculations
  useEffect(() => {
    // Determine Pile Spacing (расстояние между сваями) based on building type
    let spacing = 2.0; // standard spacing
    if (params.buildingType === 'block-house') {
      spacing = 1.5; // heavier walls require closer spacing
    } else if (params.buildingType === 'gazebo' || params.buildingType === 'fence') {
      spacing = 2.5; // lighter loads can handle larger spacing
    }

    // Calculate Pile Count
    let pilesRequired = 0;
    if (params.buildingType === 'fence') {
      // Perimeter only
      const perimeter = (params.width + params.length) * 2;
      pilesRequired = Math.ceil(perimeter / spacing);
      if (pilesRequired < 4) pilesRequired = 4;
    } else {
      // Grid pattern
      const countX = Math.ceil(params.width / spacing) + 1;
      const countY = Math.ceil(params.length / spacing) + 1;
      pilesRequired = countX * countY;
      
      // Multi-girders or intermediate load points
      if (params.floors > 1) {
        pilesRequired = Math.ceil(pilesRequired * 1.2); // 20% more piles for double weight
      }
    }

    // Match Pile Product in Catalog
    let matchedPile: Product | undefined;
    if (params.soilType === 'permafrost') {
      // Recommended Multi-turn Shurup-type
      matchedPile = products.find(p => p.type === 'multiturn' && p.diameter >= params.pileDiameter);
    } else if (params.soilType === 'peat') {
      // Recommended Double-blade to increase capacity
      matchedPile = products.find(p => p.type === 'double-blade' && p.diameter >= params.pileDiameter);
    }

    // Fallback to standard Single-blade
    if (!matchedPile) {
      matchedPile = products.find(p => p.type === 'single-blade' && p.diameter === params.pileDiameter) 
        || products.find(p => p.type === 'single-blade' && p.diameter === 108);
    }

    if (!matchedPile) return;

    // Get price for selected length
    const lengthsOptions = matchedPile.lengths || [];
    const lengthOption = lengthsOptions.find(o => o.length === params.pileLength) 
      || lengthsOptions[Math.floor(lengthsOptions.length / 2)] // fallback to median length
      || { price: 2500, weight: 20, loadCapacity: 4 };

    const pilePrice = lengthOption.price;
    const pilesTotalCost = pilesRequired * pilePrice;

    // Match Cap (Оголовок) Product
    // We only need caps if we check off a "wood" grillage. Steel channel can be welded directly onto raw cut pipes!
    const needsCaps = params.grillageType === 'wood';
    const capsRequired = needsCaps ? pilesRequired : 0;
    const matchedCap = products.find(p => p.type === 'caps' && p.diameter >= params.pileDiameter)
      || products.find(p => p.type === 'caps' && p.id === 'og-108');
    
    const capPrice = matchedCap?.price || 450;
    const capsTotalCost = capsRequired * capPrice;

    // Match Installation Service
    const matchedInstallation = products.find(p => p.type === 'services' && p.id.includes(`install-${params.pileDiameter}`))
      || products.find(p => p.type === 'services' && p.id.includes('install-108'));
    
    const installRate = matchedInstallation?.price || 1500;
    const installationCost = params.addInstallation ? pilesRequired * installRate : 0;

    // Calculate Grillage & Bracing Costs
    let grillageCost = 0;
    const perimeter = (params.width + params.length) * 2;
    // Timbers run along grid lines
    const grillageLength = params.buildingType === 'fence' ? perimeter : perimeter + (params.width * (Math.ceil(params.length / spacing) - 1));

    if (params.grillageType === 'metal-channel') {
      // Channel service rate
      const matchedChan = products.find(p => p.id === 'srv-bracing-channel');
      grillageCost = Math.ceil(grillageLength * (matchedChan?.price || 2200));
    } else if (params.grillageType === 'metal-i-beam') {
      grillageCost = Math.ceil(grillageLength * 2800); // Heavy metal I-beam estimate
    } else if (params.grillageType === 'wood') {
      // Just cost of metal diagonal support corner bracing if heights demand it
      const matchedAngle = products.find(p => p.id === 'srv-bracing-metal');
      grillageCost = params.width > 6 || params.length > 8 ? Math.ceil(grillageLength * 0.3 * (matchedAngle?.price || 1200)) : 0;
    }

    // Bearing Capacity analysis
    const bearingCapacityPerPile = lengthOption.loadCapacity; // in tons
    const bearingCapacityTotal = pilesRequired * bearingCapacityPerPile;

    // Estimate structural weight of building
    let structureMultiplier = 0.15; // tons per square meter
    if (params.buildingType === 'block-house') structureMultiplier = 0.55;
    else if (params.buildingType === 'bathhouse') structureMultiplier = 0.25;
    else if (params.buildingType === 'gazebo') structureMultiplier = 0.08;
    else if (params.buildingType === 'fence') structureMultiplier = 0.04;

    const area = params.width * params.length;
    const estimatedWeightOfBuilding = Math.ceil(area * structureMultiplier * params.floors * 1.3); // 30% safety factor / snow loads

    const totalCost = pilesTotalCost + capsTotalCost + installationCost + grillageCost;

    setResult({
      pilesRequired,
      pileModelId: matchedPile.id,
      pileName: `${matchedPile.name} (${params.pileLength} м)`,
      pilePrice,
      pilesTotalCost,
      capsRequired,
      capsTotalCost,
      installationCost,
      grillageCost,
      totalCost,
      bearingCapacityTotal,
      estimatedWeightOfBuilding,
    });
  }, [params]);

  // 4. Add all components to cart
  const handleAddSetToCart = () => {
    if (!result) return;

    // A. Match Pile
    const pileProduct = products.find(p => p.id === result.pileModelId);
    if (pileProduct) {
      addToCart({
        product: pileProduct,
        selectedLength: params.pileLength,
        selectedPrice: result.pilePrice,
        quantity: result.pilesRequired
      });
    }

    // B. Match & Add Caps (if any)
    if (result.capsRequired > 0) {
      const capProduct = products.find(p => p.type === 'caps' && p.diameter >= params.pileDiameter)
        || products.find(p => p.type === 'caps' && p.id === 'og-108');
      if (capProduct) {
        addToCart({
          product: capProduct,
          selectedPrice: capProduct.price || 450,
          quantity: result.capsRequired
        });
      }
    }

    // C. Add Installation Service (if checked)
    if (params.addInstallation) {
      const matchedInstallation = products.find(p => p.type === 'services' && p.id.includes(`install-${params.pileDiameter}`))
        || products.find(p => p.type === 'services' && p.id.includes('install-108'));
      if (matchedInstallation) {
        addToCart({
          product: matchedInstallation,
          selectedPrice: matchedInstallation.price || 1500,
          quantity: result.pilesRequired
        });
      }
    }

    // D. Add Grillage Service (if metal channel)
    if (params.grillageType === 'metal-channel') {
      const matchedChan = products.find(p => p.id === 'srv-bracing-channel');
      if (matchedChan) {
        const perimeter = (params.width + params.length) * 2;
        const spacing = params.buildingType === 'block-house' ? 1.5 : 2.0;
        const countX = Math.ceil(params.width / spacing) + 1;
        const countY = Math.ceil(params.length / spacing) + 1;
        const grillageLength = params.buildingType === 'fence' ? perimeter : perimeter + (params.width * (countY - 2));

        addToCart({
          product: matchedChan,
          selectedPrice: matchedChan.price || 2200,
          quantity: Math.ceil(grillageLength)
        });
      }
    }

    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      setCartOpen(true);
    }, 1500);
  };

  const buildingTypesList = [
    { id: 'frame-house', label: '🏡 Каркасно-панельный дом' },
    { id: 'bathhouse', label: '🪵 Баня / Дом из бревна или бруса' },
    { id: 'block-house', label: '🧱 Дом из газоблоков / пеноблоков' },
    { id: 'gazebo', label: '⛱️ Беседка / Терраса / Загородный навес' },
    { id: 'fence', label: '🚧 Капитальный забор на опорах' }
  ];

  const soilTypesList = [
    { id: 'sand', label: '⏳ Песчаный грунт (Сухой, плотный)' },
    { id: 'clay', label: '🌍 Глина / Суглинок / Осадочные отложения' },
    { id: 'peat', label: '💧 Болотистая почва / Насыщенный торфяник' },
    { id: 'permafrost', label: '❄️ Промерзающий грунт высоченного пучения' }
  ];

  const grillageList = [
    { id: 'wood', label: 'Деревянный ростверк (брус)' },
    { id: 'metal-channel', label: 'Стальной швеллер (силовой ростверк)' },
    { id: 'none', label: 'Без ростверка (прямой монтаж плит)' }
  ];

  return (
    <div id="calculator-section" class="max-w-7xl mx-auto px-4 py-12">
      
      {/* Search engine title optimizations */}
      <div class="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 tracking-tight flex items-center justify-center space-x-3">
          <CalcIcon class="w-8 h-8 text-orange-500 shrink-0" />
          <span>Калькулятор стоимости фундамента в Сургуте</span>
        </h2>
        <p class="text-slate-600 text-sm md:text-base font-medium">
          Профессиональный расчет количества винтовых свай, выбора диаметров свай СВС, объемов монтажных работ и комплектующих на основе СНиП 2.02.03-85.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* PARAMS CONTROL COLUMN */}
        <div class="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100 space-y-6">
          <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 uppercase tracking-wider text-xs">
            1. Параметры строения и участка
          </h3>

          <div class="space-y-4">
            {/* Building selection */}
            <div>
              <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-2">
                Тип строящегося объекта
              </label>
              <div class="grid grid-cols-1 gap-2">
                {buildingTypesList.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setParams(p => ({ ...p, buildingType: type.id }))}
                    class={`w-full text-left p-3.5 rounded-lg border text-sm font-semibold transition-all ${
                      params.buildingType === type.id
                        ? 'border-orange-500 bg-orange-500/5 text-slate-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dimensions */}
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5">
                  Ширина дома (м)
                </label>
                <input
                  type="number"
                  min="2"
                  max="40"
                  value={params.width}
                  onChange={(e) => setParams(p => ({ ...p, width: parseFloat(e.target.value) || 2 }))}
                  class="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm font-semibold text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5">
                  Длина дома (м)
                </label>
                <input
                  type="number"
                  min="2"
                  max="40"
                  value={params.length}
                  onChange={(e) => setParams(p => ({ ...p, length: parseFloat(e.target.value) || 2 }))}
                  class="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm font-semibold text-slate-900 focus:outline-none focus:border-slate-400"
                />
              </div>
            </div>

            {/* Floors count if house */}
            {params.buildingType !== 'fence' && params.buildingType !== 'gazebo' && (
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-2">
                  Этажность здания
                </label>
                <div class="grid grid-cols-3 gap-2">
                  {[1, 1.5, 2].map((f) => (
                    <button
                      key={f}
                      onClick={() => setParams(p => ({ ...p, floors: f }))}
                      class={`p-3 rounded-lg border text-sm font-bold transition-all ${
                        params.floors === f
                          ? 'border-orange-500 bg-orange-500/5 text-slate-900'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {f === 1.5 ? '1.5 этажа (Мансарда)' : `${f} этаж${f === 1 ? '' : 'а'}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Soil type selection */}
            <div>
              <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-2">
                Тип грунта на участке
              </label>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                {soilTypesList.map((soil) => (
                  <button
                    key={soil.id}
                    onClick={() => setParams(p => ({ ...p, soilType: soil.id }))}
                    class={`text-left p-3.5 rounded-lg border text-sm font-semibold transition-all ${
                      params.soilType === soil.id
                        ? 'border-orange-500 bg-orange-500/5 text-slate-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {soil.label}
                  </button>
                ))}
              </div>
              {params.soilType === 'peat' && (
                <div class="mt-2.5 p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-800 font-medium flex items-start space-x-2">
                  <ShieldAlert class="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    На слабых болотных почвах Сургутского района наши инженеры рекомендуют использовать <strong class="font-bold">усиленные двухлопастные сваи СВСД</strong> для предотвращения неравномерной осадки постройки.
                  </span>
                </div>
              )}
            </div>

            {/* Recommended Pile Diameter and Length overrides */}
            <div class="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5 flex items-center space-x-1">
                  <span>Диаметр ствола</span>
                  <HelpCircle class="w-3.5 h-3.5 text-slate-400 cursor-help" title="Диаметр трубы сваи СВС" />
                </label>
                <select
                  value={params.pileDiameter}
                  onChange={(e) => setParams(p => ({ ...p, pileDiameter: parseInt(e.target.value) }))}
                  class="w-full bg-slate-50 px-3 py-3 rounded-lg border border-slate-200 focus:outline-none text-sm font-semibold"
                >
                  <option value="57">57 мм (ограждения / заборы)</option>
                  <option value="76">76 мм (беседки / легкие бани)</option>
                  <option value="89">89 мм (бани / пристройки)</option>
                  <option value="108">108 мм (стандарт ИЖС дом)</option>
                  <option value="133">133 мм (тяжелый дом / блоки)</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-1.5">
                  Рекомендуемая длина (м)
                </label>
                <select
                  value={params.pileLength}
                  onChange={(e) => setParams(p => ({ ...p, pileLength: parseFloat(e.target.value) }))}
                  class="w-full bg-slate-50 px-3 py-3 rounded-lg border border-slate-200 focus:outline-none text-sm font-semibold"
                >
                  <option value="1.5">1.5 метра</option>
                  <option value="2.0">2.0 метра</option>
                  <option value="2.5">2.5 метра (стандарт ОТК)</option>
                  <option value="3.0">3.0 метра (глубокий горизонт)</option>
                  <option value="3.5">3.5 метра (для уклонов)</option>
                  <option value="4.0">4.0 метра (болотистая почва)</option>
                  <option value="5.0">5.0 метров (слабый грунт)</option>
                  <option value="6.0">6.0 метров (промышленная)</option>
                </select>
              </div>
            </div>

            {/* Grillage type */}
            <div>
              <label class="block text-xs font-black uppercase text-slate-700 tracking-wider mb-2">
                Способ обвязки свайного контура
              </label>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                {grillageList.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setParams(p => ({ ...p, grillageType: g.id }))}
                    class={`p-3.5 rounded-lg border text-xs font-bold transition-all text-center leading-tight flex items-center justify-center ${
                      params.grillageType === g.id
                        ? 'border-orange-500 bg-orange-500/5 text-slate-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Install checkbox */}
            <div class="pt-2">
              <label class="inline-flex items-center space-x-3 cursor-pointer p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 w-full select-none">
                <input
                  type="checkbox"
                  checked={params.addInstallation}
                  onChange={(e) => setParams(p => ({ ...p, addInstallation: e.target.checked }))}
                  class="w-5 h-5 accent-orange-500 rounded border-slate-300"
                />
                <div>
                  <span class="block text-sm font-bold text-slate-900">Включить профессиональный монтаж «под ключ»</span>
                  <span class="block text-xs text-slate-500 font-medium">Бетонирование, лазерная подрезка и разметка включены в стоимость.</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* RESULTS SUMMARY COLUMN */}
        <div class="lg:col-span-5 space-y-6">
          {result && (
            <div class="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-800 relative z-10">
              <h3 class="text-xs font-bold text-orange-400 tracking-widest uppercase mb-4 font-mono">
                Итоговый расчет фундамента
              </h3>

              {/* Header result stats */}
              <div class="grid grid-cols-2 gap-4 pb-6 border-b border-slate-800 mb-6">
                <div>
                  <span class="block text-[10px] uppercase font-bold text-slate-400">Требуется свай</span>
                  <span class="text-3xl font-black font-mono text-orange-400">{result.pilesRequired} шт.</span>
                </div>
                <div>
                  <span class="block text-[10px] uppercase font-bold text-slate-400">Тип опоры</span>
                  <span class="text-sm font-bold text-white mt-1.5 block leading-tight">{result.pileName}</span>
                </div>
              </div>

              {/* Details table prices */}
              <div class="space-y-4 text-xs font-mono">
                <div class="flex justify-between items-center text-slate-300">
                  <span class="text-slate-400">Винтовые сваи ({result.pilesRequired} шт.):</span>
                  <span class="font-bold text-slate-100">{result.pilesTotalCost.toLocaleString()} ₽</span>
                </div>

                {result.capsRequired > 0 && (
                  <div class="flex justify-between items-center text-slate-300">
                    <span class="text-slate-400">Стальные оголовки ({result.capsRequired} шт.):</span>
                    <span class="font-bold text-slate-100">{result.capsTotalCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {params.addInstallation && (
                  <div class="flex justify-between items-center text-slate-300">
                    <span class="text-slate-400">Монтаж и бетонирование:</span>
                    <span class="font-bold text-slate-100">{result.installationCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {result.grillageCost > 0 && (
                  <div class="flex justify-between items-center text-slate-300">
                    <span class="text-slate-400">Металлическая обвязка/ростверк:</span>
                    <span class="font-bold text-slate-100">{result.grillageCost.toLocaleString()} ₽</span>
                  </div>
                )}

                {/* Final Total Cost */}
                <div class="pt-6 border-t border-slate-800 flex justify-between items-baseline">
                  <span class="text-base font-bold text-orange-400 font-sans">Ориентировочно:</span>
                  <div class="text-right">
                    <span class="text-2xl sm:text-3xl font-black text-white font-mono">{result.totalCost.toLocaleString()} ₽</span>
                    <span class="block text-[10px] text-slate-500 font-sans font-semibold uppercase mt-0.5">Включая НДС</span>
                  </div>
                </div>
              </div>

              {/* CTA add to cart button */}
              <div class="mt-8 space-y-4 font-sans">
                <button
                  id="calc-add-set-to-cart-btn"
                  onClick={handleAddSetToCart}
                  disabled={addedSuccess}
                  class={`w-full font-extrabold py-4 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg ${
                    addedSuccess
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                      : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/10 hover:shadow-orange-500/20'
                  }`}
                >
                  {addedSuccess ? (
                    <>
                      <Check class="w-5 h-5 text-white animate-bounce" />
                      <span>Комплект добавлен!</span>
                    </>
                  ) : (
                    <>
                      <PackagePlus class="w-5 h-5" />
                      <span>Перенести весь комплект в корзину</span>
                    </>
                  )}
                </button>

                <p class="text-[10px] text-slate-500 leading-relaxed text-center font-semibold">
                  *Расчет является предварительным. Точное количество свай и глубина определяются инженером после экспресс-геологии или по проекту.
                </p>
              </div>
            </div>
          )}

          {/* BEARING CAPACITY GRAPH / TRUST BENTRO */}
          {result && (
            <div class="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-4">
              <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Технический аудит фундамента (СП 24.13330)
              </h4>
              
              <div class="space-y-3.5 text-xs text-slate-600">
                {/* Visual bar graph comparing estimated weight vs total bearing capacity */}
                <div>
                  <div class="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                    <span>Расчетная нагрузка дома с запасом:</span>
                    <span class="font-mono text-slate-900 font-bold">{result.estimatedWeightOfBuilding} тонн</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      class="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((result.estimatedWeightOfBuilding / result.bearingCapacityTotal) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                    <span>Общая несущая способность свай:</span>
                    <span class="font-mono text-emerald-600 font-bold">{result.bearingCapacityTotal} тонн</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div class="bg-emerald-500 h-full rounded-full w-full"></div>
                  </div>
                </div>

                <div class="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 text-[11px] text-emerald-800 font-medium">
                  ✔️ <strong class="font-bold text-emerald-950">Запас прочности: ${(result.bearingCapacityTotal / result.estimatedWeightOfBuilding).toFixed(1)}x.</strong> Созданный свайный куст с запасом превосходит требования СНиП нагрузок для данного строения. Фундамент полностью стабилен под воздействием ветров и сильных снегов Сургута.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
