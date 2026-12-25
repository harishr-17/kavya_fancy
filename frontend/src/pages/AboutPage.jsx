import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Gift, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Our Boutique Story
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 leading-tight">
            Celebrating Everyday Grace & Festive Joy
          </h1>
          <p className="text-base text-ink-700 leading-relaxed">
            Born from a passion for delicate craftsmanship and Indian celebrations, <strong>Kavya Fancy Store</strong> brings together timeless kundan jewellery, pastel silk-thread bangles, velvet cosmetics, hair accessories, cuddly plush toys, and ribbon-wrapped gift hampers under one charming roof.
          </p>
          <p className="text-base text-ink-700 leading-relaxed">
            Every piece in our boutique is personally handpicked for finish, comfort, and gifting delight — whether you are styling a wedding trousseau, picking a birthday surprise, or treating yourself to a little sparkle.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-sm font-semibold shadow-lg transition-colors"
          >
            Explore Our Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="/images/bangles-1.jpg"
            alt="Silk thread bangles"
            className="rounded-3xl aspect-square object-cover shadow-lg border border-cream-300 mt-8"
          />
          <img
            src="/images/gifts-1.jpg"
            alt="Festive gift hamper"
            className="rounded-3xl aspect-square object-cover shadow-lg border border-cream-300"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            icon: Heart,
            title: 'Personal Boutique Touch',
            desc: 'Browse freely without logins and chat directly with us on WhatsApp for bangle sizes, combo suggestions, and custom hampers.',
          },
          {
            icon: Award,
            title: 'Quality Hand-Selected',
            desc: 'We inspect every stone setting, clasp, silk wrap, and gift box before it reaches your doorstep.',
          },
          {
            icon: Gift,
            title: 'Made For Gifting',
            desc: 'Complimentary pastel ribbon gift wrapping on orders above ₹999, plus special pricing on wedding return gifts.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-3xl border border-cream-300/80 p-7 shadow-[0_8px_24px_rgba(47,33,39,0.04)]"
            >
              <div className="w-12 h-12 rounded-2xl bg-blush-50 border border-blush-200 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-blush-500" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-900 mb-2">{card.title}</h3>
              <p className="text-sm text-ink-600 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
