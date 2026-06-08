# Stroke Risk Dashboard - Data Mining Deployment

Project ini adalah versi deployment dari notebook Data Mining untuk identifikasi risiko stroke.
Aplikasi dibuat dengan **Next.js + TypeScript + Recharts** supaya mudah dibuka di VS Code dan mudah deploy ke Vercel.

## Isi Project

- `/` Dashboard utama: ringkasan dataset, model, dan hasil evaluasi.
- `/predict` Form prediksi risiko stroke.
- `/visualisasi` Visualisasi distribusi data, faktor risiko, evaluasi model, K-Means, contoh output prediksi, dan riwayat output yang disimpan dari halaman prediksi.
- `/lib/strokeModel.ts` Model Logistic Regression yang sudah dikonversi ke TypeScript.
- `/lib/dashboardData.ts` Data statistik untuk visualisasi.
- `/data` Dataset dan notebook final sebagai referensi.

## Cara menjalankan di VS Code

```bash
npm install
npm run dev
```

Buka:

```bash
http://localhost:3000
```

## Cara deploy ke Vercel

1. Push folder ini ke GitHub.
2. Buka Vercel, import repository.
3. Framework preset: Next.js.
4. Build command: `npm run build`.
5. Output directory: biarkan default.
6. Deploy.

## Catatan Penting

Hasil aplikasi ini adalah prediksi berbasis model data mining, bukan diagnosis medis. Untuk keputusan kesehatan tetap perlu pemeriksaan tenaga medis.

## Model

Model deployment: Logistic Regression + Class Weight.
Dataset stroke sangat imbalance: data stroke hanya 4.87% dari total data. Karena itu model menggunakan `class_weight='balanced'` agar kelas stroke lebih diperhatikan.
