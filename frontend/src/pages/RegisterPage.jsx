import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/sonner';
import { User, Building2, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import AuthIllustration from '@/components/ui/AuthIllustration';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    school: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, school, email, password } = formData;

    if (!name || !school || !email || !password) {
      toast.error('Mohon isi semua field');
      return;
    }

    if (password.length < 6) {
      toast.error('Password minimal 6 karakter');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const result = register(formData);
      if (result.success) {
        toast.success('Pendaftaran berhasil!');
        navigate('/dashboard');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col">
      {/* Top Section with Illustration */}
      <div className="auth-gradient-bg flex-shrink-0 relative overflow-hidden">
        <div className="h-[30vh] md:h-[35vh] flex items-center justify-center px-4">
          <AuthIllustration variant="register" />
        </div>
        {/* Decorative plants */}
        <div className="absolute bottom-0 left-4 w-16 h-24 opacity-60">
          <svg viewBox="0 0 64 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="32" cy="88" rx="16" ry="8" fill="#E5E7EB"/>
            <path d="M32 80V50" stroke="#F5F5F5" strokeWidth="2"/>
            <path d="M32 50C32 50 20 45 20 35C20 25 32 30 32 30" stroke="#F5F5F5" strokeWidth="2" fill="none"/>
            <path d="M32 60C32 60 44 55 44 45C44 35 32 40 32 40" stroke="#D1D5DB" strokeWidth="2" fill="none"/>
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
          <h1 className="text-2xl font-bold text-accent mb-6">Pendaftaran Akun</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-muted-foreground">
                Nama Lengkap
              </Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Masukkan Nama Lengkap"
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-12"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* School Field */}
            <div className="space-y-2">
              <Label htmlFor="school" className="text-sm font-medium text-muted-foreground">
                Nama Sekolah
              </Label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="school"
                  name="school"
                  type="text"
                  placeholder="Masukkan Nama Sekolah"
                  value={formData.school}
                  onChange={handleChange}
                  className="pl-12"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Masukkan Email"
                  value={formData.email}
                  onChange={handleChange}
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
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan Password"
                  value={formData.password}
                  onChange={handleChange}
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

            {/* Register Button */}
            <Button
              type="submit"
              variant="accent"
              size="full"
              disabled={isLoading}
              className="mt-4"
            >
              {isLoading ? 'Memproses...' : 'Buat Akun'}
            </Button>
          </form>

          {/* Login Link */}
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-accent font-semibold hover:underline">
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
