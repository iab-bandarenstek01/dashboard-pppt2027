import React, { useState } from 'react';
import { useProgramContext } from '../context/ProgramContext';
import { ShieldCheck, Lock, User, AlertCircle, KeyRound, Eye, EyeOff } from 'lucide-react';

const STORAGE_REMEMBER_CREDS = 'pppt_login_remember_v1';

interface RememberedCredentials {
  remember: boolean;
  userId: string;
  password: string;
}

const loadRememberedCredentials = (): RememberedCredentials => {
  try {
    const raw = localStorage.getItem(STORAGE_REMEMBER_CREDS);
    if (!raw) return { remember: false, userId: '', password: '' };
    const parsed = JSON.parse(raw) as Partial<RememberedCredentials>;
    if (parsed && parsed.remember && typeof parsed.userId === 'string') {
      const savedId = parsed.userId.trim();
      return {
        remember: true,
        userId: savedId.includes('@') ? savedId.toLowerCase() : savedId.toUpperCase(),
        password: typeof parsed.password === 'string' ? parsed.password : '',
      };
    }
  } catch {}
  return { remember: false, userId: '', password: '' };
};

export const AdminLogin: React.FC = () => {
  const { login, loginWithGoogle } = useProgramContext();
  const initialCreds = loadRememberedCredentials();
  const [userId, setUserId] = useState(initialCreds.userId);
  const [password, setPassword] = useState(initialCreds.password);
  const [rememberMe, setRememberMe] = useState(initialCreds.remember);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleToggleRemember = (checked: boolean) => {
    setRememberMe(checked);
    if (!checked) {
      try {
        localStorage.removeItem(STORAGE_REMEMBER_CREDS);
      } catch {}
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const rawInput = userId.trim();
    const normalizedId = rawInput.includes('@') ? rawInput.toLowerCase() : rawInput.toUpperCase();
    if (!normalizedId) {
      setErrorMessage('Sila masukkan Emel atau ID Pengguna.');
      return;
    }
    if (!password) {
      setErrorMessage('Sila masukkan Kata Laluan.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await login(normalizedId, password);
      if (!result.success) {
        setErrorMessage(result.message || 'Log masuk gagal.');
      } else {
        try {
          if (rememberMe) {
            localStorage.setItem(
              STORAGE_REMEMBER_CREDS,
              JSON.stringify({
                remember: true,
                userId: normalizedId,
                password,
              })
            );
          } else {
            localStorage.removeItem(STORAGE_REMEMBER_CREDS);
          }
        } catch {}
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage('');
    setIsGoogleLoading(true);
    try {
      const result = await loginWithGoogle();
      if (!result.success) {
        setErrorMessage(result.message || 'Log masuk dengan Google gagal.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-8">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
        {/* Header with Icon */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center mx-auto mb-3 shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 uppercase text-center mb-1.5 tracking-tight">
            LOG MASUK AKAUN PENGGUNA
          </h2>
          <p className="text-xs sm:text-sm font-medium text-slate-600 text-center leading-relaxed">
            Sila masukkan Emel / ID Pengguna dan Kata Laluan atau log masuk menggunakan akaun Google berdaftar mengikut tahap kebenaran anda.
          </p>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Emel / ID Pengguna
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                autoFocus
                autoComplete="email"
                value={userId}
                onChange={(e) => {
                  const val = e.target.value;
                  setUserId(val.includes('@') ? val : val.toUpperCase());
                }}
                placeholder="CTH: nama@iab.moe.gov.my atau AMAN"
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 text-slate-900 font-medium tracking-wide"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Kata Laluan
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-9 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 text-slate-900 font-medium tracking-wide"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                title={showPassword ? 'Sembunyi Kata Laluan' : 'Papar Kata Laluan'}
                aria-label={showPassword ? 'Sembunyi Kata Laluan' : 'Papar Kata Laluan'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-slate-700 font-medium cursor-pointer select-none pt-0.5">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => handleToggleRemember(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 accent-slate-900 cursor-pointer"
            />
            <span>Ingat ID Pengguna dan Kata Laluan</span>
          </label>

          <button
            type="submit"
            disabled={isLoading || isGoogleLoading}
            className="w-full mt-2 py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 rounded-md hover:bg-slate-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <KeyRound className="w-4 h-4" />
            <span>{isLoading ? 'Mengesahkan...' : 'Log Masuk'}</span>
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
            <span className="bg-white px-2.5 text-slate-400">atau</span>
          </div>
        </div>

        {/* Google Sign-In Button */}
        <button
          type="button"
          disabled={isLoading || isGoogleLoading}
          onClick={handleGoogleLogin}
          className="w-full py-2.5 px-4 text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 hover:border-slate-400 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 shadow-2xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.105-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.225 1.18-3.24 0-5.98-2.19-6.96-5.13H1.04v3.14C3.055 21.19 7.21 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.04 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.04C.38 7.5 0 8.99 0 10.68c0 1.69.38 3.18 1.04 4.5l4-1.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.055 2.81 1.04 6.82l4 3.14C6.02 7.02 8.76 4.75 12 4.75Z"
            />
          </svg>
          <span>{isGoogleLoading ? 'Menyambung ke Google...' : 'Log Masuk dengan Google'}</span>
        </button>
        <p className="text-[11px] text-slate-500 text-center mt-2">
          Gunakan akaun Google atau DELIMa yang berdaftar dalam sistem.
        </p>
      </div>
    </div>
  );
};
