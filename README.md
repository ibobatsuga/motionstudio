# 5150 Motion Studio

Studio motion graphic dengan 115 gaya. Satu brief dikerjakan GPT Astra 6.3 dan Claude Opus 5.5 lewat SakelarAI, voice-over oleh Gemini TTS. Video direkam jadi MP4 di peramban.

## Isi di Vercel

Project > Settings > Environment Variables, lalu deploy ulang.

| Nama | Isi |
|---|---|
| `SAKELAR_API_KEY` | Kunci SakelarAI |
| `GEMINI_API_KEY` | Kunci Gemini |
| `KODE_AKSES` | Kode masuk studio, minimal 12 karakter |

Jangan menulis kunci di repo ini.

## Jalankan di komputer

```bash
npm install
npm run dev -- --tiruan   # penyedia tiruan, tanpa kunci dan biaya. Kode masuk: kode-uji-lokal
npm run uji               # uji server
```

Tanpa `--tiruan`, server membaca `.env.local`.

## Susunan

- `sumber/gaya.txt`: 115 gaya. `sumber/adegan/`: gambar kartu. `sumber/mesin/`: mesin gambar dan petunjuknya. `sumber/web/`: halaman.
- `api/`: masuk, tulis (dua model), suara (TTS).
- `alat/bangun.mjs`: menyusun `publik/`.
