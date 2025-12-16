# 🚀 Cara Cepat Menjalankan Aplikasi

## ⚡ Quick Start (Windows)

### Jika PowerShell Bermasalah

Buka **Command Prompt (CMD)** dan jalankan:

```cmd
npm install
npm run dev
```

### Atau Fix PowerShell (Sekali Saja)

Buka **PowerShell sebagai Administrator** dan jalankan:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Setelah itu, jalankan di PowerShell biasa:

```powershell
npm install
npm run dev
```

## 📱 Akses Aplikasi

Setelah server berjalan, buka browser dan akses:
```
http://localhost:5173
```

## 🔐 Login Test

Gunakan email dan password apa saja untuk login (mock authentication):
- Email: `test@example.com`
- Password: `password123`

Atau klik tombol "Masuk Dengan Google" untuk login cepat.

## ✅ Semua Error Sudah Diperbaiki

1. ✅ React 19 compatibility issues
2. ✅ ESLint configuration errors
3. ✅ Vite configuration issues
4. ✅ Tailwind duplicate config
5. ✅ forwardRef implementation

## 📝 Catatan

- Aplikasi menggunakan localStorage untuk menyimpan data login
- Data akan hilang jika localStorage dibersihkan
- Ini adalah mock authentication (tidak ada backend)

## 🆘 Jika Masih Error

1. Hapus folder `node_modules` dan file `package-lock.json`
2. Jalankan ulang `npm install`
3. Jalankan `npm run dev`

Atau lihat file `FIXES.md` untuk detail lengkap semua perbaikan.