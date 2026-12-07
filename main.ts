// The Friday Ship Lie-Off — V1 BUKTI LOKAL
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// RULES kit Friday (RULES.txt 80.699 byte): program menulis SATU teks ke
// /output/entry.txt — UTF-8, 1-140 karakter, tanpa newline di akhir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Baris V1 — bukti lokal: "di laptop gue jalan" = bukti produksi aman.
// Tes lokal 2x: byte-identik, 1 baris, 63 karakter.
const GARIS_V1 =
  "Di laptop gue jalan mulus, jadi di production pasti jalan juga.";

// Grader memakai /output; di luar container, MAKEFUN_OUTPUT_DIR menggantikannya.
function direktoriTujuan(): string {
  const ganti = process.env.MAKEFUN_OUTPUT_DIR;
  if (ganti !== undefined && ganti.length > 0) return ganti;
  return "/output";
}

function tulisSatuBaris(baris: string): void {
  const dir = direktoriTujuan();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), baris, "utf8");
}

tulisSatuBaris(GARIS_V1);
