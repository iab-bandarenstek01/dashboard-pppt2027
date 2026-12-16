import React, { useState } from 'react';
import { useProgramContext } from '../context/ProgramContext';
import { AlertCircle } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { loginWithGoogle } = useProgramContext();
  const [errorMessage, setErrorMessage] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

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
    <div className="max-w-md mx-auto my-12">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
        {/* Header without Icon */}
        <div className="text-center mb-6">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 uppercase text-center mb-2 tracking-tight">
            LOG MASUK AKAUN PENGGUNA
          </h2>
          <p className="text-xs sm:text-sm font-medium text-slate-600 text-center leading-relaxed">
            Log masuk menggunakan akaun institusi anda untuk mengakses aplikasi. Hanya e-mel berdomain @iab.moe.gov.my dibenarkan.
          </p>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Google Sign-In Button (1.5x larger text) */}
        <button
          type="button"
          disabled={isGoogleLoading}
          onClick={handleGoogleLogin}
          className="w-full py-3.5 px-5 text-base sm:text-lg font-bold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
          <span>{isGoogleLoading ? 'Menyambung ke Google...' : 'Teruskan dengan Google'}</span>
        </button>
      </div>
    </div>
  );
};
