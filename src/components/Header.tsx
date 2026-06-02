/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, MapPin, Clock, ShoppingBag, Menu, X, ArrowRight, CheckCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CartItem } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  setCartOpen: (open: boolean) => void;
  openCalculatorIndex: () => void;
}

export default function Header({ activeTab, setActiveTab, cart, setCartOpen, openCalculatorIndex }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const menuItems = [
    { id: 'main', label: 'Главная' },
    { id: 'catalog', label: 'Каталог свай' },
    { id: 'prices', label: 'Прайс-лист' },
    { id: 'calculator', label: 'Калькулятор фундамента' },
    { id: 'services', label: 'Монтаж и услуги' },
    { id: 'faq', label: 'Вопросы и ответы' }
  ];

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackName || !callbackPhone) return;
    setCallbackSuccess(true);
    setTimeout(() => {
      setCallbackSuccess(false);
      setCallbackModalOpen(false);
      setCallbackName('');
      setCallbackPhone('');
    }, 4000);
  };

  return (
    <>
      <header id="app-header" class="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
        {/* Top Info Bar */}
        <div class="hidden md:block bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
          <div class="max-w-7xl mx-auto flex justify-between items-center font-medium">
            <div class="flex items-center space-x-6">
              <span class="flex items-center space-x-1.5">
                <MapPin class="w-3.5 h-3.5 text-orange-500" />
                <span>г. Сургут, Индустриальная улица, 21/1</span>
              </span>
              <span class="flex items-center space-x-1.5">
                <Clock class="w-3.5 h-3.5 text-orange-500" />
                <span>Пн-Вс: 08:00 – 20:00</span>
              </span>
            </div>
            <div class="flex items-center space-x-6">
              <span class="bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded text-[10px] border border-orange-500/20 uppercase tracking-wider font-bold">
                Собственное производство
              </span>
              <a href="tel:+73462779234" class="hover:text-white transition-colors flex items-center space-x-1 font-semibold text-slate-200">
                <Phone class="w-3 h-3 text-orange-500" />
                <span>+7 (3462) 77-92-34</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div class="px-4 py-3 md:py-4 max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div 
            id="logo-button"
            class="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab('main')}
          >
            <div class="relative w-10 h-10 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center rounded-lg border border-slate-700 shadow-md transform group-hover:scale-105 transition-all">
              <span class="text-orange-500 font-extrabold text-lg tracking-tighter">РВ</span>
              <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-semibold bg-orange-500 border-2 border-white rounded-full scale-100 animate-pulse"></div>
            </div>
            <div>
              <div class="flex items-center space-x-1">
                <span class="font-black text-xl tracking-tight text-slate-900 uppercase">РусВинт</span>
                <span class="text-xs font-bold bg-orange-500 text-white px-1.5 py-0.2 rounded">Сургут</span>
              </div>
              <p class="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">Завод винтовых свай</p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav class="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                class={`px-3.5 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Contact / Cart Action */}
          <div class="flex items-center space-x-3">
            {/* Call Request Button */}
            <button
              id="header-callback-btn"
              onClick={() => setCallbackModalOpen(true)}
              class="hidden sm:inline-flex px-4 py-2 text-xs font-bold text-slate-900 hover:text-white border border-slate-900 hover:bg-slate-900 rounded-md transition-all duration-200 uppercase tracking-wider cursor-pointer shadow-sm"
            >
              Заказать звонок
            </button>

            {/* Cart Button */}
            <button
              id="cart-trigger-btn"
              onClick={() => setCartOpen(true)}
              class="relative bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white p-2.5 rounded-lg flex items-center justify-center transition-all cursor-pointer shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 hover:scale-105"
            >
              <ShoppingBag class="w-5 h-5" />
              <AnimatePresence>
                {cartItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    class="absolute -top-1.5 -right-1.5 bg-slate-900 text-white text-[10px] font-black w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              class="lg:hidden text-slate-800 p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X class="w-6 h-6" /> : <Menu class="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              class="lg:hidden border-t border-slate-100 bg-white overflow-hidden shadow-inner"
            >
              <div class="px-4 py-3 space-y-1.5">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    class={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                      activeTab === item.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
                
                {/* Mobile Info & Actions */}
                <div class="pt-4 border-t border-slate-100 space-y-3">
                  <div class="flex items-center space-x-3 text-sm text-slate-600 font-medium px-4">
                    <MapPin class="w-4 h-4 text-orange-500" />
                    <span>г. Сургут, Индустриальная улица, 21/1</span>
                  </div>
                  <div class="flex items-center space-x-3 text-sm text-slate-600 font-medium px-4">
                    <Clock class="w-4 h-4 text-orange-500" />
                    <span>Пн-Вс: 08:00 – 20:00</span>
                  </div>
                  <div class="px-4 pt-1">
                    <a
                      href="tel:+73462779234"
                      class="flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-900 py-3 rounded-lg font-bold text-center transition-colors shadow-sm"
                    >
                      <Phone class="w-4 h-4 text-orange-500" />
                      <span>+7 (3462) 77-92-34</span>
                    </a>
                  </div>
                  <div class="px-4 pb-2">
                    <button
                      onClick={() => {
                        setCallbackModalOpen(true);
                        setMobileMenuOpen(false);
                      }}
                      class="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold uppercase tracking-wider text-xs transition-colors shadow-md shadow-orange-500/10 cursor-pointer"
                    >
                      Заказать обратный звонок
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Callback Request Modal */}
      <AnimatePresence>
        {callbackModalOpen && (
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCallbackModalOpen(false)}
              class="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            ></motion.div>

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              class="relative bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full border border-slate-100 overflow-hidden"
            >
              <button
                onClick={() => setCallbackModalOpen(false)}
                class="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X class="w-5 h-5" />
              </button>

              {!callbackSuccess ? (
                <>
                  <div class="flex items-center space-x-3 mb-4">
                    <div class="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                      <Phone class="w-5 h-5" />
                    </div>
                    <div>
                      <h3 class="text-xl font-bold text-slate-900">Заказать звонок</h3>
                      <p class="text-xs font-semibold text-slate-500">Завод Русский Винт Сургут</p>
                    </div>
                  </div>

                  <p class="text-slate-600 text-sm mb-6 leading-relaxed">
                    Заполните форму, и наш дежурный инженер-технолог свяжется с вами в течение <strong class="text-slate-900 font-bold">15 минут</strong> для расчета проекта и бесплатной консультации по грунтам Сургута.
                  </p>

                  <form onSubmit={handleCallbackSubmit} class="space-y-4">
                    <div>
                      <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Ваше Имя</label>
                      <input
                        type="text"
                        required
                        value={callbackName}
                        onChange={(e) => setCallbackName(e.target.value)}
                        placeholder="Константин"
                        class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-sm font-medium transition-all"
                      />
                    </div>
                    <div>
                      <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Номер Телефона</label>
                      <input
                        type="tel"
                        required
                        value={callbackPhone}
                        onChange={(e) => setCallbackPhone(e.target.value)}
                        placeholder="+7 (999) 123-45-67"
                        class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-slate-400 focus:outline-none text-sm font-medium transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      class="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-lg text-sm transition-all flex items-center justify-center space-x-2 shadow-lg shadow-slate-950/10 hover:shadow-slate-950/20 cursor-pointer text-center"
                    >
                      <span>Перезвоните мне</span>
                      <ArrowRight class="w-4 h-4" />
                    </button>
                    <p class="text-[10px] text-slate-400 text-center mt-2 font-medium">
                      Нажимая кнопку, вы соглашаетесь на обработку персональных данных в соответствии с ФЗ-152.
                    </p>
                  </form>
                </>
              ) : (
                <div class="text-center py-6 flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0.5, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 10 }}
                    class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4"
                  >
                    <CheckCircle class="w-10 h-10" />
                  </motion.div>
                  <h3 class="text-xl font-bold text-slate-900 mb-2">Заявка принята!</h3>
                  <p class="text-slate-600 text-sm mb-4 leading-relaxed max-w-sm">
                    Спасибо, {callbackName}. Наш инженер уже изучает карту грунтов вашего района. Ожидайте телефонного звонка на номер <strong class="text-slate-900 font-semibold">{callbackPhone}</strong> в самое ближайшее время.
                  </p>
                  <span class="text-xs text-slate-400 font-mono animate-pulse">Соединяем с оператором...</span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
