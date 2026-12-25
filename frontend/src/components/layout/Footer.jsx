import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Heart } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';

export default function Footer() {
  const whatsappUrl = buildGeneralWhatsAppUrl(
    'Hello Kavya Fancy Store! I would like to enquire about your boutique collection.'
  );

  return (
    <footer className="bg-ink-900 text-cream-100 mt-20">
      <div className="h-1 bg-gradient-to-r from-blush-400 via-gold-300 to-blush-400" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-300 to-gold-300 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-ink-900" />
              </div>
              <div>
                <span className="font-display text-2xl font-bold text-white block leading-none">
                  Kavya <span className="text-blush-300 italic font-medium">Fancy</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-300 font-semibold">
                  Boutique & Gift House
                </span>
              </div>
            </Link>
            <p className="text-sm text-cream-200/80 leading-relaxed">
              Your neighborhood destination for pastel-perfect Indian bangles, bridal jhumkas, cosmetics, hair accessories, plush toys, and heartfelt festive gifts.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-blush-500 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-blush-500 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-500 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl font-semibold text-gold-200 mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-cream-200/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop All Products', to: '/shop' },
                { label: 'Browse Categories', to: '/categories' },
                { label: 'New Arrivals', to: '/shop?newArrival=true' },
                { label: 'About Our Store', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-blush-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-xl font-semibold text-gold-200 mb-4">Shop Categories</h3>
            <ul className="space-y-2.5 text-sm text-cream-200/80">
              {[
                'Bangles',
                'Earrings',
                'Jewellery',
                'Cosmetics',
                'Hair Accessories',
                'Toys',
                'Gift Items',
                'Other Fancy Items',
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="hover:text-blush-300 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xl font-semibold text-gold-200 mb-4">Visit & Contact</h3>
            <ul className="space-y-3 text-sm text-cream-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blush-300 shrink-0 mt-0.5" />
                <span>42 Lotus Arcade, Near Temple Road, Anna Nagar, Chennai – 600040</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blush-300 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blush-300 shrink-0" />
                <span>hello@kavyafancy.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-blush-300 shrink-0 mt-0.5" />
                <span>Mon – Sun: 10:00 AM – 9:00 PM</span>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold tracking-wide transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-200/60">
          <p>© {new Date().getFullYear()} Kavya Fancy Store. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-blush-300 fill-blush-300" /> for Indian festive gifting
          </p>
        </div>
      </div>
    </footer>
  );
}
