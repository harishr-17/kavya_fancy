import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, Sparkles, ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('admin@kavyafancy.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/admin';

  if (isAuthenticated) {
    navigate(from, { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      toast.success('Welcome back to Kavya Admin!');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush-50 via-cream-100 to-gold-100/70 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-600 hover:text-blush-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Customer Storefront
        </Link>

        <div className="bg-white rounded-[2rem] border border-gold-300/70 shadow-[0_20px_50px_rgba(47,33,39,0.08)] overflow-hidden">
          <div className="bg-gradient-to-r from-ink-900 to-[#452e37] px-8 py-8 text-center text-white">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-blush-300 to-gold-300 flex items-center justify-center mb-3 shadow-md">
              <Sparkles className="w-6 h-6 text-ink-900" />
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight">
              Kavya <span className="text-blush-300 italic font-medium">Admin</span> Portal
            </h1>
            <p className="text-xs text-cream-200/80 mt-1">
              Sign in to manage products, categories & banners
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            {error && (
              <div className="px-4 py-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink-300 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kavyafancy.com"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 focus:ring-2 focus:ring-blush-100 outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-ink-300 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-11 pr-11 py-3 rounded-2xl bg-cream-50 border border-cream-300 focus:border-blush-400 focus:ring-2 focus:ring-blush-100 outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full bg-ink-900 hover:bg-blush-600 disabled:opacity-60 text-white text-sm font-semibold shadow-lg transition-colors cursor-pointer"
            >
              {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>

            <div className="p-4 rounded-2xl bg-gold-100/60 border border-gold-200 text-xs text-ink-700 space-y-1">
              <p className="font-semibold text-gold-600 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Development Demo Credentials
              </p>
              <p>
                Email: <code className="bg-white px-1.5 py-0.5 rounded">admin@kavyafancy.com</code>
              </p>
              <p>
                Password: <code className="bg-white px-1.5 py-0.5 rounded">KavyaAdmin@123</code>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
