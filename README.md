# Bapresensi - Aplikasi Presensi

Aplikasi presensi berbasis web menggunakan React dan Vite.

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite (Rolldown)
- **Styling**: Tailwind CSS v3
- **UI Components**: Custom shadcn-style components
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State Management**: React Context API

## Cara Menjalankan Aplikasi

### Windows (PowerShell Issue Fix)

Jika Anda mengalami error "running scripts is disabled on this system", jalankan perintah berikut di PowerShell sebagai Administrator:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Atau gunakan Command Prompt (CMD) sebagai alternatif:

```cmd
npm install
npm run dev
```

### Instalasi Dependencies

```bash
npm install
```

atau jika menggunakan pnpm:

```bash
pnpm install
```

### Development Server

```bash
npm run dev
```

atau

```bash
pnpm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### Build untuk Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Struktur Folder

```
app/
├── frontend/
│   └── src/
│       ├── components/
│       │   └── ui/          # UI components (Button, Input, Card, dll)
│       ├── context/         # React Context (Auth)
│       ├── pages/           # Halaman aplikasi
│       ├── lib/             # Utility functions
│       └── assets/          # Static assets
├── public/                  # Public assets
└── package.json
```

## Fitur

- ✅ Login & Register
- ✅ Protected Routes
- ✅ Dashboard
- ✅ Toast Notifications
- ✅ Responsive Design
- ✅ Dark Mode Ready

## Catatan Penting

1. Aplikasi menggunakan React 19 yang memiliki beberapa perubahan dari versi sebelumnya
2. Semua komponen UI sudah kompatibel dengan React 19
3. Menggunakan localStorage untuk menyimpan data user (mock authentication)

## Troubleshooting

### Error: Cannot find module '@/...'

Pastikan path alias sudah terkonfigurasi dengan benar di `vite.config.js` dan `jsconfig.json`.

### Error: Tailwind classes tidak bekerja

Pastikan file `tailwind.config.js` dan `postcss.config.js` sudah ada dan terkonfigurasi dengan benar.

### Error: PowerShell execution policy

Lihat bagian "Windows (PowerShell Issue Fix)" di atas.