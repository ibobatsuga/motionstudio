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

## Mode Claude Code (tanpa SakelarAI)

Web yang sama jalan di komputermu. Model dijalankan Claude Code dengan login Claude-mu, jadi tanpa biaya API dan tanpa kode akses.

```bash
npm install
npm start                 # buka http://localhost:5150
```

- Butuh Claude Code yang sudah masuk: jalankan `claude` sekali di Terminal, lalu `/login`.
- Hanya Claude Opus 5.5. GPT dan mode banding tidak tersedia.
- Claude Code dipanggil tanpa alat, MCP, hook, pengaturan, dan CLAUDE.md. Ganti model atau usaha berpikir lewat `CLAUDE_MODEL` dan `CLAUDE_EFFORT`.
- Voice-over tetap lewat Gemini. Isi `GEMINI_API_KEY` di `.env.local` kalau mau memakainya.
- Server hanya menerima permintaan dari komputer ini. Pemakaian dihitung dari langganan Claude-mu.

## Jalankan di komputer

```bash
npm install
npm run dev -- --tiruan   # penyedia tiruan, tanpa kunci dan biaya. Kode masuk: kode-uji-lokal
npm run uji               # uji server
```

Tanpa `--tiruan`, server membaca `.env.local`.

## Susunan

- `sumber/gaya.txt`: 115 gaya. `sumber/adegan/`: gambar kartu. `sumber/mesin/`: mesin gambar dan petunjuknya. `sumber/web/`: halaman.
- `api/`: masuk, tulis (dua model, atau Claude Code lewat `_claude-code.js`), suara (TTS).
- `alat/bangun.mjs`: menyusun `publik/`.
