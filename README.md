# Benerjuga Awards 2026: halaman vote + report

- `/` adalah halaman vote buat follower. Siapa aja bisa vote tanpa login.
- `/admin.html` adalah report hasil vote, cuma bisa dibuka pakai password (admin key).

## Isi folder

| File | Fungsinya |
|---|---|
| `data.js` | Daftar kategori & nominasi. Ubah di sini kalau ada revisi. |
| `index.html` | Halaman vote |
| `admin.html` | Halaman report (pemenang sementara, grafik, download CSV) |
| `api/vote.js`, `api/results.js` | API untuk simpan & baca vote |
| `slides/` | Taruh PNG slide nominasi dari Canva di sini (lihat di bawah) |

## Deploy ke Vercel (sekitar 10 menit)

1. **Upload project.** Masukkan folder ini ke repo GitHub, lalu di vercel.com pilih **Add New → Project** dan pilih repo itu. Framework Preset: **Other**. Langsung **Deploy**.
   (Alternatif tanpa GitHub: install Vercel CLI, lalu jalankan `vercel` di folder ini.)
2. **Sambungkan database.** Di project Vercel buka **Storage → Create Database → Upstash (Redis)**. Pilih paket gratis, lalu **Connect** ke project ini. Env `KV_REST_API_URL` dan `KV_REST_API_TOKEN` akan terisi otomatis.
3. **Bikin password report.** Buka **Settings → Environment Variables** dan tambahkan `ADMIN_KEY` = password bebas (yang susah ditebak).
4. **Redeploy.** Buka **Deployments → ⋯ → Redeploy** supaya env barunya kebaca.
5. **Cek.** Buka `namaproject.vercel.app` untuk vote dan `namaproject.vercel.app/admin.html` untuk report.

## Foto nominasi dari Canva

1. Di Canva: **Share → Download → PNG**, pilih **halaman 2 sampai 11**, lebar 1080.
2. Rename hasil download-nya jadi `01.png` sampai `10.png`, urut sesuai nominasi 01/10 sampai 10/10.
3. Taruh di folder `slides/`, lalu deploy ulang (push ke GitHub atau jalankan `vercel` lagi).

Foto tiap nominasi dipotong otomatis dari kotak-kotak di slide. Kalau layout kotak di Canva nggak diubah, hasil potongannya pas.
Kalau sebuah slide belum ada, kotak nominasinya tetap muncul tapi cuma berisi inisial namanya.

## Pengaturan lain (Environment Variables)

| Nama | Isi | Gunanya |
|---|---|---|
| `VOTING_CLOSED` | `1` | Menutup voting. Report tetap bisa dibuka. |
| `MAX_VOTES_PER_IP` | angka, default `30` | Batas kiriman dari satu jaringan per 24 jam |

Setiap kali mengubah env, lakukan Redeploy.

## Aturan anti-curang

- Satu perangkat atau browser cuma bisa vote sekali.
- Ada batas jumlah vote per jaringan (IP) per 24 jam.
- Batasnya sengaja dibuat cukup longgar supaya satu kantor atau kos tetap bisa vote.

Ini bukan proteksi 100%: orang yang niat bisa vote lagi pakai mode incognito atau browser lain.
Untuk awards seru-seruan, cara ini umumnya sudah cukup.

## Catatan penting

- **Jangan ubah urutan nominasi** di `data.js` setelah voting dibuka. Vote disimpan berdasarkan urutan, bukan nama.
- Ganti nama nominasi (misalnya membetulkan typo) aman.
- Semua data vote dikasih awalan `bja26:` di database. Kalau mau reset buat testing, hapus key yang berawalan itu di dashboard Upstash.
