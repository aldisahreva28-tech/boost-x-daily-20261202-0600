// main.ts — entri Boost X 2 Des.
//
// Program ini membaca POSTS.json (daftar alamat post X yang dibuat untuk
// bounty ini), memastikan isinya masuk akal, lalu menyalin berkas itu
// byte demi byte ke direktori output. Grader menjalankannya sebagai
// `node /bot/main.ts` dari working directory "/" dengan env
// MAKEFUN_BOT_DIR dan MAKEFUN_OUTPUT_DIR, jadi semua path dibangun dari
// env tersebut — tidak ada path relatif yang diasumsikan.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const inPath = join(botDir, "POSTS.json");

let bytes: Buffer;
try {
  bytes = readFileSync(inPath);
} catch {
  die(`tidak dapat membaca ${inPath}`);
}

let data: unknown;
try {
  data = JSON.parse(bytes.toString("utf8"));
} catch {
  die("POSTS.json bukan JSON yang valid");
}

if (data === null || typeof data !== "object" || Array.isArray(data)) {
  die('POSTS.json harus berupa objek dengan properti "posts"');
}

const posts: unknown = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  die('"posts" harus berupa array');
}
if (posts.length < 1 || posts.length > 4) {
  die(`jumlah post harus 1 sampai 4, ditemukan ${posts.length}`);
}
// Setiap entri harus alamat post yang nyata, bukan string kosong atau
// spasi saja — kalau ada satu saja yang tidak memenuhi, seluruh entri
// dianggap tidak valid.
for (const [i, post] of posts.entries()) {
  if (typeof post !== "string" || post.trim().length === 0) {
    die(`posts[${i}] harus berupa string alamat yang tidak kosong`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), bytes);
