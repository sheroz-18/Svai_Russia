/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Product, ProductType, CartItem, PileLengthOption } from '../types';
import { products } from '../data/products';
import { ShoppingCart, Search, Filter, Grid, List, Check, ChevronRight, Info, HelpCircle } from 'lucide-react';

interface CatalogProps {
  addToCart: (item: CartItem) => void;
  setCartOpen: (open: boolean) => void;
  activeTab: string;
}

export default function Catalog({ addToCart, setCartOpen, activeTab }: CatalogProps) {
  // 1. Filter States
  const [selectedType, setSelectedType] = useState<ProductType | 'all'>('all');
  const [selectedDiameter, setSelectedDiameter] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'diameter'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>(activeTab === 'prices' ? 'table' : 'grid');

  // Dynamic state for selected lengths of piles (mapsproductId -> selectedLength)
  const [selectedLengths, setSelectedLengths] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    products.forEach((p) => {
      if (p.lengths && p.lengths.length > 0) {
        // default to 2.5m (most popular) or first option
        const standard = p.lengths.find((o) => o.length === 2.5) || p.lengths[0];
        initial[p.id] = standard.length;
      }
    });
    return initial;
  });

  // Success indicator for add-to-cart (maps productId-length? -> boolean)
  const [cartSuccess, setCartSuccess] = useState<Record<string, boolean>>({});

  const handleLengthChange = (pId: string, lengthStr: string) => {
    const len = parseFloat(lengthStr);
    setSelectedLengths((prev) => ({ ...prev, [pId]: len }));
  };

  // Trigger add item to cart
  const handleAddToCartClick = (product: Product) => {
    let selectedPrice = product.price || 0;
    let selectedLength: number | undefined;

    if (product.lengths && product.lengths.length > 0) {
      selectedLength = selectedLengths[product.id] || product.lengths[0].length;
      const matchedOption = product.lengths.find((o) => o.length === selectedLength);
      selectedPrice = matchedOption?.price || product.lengths[0].price;
    }

    addToCart({
      product,
      selectedLength,
      selectedPrice,
      quantity: 1, // default 1
    });

    const successKey = `${product.id}-${selectedLength || 'fixed'}`;
    setCartSuccess((prev) => ({ ...prev, [successKey]: true }));
    setTimeout(() => {
      setCartSuccess((prev) => ({ ...prev, [successKey]: false }));
    }, 1200);
  };

  // Types definitions mapping Russian Labels
  const typeCategories = [
    { id: 'all', label: 'Все товары' },
    { id: 'single-blade', label: 'Однолопастные СВС' },
    { id: 'double-blade', label: 'Двухлопастные СВСД' },
    { id: 'multiturn', label: 'Сваи-шурупы спиральные' },
    { id: 'caps', label: 'Оголовки стальные' },
    { id: 'services', label: 'Доставка и монтаж' },
  ];

  // Specific diameters
  const diametersFilterList = ['all', 57, 76, 89, 108, 133];

  // 2. Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedType !== 'all') {
      result2: result = result.filter((p) => p.type === selectedType);
    }

    // Filter by diameter
    if (selectedDiameter !== 'all') {
      result = result.filter((p) => p.diameter === selectedDiameter);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    result.sort((a, b) => {
      // helper to get base sorting price (price of first length option or static price)
      const getBasePrice = (p: Product) => {
        if (p.lengths && p.lengths.length > 0) {
          const matchedLen = selectedLengths[p.id];
          const opt = p.lengths.find((o) => o.length === matchedLen) || p.lengths[0];
          return opt.price;
        }
        return p.price || 0;
      };

      if (sortBy === 'price-asc') {
        return getBasePrice(a) - getBasePrice(b);
      } else if (sortBy === 'price-desc') {
        return getBasePrice(b) - getBasePrice(a);
      } else if (sortBy === 'diameter') {
        return a.diameter - b.diameter;
      } else {
        // default 'popular': categories hierarchy then diameter
        return a.id.localeCompare(b.id);
      }
    });

    return result;
  }, [selectedType, selectedDiameter, searchQuery, sortBy, selectedLengths]);

  return (
    <div id="catalog-section" class="max-w-7xl mx-auto px-4 py-10">
      
      {/* Title block */}
      <div class="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <h2 class="text-3xl font-black text-slate-900 tracking-tight">
          {viewMode === 'table' ? 'Официальный прайс-лист завода Сургут' : 'Каталог продукции завода Русский Винт'}
        </h2>
        <p class="text-slate-600 text-xs sm:text-sm font-medium">
          Все изделия соответствуют ТУ 25.11-001-2018 и ГОСТ Р, проходят двухкомпонентную полимерную покраску и контроль ОТК. Цены указаны в рублях с учетом НДС.
        </p>
      </div>

      {/* FILTER CONTROLLERS SECTION */}
      <div class="bg-white p-4 sm:p-5 rounded-xl border border-slate-100 shadow-xs mb-8 space-y-4">
        
        {/* Row 1: Search & Sort & View mode toggles */}
        <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div class="relative w-full md:max-w-md">
            <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по марке свай, диаметру, коду..."
              class="w-full bg-slate-50 pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-slate-400 text-sm font-medium"
            />
          </div>

          <div class="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            {/* Sorting select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              class="bg-slate-50 border border-slate-200 text-xs sm:text-sm px-3 py-2.5 rounded-lg focus:outline-none font-semibold text-slate-700"
            >
              <option value="popular">По популярности</option>
              <option value="price-asc">Сначала недорогие</option>
              <option value="price-desc">Сначала премиум</option>
              <option value="diameter">По диаметру ствола</option>
            </select>

            {/* View Grid/List toggle */}
            <div class="hidden sm:inline-flex border border-slate-200 rounded-lg p-0.5 bg-slate-50 overflow-hidden">
              <button
                id="catalog-grid-mode"
                onClick={() => setViewMode('grid')}
                class={`p-2 rounded-md cursor-pointer transition-colors ${
                  viewMode === 'grid' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Режим витрины"
              >
                <Grid class="w-4 h-4" />
              </button>
              <button
                id="catalog-table-mode"
                onClick={() => setViewMode('table')}
                class={`p-2 rounded-md cursor-pointer transition-colors ${
                  viewMode === 'table' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Режим прайс-листа"
              >
                <List class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Category Filter Tabs */}
        <div class="border-t border-slate-100 pt-3 flex flex-wrap gap-2.5">
          {typeCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedType(cat.id as any)}
              class={`px-3.5 py-1.8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedType === cat.id
                  ? 'bg-slate-900 text-white shadow-xs scale-[1.02]'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Row 3: Diameter Filter Chips */}
        {selectedType !== 'caps' && selectedType !== 'services' && (
          <div class="border-t border-slate-100 pt-3 flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <span class="font-bold uppercase tracking-wider text-[10px] text-slate-400">Диаметр ствола:</span>
            <div class="flex flex-wrap gap-1.5">
              {diametersFilterList.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDiameter(d as any)}
                  class={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                    selectedDiameter === d
                      ? 'bg-orange-500 text-white font-black'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-100'
                  }`}
                >
                  {d === 'all' ? 'Все мм' : `${d} мм`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RENDER PRODUCTS (GRID OR TABLE) */}
      {filteredProducts.length > 0 ? (
        viewMode === 'grid' ? (
          /* ================= GRID VIEW ================= */
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => {
              const currentLen = selectedLengths[p.id] || (p.lengths?.[0]?.length);
              const matchedOption = p.lengths?.find((o) => o.length === currentLen);
              const price = matchedOption ? matchedOption.price : (p.price || 0);
              const weight = matchedOption ? matchedOption.weight : (p.weight || 0);
              const capacity = matchedOption ? matchedOption.loadCapacity : null;

              const successKey = `${p.id}-${currentLen || 'fixed'}`;
              const addedToCartOk = !!cartSuccess[successKey];

              return (
                <div
                  key={p.id}
                  id={`product-card-${p.id}`}
                  class="bg-white rounded-xl border border-slate-100/90 shadow-sm hover:shadow-md hover:border-slate-200/50 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  {/* Technical visual header / SKU descriptor */}
                  <div class="bg-slate-900 text-white px-4 py-2.5 flex justify-between items-center text-[10px] font-mono tracking-widest uppercase">
                    <span>{p.sku}</span>
                    <span class="bg-orange-500 text-white px-2 py-0.5 rounded text-[9px] font-bold">ОТК ГОСТ</span>
                  </div>

                  {/* Body Content */}
                  <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div class="space-y-2">
                      <h3 class="text-lg font-bold text-slate-900 leading-snug">{p.name}</h3>
                      <p class="text-slate-500 text-xs leading-relaxed line-clamp-3 font-medium">{p.description}</p>
                    </div>

                    {/* Detailed dimension properties */}
                    <table class="w-full text-xs font-mono text-slate-500 border-t border-b border-dashed border-slate-100 py-2 inline-table">
                      <tbody class="divide-y divide-slate-100">
                        <tr class="py-1">
                          <td class="text-left py-1 text-slate-400 font-semibold uppercase text-[10px]">Диаметр трубы:</td>
                          <td class="text-right py-1 font-bold text-slate-800">{p.diameter} мм</td>
                        </tr>
                        {p.bladeDiameter && (
                          <tr class="py-1">
                            <td class="text-left py-1 text-slate-400 font-semibold uppercase text-[10px]">Диаметр лопасти:</td>
                            <td class="text-right py-1 font-bold text-slate-800">{p.bladeDiameter} мм</td>
                          </tr>
                        )}
                        {p.wallThickness > 0 && (
                          <tr class="py-1">
                            <td class="text-left py-1 text-slate-400 font-semibold uppercase text-[10px]">Толщина стенки:</td>
                            <td class="text-right py-1 font-bold text-slate-800">{p.wallThickness} мм</td>
                          </tr>
                        )}
                        {weight > 0 && (
                          <tr class="py-1">
                            <td class="text-left py-1 text-slate-400 font-semibold uppercase text-[10px]">Вес опоры:</td>
                            <td class="text-right py-1 font-bold text-slate-800">{weight} кг</td>
                          </tr>
                        )}
                        {capacity !== null && (
                          <tr class="py-1">
                            <td class="text-left py-1 text-slate-400 font-semibold uppercase text-[10px]">Несущая способность:</td>
                            <td class="text-right py-1 font-black text-emerald-600">до {capacity} тонн</td>
                          </tr>
                        )}
                      </tbody>
                    </table>

                    {/* Length option Selector (only if pile has lengths) */}
                    {p.lengths && p.lengths.length > 0 && (
                      <div class="space-y-1.5">
                        <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Масштаб / Длина сваи
                        </label>
                        <select
                          value={currentLen}
                          onChange={(e) => handleLengthChange(p.id, e.target.value)}
                          class="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-400"
                        >
                          {p.lengths.map((opt) => (
                            <option key={opt.length} value={opt.length}>
                              {opt.length} м (несущая: {opt.loadCapacity}т, вес: {opt.weight}кг)
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Pricing footer and trigger */}
                  <div class="bg-slate-50 p-4 border-t border-slate-100 flex justify-between items-center mt-auto">
                    <div>
                      <span class="block text-[10px] uppercase font-bold text-slate-400">Цена за {p.unit}</span>
                      <span class="text-xl font-bold font-mono text-slate-900">{price.toLocaleString()} ₽</span>
                    </div>

                    <button
                      id={`addToCartGrid-${p.id}`}
                      onClick={() => handleAddToCartClick(p)}
                      class={`px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm ${
                        addedToCartOk
                          ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                          : 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/10 hover:shadow-orange-500/20 active:scale-95'
                      }`}
                    >
                      {addedToCartOk ? (
                        <>
                          <Check class="w-4 h-4 text-white animate-bounce" />
                          <span>Добавлено!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart class="w-3.5 h-3.5" />
                          <span>Купить</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* ================= TABLE VIEW (PRICELIST) ================= */
          <div class="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-xs">
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left table-auto">
                <thead class="text-xs font-black uppercase tracking-wider text-slate-400 bg-slate-900">
                  <tr>
                    <th scope="col" class="px-4 py-3.5 text-slate-200">Код SKU</th>
                    <th scope="col" class="px-4 py-3.5 text-slate-200">Наименование товара</th>
                    <th scope="col" class="px-4 py-3.5 text-slate-200">Разрез / Габариты</th>
                    <th scope="col" class="px-4 py-3.5 text-slate-200">Длина / Спецификация</th>
                    <th scope="col" class="px-4 py-3.5 text-slate-200 text-right">Вес кг</th>
                    <th scope="col" class="px-4 py-3.5 text-slate-200 text-right">Нагрузка</th>
                    <th scope="col" class="px-4 py-3.5 text-slate-200 text-right">Цена со скидкой</th>
                    <th scope="col" class="px-4 py-3.5 text-center text-slate-200">Купить</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  {filteredProducts.map((p) => {
                    const currentLen = selectedLengths[p.id] || (p.lengths?.[0]?.length);
                    const matchedOption = p.lengths?.find((o) => o.length === currentLen);
                    const price = matchedOption ? matchedOption.price : (p.price || 0);
                    const weight = matchedOption ? matchedOption.weight : (p.weight || 0);
                    const capacity = matchedOption ? matchedOption.loadCapacity : null;

                    const successKey = `${p.id}-${currentLen || 'fixed'}`;
                    const addedToCartOk = !!cartSuccess[successKey];

                    return (
                      <tr 
                        key={p.id} 
                        class="hover:bg-slate-50/80 transition-colors font-sans"
                        id={`pricelist-row-${p.id}`}
                      >
                        {/* SKU */}
                        <td class="px-4 py-3.5 font-mono text-xs text-slate-500 font-bold uppercase">{p.sku}</td>
                        {/* Title with micro description */}
                        <td class="px-4 py-3.5">
                          <span class="block font-bold text-slate-900 text-sm md:text-base">{p.name}</span>
                          <span class="block text-[10px] text-slate-400 leading-none">{p.type === 'services' ? 'Техническая услуга под ключ' : 'Заводское литье (сертификат ОТК)'}</span>
                        </td>
                        {/* Diameter info */}
                        <td class="px-4 py-3.5 font-mono text-xs text-slate-700">
                          <span class="block"><span class="text-slate-400 font-medium">ствол:</span> <strong>Ø {p.diameter} мм</strong></span>
                          {p.bladeDiameter && (
                            <span class="block"><span class="text-slate-400 font-medium">лопасть:</span> <strong>Ø {p.bladeDiameter} мм</strong></span>
                          )}
                        </td>
                        {/* Length drop selection */}
                        <td class="px-4 py-3.5">
                          {p.lengths && p.lengths.length > 0 ? (
                            <select
                              value={currentLen}
                              onChange={(e) => handleLengthChange(p.id, e.target.value)}
                              class="bg-slate-50 border border-slate-200 text-xs px-2 py-1.5 rounded font-black text-slate-800"
                            >
                              {p.lengths.map((opt) => (
                                <option key={opt.length} value={opt.length}>
                                  Длина: {opt.length} м
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span class="text-xs text-slate-500 font-medium font-mono">{p.unit}</span>
                          )}
                        </td>
                        {/* Weight */}
                        <td class="px-4 py-3.5 text-right font-mono text-xs font-bold text-slate-700">
                          {weight > 0 ? `${weight} кг` : '–'}
                        </td>
                        {/* Bearing Capacity */}
                        <td class="px-4 py-3.5 text-right font-mono text-xs font-black text-emerald-600">
                          {capacity !== null ? `до ${capacity} т` : '–'}
                        </td>
                        {/* Price */}
                        <td class="px-4 py-3.5 text-right font-mono text-sm font-bold text-slate-900">
                          {price.toLocaleString()} ₽
                        </td>
                        {/* Quick Add Button */}
                        <td class="px-4 py-3.5 text-center">
                          <button
                            id={`addToCartTable-${p.id}`}
                            onClick={() => handleAddToCartClick(p)}
                            class={`px-3 py-1.8 rounded font-black text-xs uppercase tracking-wider transition-colors inline-flex items-center space-x-1 cursor-pointer select-none ${
                              addedToCartOk
                                ? 'bg-emerald-500 text-white shadow-xs'
                                : 'bg-orange-500 hover:bg-orange-600 text-white shadow-xs md:active:scale-95'
                            }`}
                          >
                            {addedToCartOk ? <Check class="w-3.5 h-3.5" /> : <ShoppingCart class="w-3.5 h-3.5" />}
                            <span class="hidden md:inline">{addedToCartOk ? 'В корзине' : 'Купить'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        /* Empty results diagnostic state */
        <div class="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Info class="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 class="text-lg font-bold text-slate-800">Извините, совпадений не найдено</h4>
          <p class="text-slate-500 text-xs mt-1">Попробуйте изменить параметры поиска или сбросить фильтры диаметров.</p>
          <button
            onClick={() => {
              setSelectedType('all');
              setSelectedDiameter('all');
              setSearchQuery('');
            }}
            class="mt-4 px-4 py-2 bg-slate-900 text-white font-semibold text-xs rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Сбросить все фильтры
          </button>
        </div>
      )}
    </div>
  );
}
