import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth } from '../firebase';

interface LoginSignupProps {
  onLoginSuccess: (email: string) => void;
  id?: string;
}

export const LoginSignup: React.FC<LoginSignupProps> = ({ onLoginSuccess, id = 'login-signup' }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please specify standard authorization identifiers.');
      return;
    }

    if (!isLogin && password.length < 6) {
      setError('Authorization key must be at least 6 characters.');
      return;
    }

    setLoading(true);

    if (isLogin) {
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          setLoading(false);
          onLoginSuccess(userCredential.user.email || email);
        })
        .catch((err) => {
          setLoading(false);
          if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
            setError('Authorization failed. Please check your credentials or click "Skip and enter offline core mode" below.');
          } else if (err.code === 'auth/invalid-email') {
            setError('Invalid email address format.');
          } else if (err.code === 'auth/operation-not-allowed') {
            setError('Email/Password credentials are not yet enabled in the Firebase Console. Please enable it in Auth -> Sign-in Method, or choose "Skip and enter offline core mode" below to test instantly.');
          } else {
            setError(err.message || String(err));
          }
        });
    } else {
      createUserWithEmailAndPassword(auth, email, password)
        .then(async (userCredential) => {
          if (name.trim()) {
            try {
              await updateProfile(userCredential.user, { displayName: name });
            } catch (pErr) {
              console.error("Profile update failed", pErr);
            }
          }
          setLoading(false);
          onLoginSuccess(userCredential.user.email || email);
        })
        .catch((err) => {
          setLoading(false);
          if (err.code === 'auth/email-already-in-use') {
            setError('Email is already registered. Switch to the Access/Login tab above.');
          } else if (err.code === 'auth/weak-password') {
            setError('Authorization key must be at least 6 characters.');
          } else if (err.code === 'auth/operation-not-allowed') {
            setError('Email/Password registration is not yet enabled in the Firebase Console. Please enable it in Auth -> Sign-in Method, or choose "Skip and enter offline core mode" below to test instantly.');
          } else {
            setError(err.message || String(err));
          }
        });
    }
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    setError('');
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((userCredential) => {
        setLoading(false);
        onLoginSuccess(userCredential.user.email || '');
      })
      .catch((err) => {
        setLoading(false);
        console.error("Google login failed:", err);
        if (err.code === 'auth/popup-closed-by-user') {
          setError('Google Login window was closed. Note: Because this preview runs in a sandboxed iframe, popups are often blocked. For Google login, click "Open App" (with arrow) in the top-right corner of AI Studio to open in a new tab, or choose "Skip and enter offline core mode" below.');
        } else if (err.code === 'auth/popup-blocked') {
          setError('Google Login popup was blocked. Please enable popups, click "Open App" at the top-right corner of AI Studio, or skip and use offline mode.');
        } else {
          setError(`Google authorization failed: ${err.message || String(err)}. We suggest opening the app in a new tab using the icon at the top right, or skipping below.`);
        }
      });
  };

  const skipLogin = () => {
    onLoginSuccess('sapnachhonkar1984@gmail.com');
  };

  return (
    <div id={id} className="flex-1 flex flex-col justify-center bg-[#0A0A0A] px-6 py-12 text-gray-200 select-none h-full relative overflow-hidden">
      
      {/* Dynamic Background visual anchor */}
      <div className="absolute inset-x-0 top-[-20%] h-1/2 bg-gradient-to-b from-[#6366F1]/15 to-transparent pointer-events-none blur-3xl" />
      <div className="absolute right-[-20%] bottom-[-20%] w-2/3 h-1/2 bg-gradient-to-t from-[#a855f7]/10 to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-xs mx-auto w-full space-y-7 z-10">
        
        {/* Brand visual logo */}
        <div className="text-center space-y-2 animate-in fade-in duration-500">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6366F1] via-[#a855f7] to-[#BF5AF2] flex items-center justify-center mx-auto shadow-[0_4px_24px_rgba(99,102,241,0.4)] hover:scale-105 transition-all duration-300">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="font-sans font-bold text-xl text-white tracking-widest uppercase">
              AURELIUS
            </h1>
            <p className="text-[10px] font-mono tracking-widest text-[#a855f7] font-semibold">
              COGNITIVE STILLNESS MATRIX
            </p>
          </div>
        </div>

        {/* Entry Message */}
        <div className="text-center px-2">
          <p className="text-xs text-gray-400/90 leading-relaxed font-light">
            {isLogin 
              ? 'Restore your focus state. Link your profile keys to access your system archives.' 
              : 'Establish a new secure workspace node to structure your parameters.'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-[#141414] rounded-full p-0.5 border border-white/5 max-w-[200px] mx-auto">
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 text-center py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              isLogin ? 'bg-[#6366F1] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Access
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 text-center py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              !isLogin ? 'bg-[#6366F1] text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Establish
          </button>
        </div>

        {/* Error notification */}
        {error && (
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-red-400 text-xs animate-in slide-in-from-top-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-[9.5px] font-mono tracking-widest text-gray-400/60 uppercase ml-0.5">
                CREATOR NAME
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Marcus Aurelius"
                className="w-full bg-[#141414] text-xs rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 px-3.5 py-2.5 text-white placeholder:text-gray-600 outline-none transition-all"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[9.5px] font-mono tracking-widest text-gray-400/60 uppercase ml-0.5">
              SECURE EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sapnachhonkar1984@gmail.com"
              className="w-full bg-[#141414] text-xs rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 px-3.5 py-2.5 text-white placeholder:text-gray-600 outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[9.5px] font-mono tracking-widest text-gray-400/60 uppercase ml-0.5">
              AUTHORIZATION KEY
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#141414] text-xs rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 px-3.5 py-2.5 text-white placeholder:text-gray-600 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-[#6366F1] text-white py-3 rounded-xl w-full text-xs font-semibold hover:scale-[1.01] active:scale-95 shadow-[0_4px_15px_rgba(99,102,241,0.35)] hover:shadow-[0_4px_22px_rgba(99,102,241,0.5)] cursor-pointer transition-all duration-200 mt-2 border border-[#8183f4]/20 disabled:opacity-55"
          >
            {loading ? (
              <span className="font-mono animate-pulse uppercase tracking-wider">Syncing Nodes...</span>
            ) : (
              <>
                <span>{isLogin ? 'Initialize Session' : 'Create secure key'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-2 opacity-35 py-1">
          <div className="flex-1 h-[1px] bg-white/20" />
          <span className="text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-bold">OR</span>
          <div className="flex-1 h-[1px] bg-white/20" />
        </div>

        {/* Google sign-in */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="flex items-center justify-center gap-2.5 bg-[#141414] hover:bg-[#1E1E22] text-white py-3 rounded-xl w-full text-xs font-semibold border border-white/5 active:scale-95 transition-all cursor-pointer disabled:opacity-55"
        >
          <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          <span>Authorize via Google Account</span>
        </button>

        {/* Bypass system button */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={skipLogin}
            className="w-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 hover:from-emerald-500/20 hover:to-teal-500/20 text-emerald-400 py-3 rounded-xl text-xs font-semibold border border-emerald-500/20 active:scale-95 transition-all cursor-pointer shadow-[0_4px_15px_rgba(16,185,129,0.05)]"
          >
            Skip & Enter Offline Core Sandbox
          </button>
        </div>

      </div>

    </div>
  );
};
