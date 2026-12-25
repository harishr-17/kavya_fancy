import React from 'react';
import { Outlet } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';

export default function CustomerLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-ink-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Floating WhatsApp Quick Help Button */}
      <a
        href={buildGeneralWhatsAppUrl('Hello Kavya Fancy Store! I need help finding a product.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Order or enquire on WhatsApp"
        className="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold shadow-xl shadow-emerald-900/20 hover:scale-105 transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
