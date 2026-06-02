/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { CartItem, OrderDetails } from '../types';
import { ShoppingBag, X, Plus, Minus, Trash2, Mail, MapPin, Truck, HelpCircle, Check, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  clearCart: () => void;
}

export default function Cart({ cart, setCart, cartOpen, setCartOpen, clearCart }: CartProps) {
  // Checkout states
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'self' | 'turnkey'>('delivery');
  const [paymentType, setPaymentType] = useState<'cash' | 'invoice'>('cash');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<OrderDetails | null>(null);

  // Cart Mutators
  const updateQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const removeItem = (index: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  // Calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.selectedPrice * item.quantity, 0);
  }, [cart]);

  const cartTotalWeight = useMemo(() => {
    return cart.reduce((acc, item) => {
      const unitWeight = item.product.weight || 0;
      // if pile, get correct weight for selected length
      let actualWeight = unitWeight;
      if (item.product.lengths && item.selectedLength) {
        const lenOpt = item.product.lengths.find((o) => o.length === item.selectedLength);
        actualWeight = lenOpt?.weight || unitWeight;
      }
      return acc + actualWeight * item.quantity;
    }, 0);
  }, [cart]);

  const deliveryCost = useMemo(() => {
    if (deliveryType === 'self') return 0;
    if (deliveryType === 'turnkey') return 1500; // discounted turnkey flat delivery rate
    // Standard transport calculation: base 2000 + weight cargo addition (0.5 RUB per kg over 500kg)
    const base = 2000;
    const addition = cartTotalWeight > 500 ? Math.ceil((cartTotalWeight - 500) * 1.5) : 0;
    return base + addition;
  }, [deliveryType, cartTotalWeight]);

  const totalCost = cartSubtotal + deliveryCost;

  // Form submit simulated action
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;
    if (deliveryType !== 'self' && !deliveryAddress) return;

    const newOrder: OrderDetails = {
      id: `RV-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      customerName,
      customerPhone,
      customerEmail,
      deliveryAddress: deliveryType === 'self' ? 'Самовывоз со склада: г. Сургут, Индустриальная 21/1' : deliveryAddress,
      deliveryType,
      paymentType,
      needInstallation: deliveryType === 'turnkey',
      totalCost,
      date: new Date().toLocaleDateString('ru-RU'),
      status: 'success'
    };

    setPlacedOrder(newOrder);
    setFormSubmitted(true);
    clearCart();
  };

  const handleCloseReceipt = () => {
    setPlacedOrder(null);
    setFormSubmitted(false);
    setCartOpen(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setDeliveryAddress('');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div class="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!placedOrder) setCartOpen(false);
            }}
            class="absolute inset-0 bg-slate-900/65 backdrop-blur-xs"
          ></motion.div>

          {/* Drawer container (Slide right to left panel) */}
          <div class="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              class="w-screen max-w-2xl bg-slate-50 relative flex flex-col shadow-2xl overflow-y-auto"
            >
              
              {/* CART HEADER */}
              <div class="bg-white px-6 py-5 border-b border-slate-100 flex justify-between items-center sticky top-0 z-10 shadow-xs">
                <div class="flex items-center space-x-2">
                  <ShoppingBag class="w-5 h-5 text-orange-500 shrink-0" />
                  <h2 class="text-lg font-black text-slate-950 uppercase tracking-tight">Ваша Корзина</h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X class="w-5 h-5" />
                </button>
              </div>

              {/* DYNAMIC SCENE: A: RECEIPT PRINT OUT */}
              {placedOrder ? (
                <div class="p-6 md:p-8 flex-1 flex flex-col justify-center items-center">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    class="bg-white border border-slate-200 p-6 md:p-8 rounded-xl shadow-xl max-w-md w-full relative overflow-hidden"
                  >
                    {/* Visual Stamp Ribbon */}
                    <div class="absolute -top-1 right-8 bg-emerald-500 text-white text-[9px] font-mono tracking-widest px-3 py-1.5 uppercase font-bold text-center transform shadow-xs">
                      Оплачено
                    </div>

                    <div class="text-center pb-6 border-b border-dashed border-slate-200 space-y-2">
                      <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Check class="w-7 h-7" />
                      </div>
                      <h4 class="text-base font-extrabold uppercase text-slate-800 tracking-wider font-mono">
                        УСПЕШНЫЙ ЗАКАЗ №{placedOrder.id}
                      </h4>
                      <p class="text-xs text-slate-500 font-medium">Завод винтовых свай Русский Винт</p>
                    </div>

                    {/* Receipt Specifications */}
                    <div class="py-5 space-y-4 text-xs font-mono text-slate-600">
                      <div class="flex justify-between">
                        <span>Заказчик:</span>
                        <strong class="text-slate-900 text-right">{placedOrder.customerName}</strong>
                      </div>
                      <div class="flex justify-between">
                        <span>Телефон:</span>
                        <strong class="text-slate-900 font-bold">{placedOrder.customerPhone}</strong>
                      </div>
                      <div class="flex justify-between">
                        <span>Категория доставки:</span>
                        <span class="text-slate-900 font-bold text-right uppercase text-[10px]">
                          {placedOrder.deliveryType === 'turnkey' ? 'Монтаж под ключ' : placedOrder.deliveryType === 'delivery' ? 'Манипулятором' : 'Самовывоз'}
                        </span>
                      </div>
                      {placedOrder.deliveryType !== 'self' && (
                        <div class="flex flex-col text-left space-y-1">
                          <span class="text-slate-400">Пункт разгрузки:</span>
                          <span class="text-slate-900 font-medium font-sans leading-tight bg-slate-50 p-2 rounded border border-slate-100">{placedOrder.deliveryAddress}</span>
                        </div>
                      )}

                      {/* Barcode graphic structure */}
                      <div class="pt-4 pb-2 border-t border-dashed border-slate-200 flex flex-col items-center">
                        <span class="text-[9px] text-slate-400 mb-1 leading-none uppercase tracking-widest">Digital Barcode Match</span>
                        {/* CSS Barcode Lines */}
                        <div class="flex h-10 w-44 items-stretch justify-center bg-white space-x-[2px]">
                          <div class="w-0.5 bg-slate-900"></div>
                          <div class="w-1 bg-slate-900"></div>
                          <div class="w-0.5 bg-slate-900"></div>
                          <div class="w-2 bg-slate-900"></div>
                          <div class="w-0.5 bg-slate-900"></div>
                          <div class="w-1 bg-slate-900"></div>
                          <div class="w-1 bg-slate-900"></div>
                          <div class="w-0.5 bg-slate-900"></div>
                          <div class="w-2 bg-slate-900"></div>
                          <div class="w-0.5 bg-slate-900"></div>
                          <div class="w-1 bg-slate-900"></div>
                        </div>
                        <span class="text-[9px] text-slate-500 font-bold mt-1 font-mono">{placedOrder.id}</span>
                      </div>

                      <div class="pt-4 border-t border-slate-200 flex justify-between items-baseline font-sans">
                        <span class="text-sm font-bold text-slate-800">Итоговая смета:</span>
                        <span class="text-xl font-black text-slate-900 font-mono">{placedOrder.totalCost.toLocaleString()} ₽</span>
                      </div>
                    </div>

                    <button
                      onClick={handleCloseReceipt}
                      class="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-lg text-sm text-center transition-colors cursor-pointer"
                    >
                      Вернуться в магазин
                    </button>
                    <p class="text-[9px] text-slate-400 font-sans text-center mt-3 leading-tight font-medium">
                      Дежурный технолог завода перезвонит вам в течение 15 минут для подтверждения времени доставки и параметров монтажа.
                    </p>
                  </motion.div>
                </div>
              ) : cart.length === 0 ? (
                /* SCENE B: EMPTY CART */
                <div class="flex-1 flex flex-col items-center justify-center p-8 space-y-4 text-center">
                  <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                    <ShoppingBag class="w-8 h-8 shrink-0" />
                  </div>
                  <div>
                    <h3 class="text-lg font-bold text-slate-800">Ваша корзина пуста</h3>
                    <p class="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-relaxed">
                      Добавьте нужные винтовые сваи, оголовки или комплекты из нашего каталога или рассчитайте фундамент в онлайн-калькуляторе.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      setCartOpen(false);
                    }}
                    class="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg shadow-md shrink-0 cursor-pointer"
                  >
                    Перейти к каталогу свай
                  </button>
                </div>
              ) : (
                /* SCENE C: ITEMS IN CART & CHECKOUT FORM */
                <div class="flex-1 flex flex-col justify-between">
                  {/* Item List Scrolling Section */}
                  <div class="p-6 space-y-4 overflow-y-auto max-h-[380px] border-b border-slate-100">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-400">
                      Выбранные позиции во вкладке
                    </h3>

                    {cart.map((item, i) => {
                      const title = item.product.lengths 
                        ? `${item.product.name} (${item.selectedLength} м)`
                        : item.product.name;

                      return (
                        <div
                          key={i}
                          class="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between space-x-4"
                        >
                          <div>
                            <span class="block text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">{item.product.sku}</span>
                            <span class="block font-bold text-slate-900 text-sm leading-tight mt-0.5">{title}</span>
                            <span class="block font-mono text-xs text-slate-600 font-semibold mt-1">
                              {item.selectedPrice.toLocaleString()} ₽ за {item.product.unit}
                            </span>
                          </div>

                          <div class="flex items-center space-x-4">
                            {/* Quantity buttons */}
                            <div class="flex items-center space-x-1.5 bg-slate-100 rounded-lg p-1.5">
                              <button
                                onClick={() => updateQuantity(i, -1)}
                                class="p-1 hover:bg-white rounded text-slate-600 transition-colors"
                              >
                                <Minus class="w-3.5 h-3.5" />
                              </button>
                              <span class="w-6 text-center font-mono text-xs font-black text-slate-800">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(i, 1)}
                                class="p-1 hover:bg-white rounded text-slate-600 transition-colors"
                              >
                                <Plus class="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Total Line Item Price & Trash */}
                            <div class="text-right">
                              <span class="block font-mono text-sm font-black text-slate-900">
                                {(item.selectedPrice * item.quantity).toLocaleString()} ₽
                              </span>
                              <button
                                onClick={() => removeItem(i)}
                                class="text-slate-400 hover:text-rose-500 mt-1 cursor-pointer transition-colors"
                                title="Удалить позицию"
                              >
                                <Trash2 class="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* FORM AND CHECKOUT PROCESS */}
                  <form onSubmit={handleCheckoutSubmit} class="p-6 bg-white border-t border-slate-100 space-y-5">
                    <h3 class="text-xs font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                      Оформление заводской заявки
                    </h3>

                    {/* Personal data inputs */}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">ФИО Контактного лица *</label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Иван Петрович"
                          class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-800"
                        />
                      </div>
                      <div>
                        <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">Телефон для связи *</label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+7 (900) 123-45-67"
                          class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-800"
                        />
                      </div>
                    </div>

                    {/* Delivery type select */}
                    <div class="space-y-1.5">
                      <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-700">Способ получения</label>
                      <div class="grid grid-cols-3 gap-2">
                        {[
                          { id: 'delivery', label: 'Доставка ХМАО' },
                          { id: 'turnkey', label: 'Под ключ + Монтаж' },
                          { id: 'self', label: 'Самовывоз склад' }
                        ].map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setDeliveryType(d.id as any)}
                            class={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center leading-tight ${
                              deliveryType === d.id
                                ? 'border-orange-500 bg-orange-500/5 text-slate-800'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Address input if not self delivery */}
                    {deliveryType !== 'self' && (
                      <div>
                        <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">Адрес выгрузки / строительной площадки *</label>
                        <div class="relative">
                          <MapPin class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                          <input
                            type="text"
                            required
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            placeholder="г. Сургут, СНТ Виктория, ул. Цветочная, уч. 45"
                            class="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-800"
                          />
                        </div>
                      </div>
                    )}

                    {/* Payment type */}
                    <div class="space-y-1.5">
                      <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-700">Тип взаиморасчетов</label>
                      <div class="grid grid-cols-2 gap-2">
                        {[
                          { id: 'cash', label: 'Оплата на объекте (Карта/Нал)' },
                          { id: 'invoice', label: 'Выставить счет (для Юр. Лиц)' }
                        ].map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setPaymentType(p.id as any)}
                            class={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center leading-tight ${
                              paymentType === p.id
                                ? 'border-orange-500 bg-orange-500/5 text-slate-800'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* CARGO & WEIGHT AUDIT BANNER */}
                    <div class="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                      <div class="space-y-1">
                        <span class="block text-slate-500 font-medium">Общая масса груза: <strong class="text-slate-800 font-mono">{cartTotalWeight.toLocaleString()} кг</strong></span>
                        <span class="block text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                          <Truck class="w-3.5 h-3.5 text-orange-500" />
                          {cartTotalWeight > 1500 ? (
                            <span class="text-amber-600 font-bold">Рекомендован силовой Манипулятор 5 тонн</span>
                          ) : (
                            <span class="text-slate-500">Допускается стандартная Газель 1.5 тонны</span>
                          )}
                        </span>
                      </div>

                      <div class="text-right">
                        <span class="block text-slate-400 font-medium">Стоимость доставки:</span>
                        <span class="text-sm font-black font-mono text-slate-900">{deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost.toLocaleString()} ₽`}</span>
                      </div>
                    </div>

                    {/* ESTIMATE SUMMARIZATION AND ACTION BAR */}
                    <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span class="block text-xs uppercase font-bold text-slate-400 font-sans">Итого к оплате:</span>
                        <span class="text-2xl font-black font-mono text-slate-950">{totalCost.toLocaleString()} ₽</span>
                      </div>

                      <button
                        type="submit"
                        class="bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-8 py-3.5 rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-orange-500/15 cursor-pointer flex items-center space-x-2"
                      >
                        <FileText class="w-4 h-4" />
                        <span>Подтвердить Заказ</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
