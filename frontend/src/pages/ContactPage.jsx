import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Sparkles } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      toast.error('Please enter your name and message.');
      return;
    }
    const text = `Hello Kavya Fancy Store!\nName: ${form.name.trim()}\nPhone: ${
      form.phone.trim() || 'Not provided'
    }\nMessage: ${form.message.trim()}`;
    window.open(buildGeneralWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    toast.success('Redirecting to WhatsApp with your enquiry!');
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-600 font-semibold mb-2 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> We’d Love To Help
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 mb-3">
          Visit or Reach Out to Us
        </h1>
        <p className="text-sm text-ink-500">
          Ask about bangle sizes, custom gift hampers, wedding return gifts, or product availability — our boutique team responds quickly!
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[
            {
              icon: MapPin,
              title: 'Boutique Address',
              detail: '42 Lotus Arcade, Near Temple Road, Anna Nagar, Chennai – 600040',
            },
            { icon: Phone, title: 'Phone & WhatsApp', detail: '+91 98765 43210' },
            { icon: Mail, title: 'Email', detail: 'hello@kavyafancy.com' },
            { icon: Clock, title: 'Store Hours', detail: 'Monday – Sunday: 10:00 AM – 9:00 PM' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl border border-cream-300/80 p-5 flex items-start gap-4 shadow-[0_6px_20px_rgba(47,33,39,0.04)]"
              >
                <div className="w-11 h-11 rounded-2xl bg-blush-50 border border-blush-200 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-blush-500" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-900">{item.title}</h3>
                  <p className="text-sm text-ink-600 mt-0.5">{item.detail}</p>
                </div>
              </div>
            );
          })}

          <a
            href={buildGeneralWhatsAppUrl('Hello Kavya Fancy Store! I have an enquiry.')}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Instant Chat on WhatsApp
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 bg-white rounded-[2rem] border border-cream-300/80 p-6 sm:p-10 shadow-[0_14px_40px_rgba(47,33,39,0.05)] space-y-5"
        >
          <h2 className="font-display text-3xl font-bold text-ink-900">Send a Quick Message</h2>
          <p className="text-sm text-ink-500 -mt-3">
            Your enquiry will open directly in WhatsApp so we can assist you faster.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Priya Sharma"
                className="w-full px-4 py-3 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
              How can we help? *
            </label>
            <textarea
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us what products, sizes, or gift hamper ideas you are looking for..."
              className="w-full px-4 py-3 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 outline-none text-sm resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-ink-900 hover:bg-blush-600 text-white text-sm font-semibold shadow-lg transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
