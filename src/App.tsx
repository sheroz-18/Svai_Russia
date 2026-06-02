/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Calculator from './components/Calculator';
import Services from './components/Services';
import SEOFeatures from './components/SEOFeatures';
import Footer from './components/Footer';
import Cart from './components/Cart';
import PileFoundations from './components/PileFoundations';
import InstallationServices from './components/InstallationServices';
import SurgutPricesTable from './components/SurgutPricesTable';
import { CartItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Hammer, Clock, Phone, Table, X, CheckCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('main');
  
  // Consultation & Quick Order modal states
  const [quickOrderOpen, setQuickOrderOpen] = useState(false);
  const [quickOrderTitle, setQuickOrderTitle] = useState('');
  const [quickOrderPrice, setQuickOrderPrice] = useState('');
  const [quickOrderName, setQuickOrderName] = useState('');
  const [quickOrderPhone, setQuickOrderPhone] = useState('');
  const [quickOrderSuccess, setQuickOrderSuccess] = useState(false);

  const openQuickOrder = (title: string, price: string) => {
    setQuickOrderTitle(title);
    setQuickOrderPrice(price);
    setQuickOrderOpen(true);
    setQuickOrderSuccess(false);
  };

  const handleQuickOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickOrderName || !quickOrderPhone) return;
    setQuickOrderSuccess(true);
    setTimeout(() => {
      setQuickOrderSuccess(false);
      setQuickOrderOpen(false);
      setQuickOrderName('');
      setQuickOrderPhone('');
    }, 4500);
  };

  // Cart state with persistence in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('rusvint_surgut_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);

  // Sync cart with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('rusvint_surgut_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart state:', e);
    }
  }, [cart]);

  // Handle adding items to cart
  const addToCart = (newItem: CartItem) => {
    setCart((prev) => {
      // Find matches of product AND selected length (since same product with different lengths counts as direct different lines!)
      const matchIdx = prev.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedLength === newItem.selectedLength
      );

      if (matchIdx > -1) {
        const updated = [...prev];
        updated[matchIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prev, newItem];
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  // Switch tabs and smooth scroll to top of view
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans selection:bg-orange-500 selection:text-white">
      {/* 1. Header Navigation & Contact Links */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        cart={cart}
        setCartOpen={setCartOpen}
        openCalculatorIndex={() => handleTabChange('calculator')}
      />

      {/* 2. Main Tab View with Fluid Exit/Entry Animations */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            {activeTab === 'main' && (
              <>
                <Hero setActiveTab={handleTabChange} />
                
                {/* Visual quick info banner */}
                <div className="bg-orange-500 text-white py-6 shadow-sm">
                  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-3.5">
                      <Shield className="w-8 h-8 shrink-0 text-white" />
                      <div>
                        <h4 className="font-extrabold text-sm uppercase mb-0.5">Официальный Паспорт ОТК</h4>
                        <p className="text-[11px] text-orange-100 font-semibold leading-relaxed">Каждая партия свай проходит стендовое испытание на разрыв сварного шва.</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-3.5">
                      <Hammer className="className w-8 h-8 shrink-0 text-white" />
                      <div>
                        <h4 className="font-extrabold text-sm uppercase mb-0.5">Установка под ключ за 1 день</h4>
                        <p className="text-[11px] text-orange-100 font-semibold leading-relaxed">Собственные сформированные бригады профессиональных монтажников-славян.</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-3.5">
                      <Clock className="w-8 h-8 shrink-0 text-white" />
                      <div>
                        <h4 className="font-extrabold text-sm uppercase mb-0.5">Доставка в день покупки</h4>
                        <p className="text-[11px] text-orange-100 font-semibold leading-relaxed">Собственный парк манипуляторов гарантирует доставку без опозданий.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 1. СВАЙНЫЕ ФУНДАМЕНТЫ - CATEGORY GRID */}
                <div className="bg-slate-50 py-12 border-b border-slate-100">
                  <PileFoundations onOrderClick={openQuickOrder} />
                </div>

                {/* 3. ЦЕНЫ НА ВИНТОВЫЕ СВАИ СУРГУТ В МАЕ - PRICE TABLE */}
                <div className="bg-white border-y border-slate-100 py-12">
                  <SurgutPricesTable onOrderClick={openQuickOrder} onGoToCatalog={() => handleTabChange('catalog')} />
                </div>

                {/* Interactive Calculator Block on Main Screen */}
                <div className="bg-slate-50 py-16 border-b border-slate-100">
                  <Calculator addToCart={addToCart} setActiveTab={handleTabChange} setCartOpen={setCartOpen} />
                </div>

                {/* 2. НЕ ТОЛЬКО ПРОДЖА - УСЛУГИ ПО МОНТАЖУ */}
                <div className="bg-white py-12 border-b border-slate-100">
                  <InstallationServices onServiceClick={openQuickOrder} />
                </div>

                {/* Turning installation workflow previews and reviews FAQs */}
                <Services />
                <SEOFeatures />
              </>
            )}

            {activeTab === 'catalog' && (
              <Catalog addToCart={addToCart} setCartOpen={setCartOpen} activeTab="catalog" />
            )}

            {activeTab === 'prices' && (
              <Catalog addToCart={addToCart} setCartOpen={setCartOpen} activeTab="prices" />
            )}

            {activeTab === 'calculator' && (
              <Calculator addToCart={addToCart} setActiveTab={handleTabChange} setCartOpen={setCartOpen} />
            )}

            {activeTab === 'services' && (
              <>
                <InstallationServices onServiceClick={openQuickOrder} />
                <Services />
              </>
            )}

            {activeTab === 'faq' && (
              <SEOFeatures />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Footer details & Business coordinates */}
      <Footer setActiveTab={handleTabChange} />

      {/* 4. Sliding Shopping Cart Panel Overlay & Validation Form */}
      <Cart
        cart={cart}
        setCart={setCart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        clearCart={clearCart}
      />

      {/* 5. Quick Consultation / Order Modal */}
      <AnimatePresence>
        {quickOrderOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickOrderOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full border border-slate-100 overflow-hidden"
            >
              <button
                onClick={() => setQuickOrderOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!quickOrderSuccess ? (
                <form onSubmit={handleQuickOrderSubmit} className="space-y-4 font-sans">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Table className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wider block">Быстрый Технический Заказ</span>
                      <h3 className="text-sm font-extrabold text-slate-900 leading-tight uppercase">
                        {quickOrderTitle}
                      </h3>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed">
                    Вы выбрали категорию: <strong className="text-slate-900 font-extrabold">{quickOrderTitle}</strong> ({quickOrderPrice || 'с замера'}). Оставьте ваши контакты, чтобы закрепить за собой гарантированную скидку от завода «Русский Винт».
                  </p>

                  <div className="space-y-4 pt-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">ФИО заказчика *</label>
                      <input
                        type="text"
                        required
                        value={quickOrderName}
                        onChange={(e) => setQuickOrderName(e.target.value)}
                        placeholder="Константин Павлович"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-sans">Телефон *</label>
                      <input
                        type="tel"
                        required
                        value={quickOrderPhone}
                        onChange={(e) => setQuickOrderPhone(e.target.value)}
                        placeholder="+7 (999) 123-45-67"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-orange-500 font-mono"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-extrabold text-xs uppercase tracking-widest py-3 rounded-lg shadow-lg shadow-orange-500/10 transition-colors cursor-pointer flex items-center justify-center space-x-2 mt-4"
                  >
                    <span>Отправить в проектный отдел</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[9px] text-slate-400 text-center leading-normal">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных данных в соответствии с ФЗ-152. Заявка передается дежурному инженеру завода.
                  </p>
                </form>
              ) : (
                <div className="text-center py-6 flex flex-col items-center justify-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-black text-slate-900 uppercase tracking-tight">ЗАЯВКА ЗАРЕГИСТРИРОВАНА</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-semibold">
                    Уважаемый(а) <strong className="text-slate-850 font-bold">{quickOrderName}</strong>, ваш быстрый заказ по проекту <strong className="text-slate-850 font-semibold">"{quickOrderTitle}"</strong> успешно принят заводом.
                  </p>
                  <p className="text-xs text-orange-600 bg-orange-50 border border-orange-100 py-2.5 px-4 rounded-lg font-medium">
                    Инженер-технолог Сургута перезвонит вам в течение 10 минут для бесплатного расчета сметного плана и замера глубины мерзлоты!
                  </p>
                  <span className="text-[10px] text-slate-400 font-mono animate-pulse">Ожидайте звонка...</span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
