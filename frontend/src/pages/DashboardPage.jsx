import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import { 
  Settings, 
  Home, 
  ClipboardCheck, 
  GraduationCap, 
  Users, 
  CalendarDays,
  ArrowRight,
  Calendar
} from 'lucide-react';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('beranda');

  // Get current date in Indonesian format
  const currentDate = new Date();
  const options = { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' };
  const formattedDate = currentDate.toLocaleDateString('id-ID', options);

  // Get greeting based on time
  const getGreeting = () => {
    const hour = currentDate.getHours();
    if (hour < 12) return 'Selamat Pagi!';
    if (hour < 15) return 'Selamat Siang!';
    if (hour < 18) return 'Selamat Sore!';
    return 'Selamat Malam!';
  };

  // Mock attendance data
  const attendanceData = [
    { label: 'Hadir', count: 0, color: 'bg-status-present-bg', textColor: 'text-status-present' },
    { label: 'Izin', count: 0, color: 'bg-status-permit-bg', textColor: 'text-status-permit' },
    { label: 'Sakit', count: 0, color: 'bg-status-sick-bg', textColor: 'text-status-sick' },
    { label: 'Alpha', count: 0, color: 'bg-status-absent-bg', textColor: 'text-status-absent' },
  ];

  const handleLogout = () => {
    logout();
    toast.success('Logout berhasil!');
    navigate('/login');
  };

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'presensi', label: 'Presensi', icon: ClipboardCheck },
    { id: 'nilai', label: 'Nilai', icon: GraduationCap },
    { id: 'siswa', label: 'Siswa', icon: Users },
  ];

  return (
    <div className="min-h-screen min-h-dvh bg-background flex flex-col pb-20">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-4 sticky top-0 z-20">
        <div className="max-w-lg mx-auto">
          {/* Logo */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-accent">ba</span>presensi
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
              title="Pengaturan"
            >
              <Settings className="w-6 h-6" />
            </button>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-avatar-purple flex items-center justify-center text-lg font-bold text-primary-foreground">
              {user?.avatar || 'A'}
            </div>
            <div>
              <p className="text-sm text-primary-foreground/80">{getGreeting()}</p>
              <p className="text-lg font-semibold">{user?.name || 'Ahmad Ramadhan'}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-4 max-w-lg mx-auto w-full">
        {/* Date and Semester Card */}
        <Card className="mb-4 border-0 shadow-soft animate-fade-in">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-foreground capitalize">{formattedDate}</p>
              <p className="text-sm text-muted-foreground">Semester Ganjil</p>
            </div>

            {/* Attendance Stats */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {attendanceData.map((item) => (
                <div
                  key={item.label}
                  className={`status-card ${item.color}`}
                >
                  <span className={`text-2xl font-bold ${item.textColor}`}>
                    {item.count}
                  </span>
                  <span className="text-xs text-muted-foreground mt-1">{item.label}</span>
                </div>
              ))}
            </div>

            {/* View All Schedule Link */}
            <button className="flex items-center justify-between w-full text-accent hover:underline text-sm font-medium">
              <span>Lihat Semua Jadwal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </CardContent>
        </Card>

        {/* Agenda & Jurnal Card */}
        <Card className="mb-6 border-0 shadow-soft animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Agenda & Jurnal</h3>
                <p className="text-sm text-muted-foreground">Atur agenda & jurnal mengajar anda.</p>
              </div>
              <Badge className="bg-accent text-accent-foreground hover:bg-accent/90">
                PRO
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Empty State Illustration */}
        <div className="flex flex-col items-center justify-center py-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="w-64 h-48 mb-4">
            <svg viewBox="0 0 256 192" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Person */}
              <circle cx="90" cy="50" r="16" fill="#FCD5B5"/>
              <path d="M75 70C75 70 80 65 90 65C100 65 105 70 105 70L110 120H70L75 70Z" fill="#1B3458"/>
              <path d="M70 120L65 150H115L110 120H70Z" fill="#374151"/>
              <path d="M65 150L60 175H85L80 150H65Z" fill="#374151"/>
              <path d="M95 150L90 175H115L110 150H95Z" fill="#374151"/>
              {/* Arms */}
              <path d="M75 75L55 95L65 105" stroke="#1B3458" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M105 75L140 90" stroke="#1B3458" strokeWidth="8" strokeLinecap="round"/>
              {/* Hand pointing */}
              <circle cx="145" cy="90" r="6" fill="#FCD5B5"/>
              
              {/* Calendar */}
              <rect x="130" y="45" width="100" height="80" rx="8" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2"/>
              <rect x="130" y="45" width="100" height="20" rx="8" fill="hsl(var(--secondary))"/>
              <rect x="130" y="55" width="100" height="10" fill="hsl(var(--secondary))"/>
              
              {/* Calendar dots/marks */}
              <circle cx="150" cy="85" r="4" fill="hsl(var(--accent))"/>
              <circle cx="170" cy="85" r="4" fill="hsl(var(--accent))"/>
              <circle cx="190" cy="85" r="4" fill="hsl(var(--muted))"/>
              <circle cx="210" cy="85" r="4" fill="hsl(var(--accent))"/>
              
              <circle cx="150" cy="105" r="4" fill="hsl(var(--muted))"/>
              <circle cx="170" cy="105" r="4" fill="hsl(var(--accent))"/>
              <circle cx="190" cy="105" r="4" fill="hsl(var(--accent))"/>
              <circle cx="210" cy="105" r="4" fill="hsl(var(--muted))"/>
            </svg>
          </div>
          <p className="text-muted-foreground text-center">Anda tidak memiliki jadwal hari ini.</p>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-bottom z-30">
        <div className="max-w-lg mx-auto flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id !== 'beranda') {
                    toast.info(`Fitur ${item.label} coming soon!`);
                  }
                }}
                className={`bottom-nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'text-accent' : ''}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-accent' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
