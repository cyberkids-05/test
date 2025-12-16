import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/sonner';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import AuthIllustration from '@/components/ui/AuthIllustration';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Mohon isi semua field');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const result = login({ email });
      if (result.success) {
        toast.success('Login berhasil!');
        navigate('/dashboard');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      const result = login({ email: 'user@gmail.com', name: 'Ahmad Ramadhan' });
      if (result.success) {
        toast.success('Login dengan Google berhasil!');
        navigate('/dashboard');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col">
      {/* Top Section with Illustration */}
      <div className="auth-gradient-bg flex-shrink-0 relative overflow-hidden">
        <div className="h-[35vh] md:h-[40vh] flex items-center justify-center px-4">
          <AuthIllustration variant="login" />
        </div>
        {/* Decorative plants */}
        <div className="absolute bottom-0 left-4 w-16 h-24 opacity-60">
          <svg viewBox="0 0 64 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="32" cy="88" rx="16" ry="8" fill="#E5E7EB"/>
            <path d="M32 80V50" stroke="#9CA3AF" strokeWidth="2"/>
            <path d="M32 50C32 50 20 45 20 35C20 25 32 30 32 30" stroke="#9CA3AF" strokeWidth="2" fill="none"/>
            <path d="M32 60C32 60 44 55 44 45C44 35 32 40 32 40" stroke="#6B7280" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        <div className="absolute bottom-0 right-4 w-12 h-20 opacity-60">
          <svg viewBox="0 0 48 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="24" cy="72" rx="12" ry="6" fill="#E5E7EB"/>
            <path d="M24 65V40" stroke="#F59E0B" strokeWidth="2"/>
            <path d="M24 45L18 38" stroke="#F59E0B" strokeWidth="2"/>
            <path d="M24 50L30 42" stroke="#F59E0B" strokeWidth="2"/>
          </svg>
        </div>
      </div>

      {/* Bottom Section with Form */}
      <div className="flex-1 bg-card rounded-t-3xl -mt-6 relative z-10 animate-slide-up">
        <div className="px-6 py-8 max-w-md mx-auto">
          <h1 className="text-2xl font-bold text-accent mb-1">Selamat Datang!</h1>
          <p className="text-muted-foreground text-sm mb-6">Silahkan masuk untuk memulai aplikasi.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Masukkan Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-muted-foreground">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <button type="button" className="text-sm text-accent hover:underline font-medium">
                Lupa password?
              </button>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              variant="accent"
              size="full"
              disabled={isLoading}
              className="mt-2"
            >
              {isLoading ? 'Memproses...' : 'Masuk'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-card text-muted-foreground">Atau</span>
            </div>
          </div>

          {/* Google Login Button */}
          <Button
            type="button"
            variant="google"
            size="full"
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Masuk Dengan Google
          </Button>

          {/* Register Link */}
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Belum punya akun?{' '}
            <Link to="/register" className="text-accent font-semibold hover:underline">
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
