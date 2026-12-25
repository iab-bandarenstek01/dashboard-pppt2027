import React, { useState } from 'react';
import { useProgramContext } from '../context/ProgramContext';
import { AlertCircle, Clock, LogOut, RefreshCw, ShieldAlert } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const {
    loginWithGoogle,
    pendingApprovalUser,
    recheckPendingApproval,
    logout,
    showLogoutForAllUsers,
  } = useProgramContext();
  const [errorMessage, setErrorMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);

  const handleGoogleLogin = async () => {
    setErrorMessage('');
    setStatusMessage('');
    setIsGoogleLoading(true);
    try {
      const result = await loginWithGoogle();
      if (!result.success && !result.pendingActivation) {
        setErrorMessage(result.message || 'Log masuk dengan Google gagal.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleRecheck = async () => {
    setErrorMessage('');
    setStatusMessage('');
    setIsCheckingStatus(true);
    try {
      const res = await recheckPendingApproval();
      if (!res.activated) {
        setStatusMessage(res.message);
      }
    } finally {
      setIsCheckingStatus(false);
    }
  };

  const handleLogout = async () => {
    setErrorMessage('');
    setStatusMessage('');
    await logout();
  };

  if (pendingApprovalUser) {
    const isFirstTimePending = !pendingApprovalUser.lastLoginAt;
    return (
      <div className="max-w-md mx-auto my-12">
        <div className="bg-white border border-amber-200 rounded-xl shadow-sm p-6 sm:p-8">
          <div className="text-center mb-5">
            <div
              className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center border ${
                isFirstTimePending
                  ? 'bg-amber-50 border-amber-200 text-amber-600'
                  : 'bg-rose-50 border-rose-200 text-rose-600'
              }`}
            >
              {isFirstTimePending ? (
                <Clock className="w-6 h-6" />
              ) : (
                <ShieldAlert className="w-6 h-6" />
              )}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-tight">
              {isFirstTimePending
                ? 'Menunggu Pengaktifan Akaun'
                : 'Akaun Belum Diaktifkan'}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-600 mt-2 leading-relaxed">
              {isFirstTimePending
                ? 'Emel anda telah disahkan dalam rekod Pegawai dan ID anda telah didaftarkan di Pengurusan ID Admin. Sila tunggu Super Admin klik AKTIFKAN sebelum anda boleh log masuk ke dalam sistem.'
                : 'Akaun anda buat masa ini tidak aktif. Sila tunggu Super Admin mengaktifkan semula akaun anda sebelum anda boleh log masuk ke dalam sistem.'}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs mb-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-500 uppercase">Status</span>
              <span
                className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] border ${
                  isFirstTimePending
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300'
                }`}
              >
                {isFirstTimePending ? 'Menunggu Pengaktifan Admin' : 'Tidak Aktif'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
              <span className="font-semibold text-slate-500 uppercase">ID Pengguna</span>
              <span className="font-mono font-bold text-slate-900">{pendingApprovalUser.id}</span>
            </div>
            <div className="flex items-start justify-between gap-2 border-t border-slate-200 pt-2">
              <span className="font-semibold text-slate-500 uppercase shrink-0">Nama</span>
              <span className="font-bold text-slate-900 text-right">{pendingApprovalUser.name}</span>
            </div>
            {pendingApprovalUser.emel && (
              <div className="flex items-start justify-between gap-2 border-t border-slate-200 pt-2">
                <span className="font-semibold text-slate-500 uppercase shrink-0">Emel</span>
                <span className="font-medium text-slate-800 text-right break-all">
                  {pendingApprovalUser.emel}
                </span>
              </div>
            )}
            {pendingApprovalUser.pusat && (
              <div className="flex items-start justify-between gap-2 border-t border-slate-200 pt-2">
                <span className="font-semibold text-slate-500 uppercase shrink-0">Pusat</span>
                <span className="font-medium text-slate-800 text-right">
                  {pendingApprovalUser.pusat}
                </span>
              </div>
            )}
            {pendingApprovalUser.jabatan && (
              <div className="flex items-start justify-between gap-2 border-t border-slate-200 pt-2">
                <span className="font-semibold text-slate-500 uppercase shrink-0">Jabatan</span>
                <span className="font-medium text-slate-800 text-right">
                  {pendingApprovalUser.jabatan}
                </span>
              </div>
            )}
          </div>

          {statusMessage && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            <button
              type="button"
              disabled={isCheckingStatus}
              onClick={handleRecheck}
              className="flex-1 py-2.5 px-4 text-xs sm:text-sm font-bold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${isCheckingStatus ? 'animate-spin' : ''}`} />
              <span>{isCheckingStatus ? 'Menyemak...' : 'Semak Status'}</span>
            </button>
            {showLogoutForAllUsers && (
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 py-2.5 px-4 text-xs sm:text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 active:scale-[0.99] rounded-lg transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Keluar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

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
