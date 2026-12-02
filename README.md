# Boost X — 2 Desember

Entri untuk bounty **"Boost make.fun's newest posts on X"**. Idenya
sederhana: akun X saya membuat sampai empat postingan sendiri, dan tiap
postingan mengutip atau membalas postingan @makefunai yang berbeda.
Setiap postingan membawa tulisan make.fun beserta play code bounty ini,
dan akun yang sama menyukai keempat postingan @makefunai yang dijawab.
Alamat keempat postingan saya tercatat di `POSTS.json`.

[![Bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/aldisahreva28-tech/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/aldisahreva28-tech/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

## Play code

`makefun-doughnut-ivory-awning`

## Menjalankan secara lokal

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Perintah di atas memeriksa `POSTS.json`, lalu menulis salinannya ke
`out/POSTS.json`. Salinan itu harus byte-identik dengan `POSTS.json` di
repo — bandingkan dengan:

```sh
cmp out/POSTS.json POSTS.json
```

## Cara kerja

`main.ts` membaca `POSTS.json` dari direktori `MAKEFUN_BOT_DIR`,
memeriksa bahwa `posts` adalah array berisi 1 sampai 4 alamat yang
tidak kosong, lalu menyalin berkas itu apa adanya ke direktori
`MAKEFUN_OUTPUT_DIR`. Kalau isinya tidak valid, program berhenti
dengan kode keluar 1 dan pesan kesalahan di stderr. Program tidak
pernah menghapus atau mengubah direktori output itu sendiri — ia
hanya menulis satu berkas di dalamnya.

## Lisensi

MIT — lihat `LICENSE`.
