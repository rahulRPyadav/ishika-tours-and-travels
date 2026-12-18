
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Lock,
  Mail,
  Loader2,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email: email.trim(),
        password,
      });

      if (res.data.token && res.data.user?.role === 'admin') {
        localStorage.setItem('adminToken', res.data.token);
        localStorage.setItem('adminUser', JSON.stringify(res.data.user));
        navigate('/admin');
      } else {
        setError('This account does not have administrator access.');
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed. Please verify your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071923] via-[#0B3542] to-[#087F83] flex items-center justify-center p-4 relative overflow-hidden">

      <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-400/20 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/20 rounded-full blur-[100px]" />

      <div className="relative w-full max-w-md bg-white rounded-[28px] p-7 sm:p-10 shadow-2xl shadow-black/30">

        <div className="mb-9">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 text-[#087F83] flex items-center justify-center mb-6">
            <Lock size={27} />
          </div>

          <p className="text-[#087F83] text-xs font-extrabold tracking-[2px] uppercase mb-3">
            Welcome Back
          </p>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Admin Login
          </h2>

          <p className="text-slate-500 text-sm mt-3 leading-6">
            Sign in to access your dashboard and manage your travel business.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm mb-6"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-bold text-slate-700 mb-2"
            >
              Email Address
            </label>

            <div className="relative group">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#087F83] transition"
              />

              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-[#087F83] focus:ring-4 focus:ring-teal-500/10"
                placeholder="Enter your email address"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-bold text-slate-700 mb-2"
            >
              Password
            </label>

            <div className="relative group">
              <Lock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#087F83] transition"
              />

              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-[#087F83] focus:ring-4 focus:ring-teal-500/10"
                placeholder="Enter your password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#087F83] transition"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-3 bg-gradient-to-r from-[#087F83] to-[#105363] hover:from-[#076d70] hover:to-[#0B3542] text-white font-extrabold py-4 px-5 rounded-xl transition-all duration-300 shadow-lg shadow-teal-900/20 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <Loader2 size={19} className="animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                Sign In to Dashboard
                <ArrowRight size={19} />
              </>
            )}
          </button>
        </form>

        <div className="flex items-center gap-3 my-8">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-[10px] font-bold text-slate-400 tracking-widest">
            SECURE ADMIN AREA
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default AdminLogin;
