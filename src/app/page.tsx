import Image from "next/image";

// Every outbound link in one place.
const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.pemimpinteknologi.qpos";
const SHOPEE_URL = "https://shopee.co.id/product/870555700/41371339995/";
const WHATSAPP_URL = "https://wa.me/6281936242236";
const TERMS_URL = "https://rifqi22424.github.io/qpos-terms/";
const PRIVACY_URL = "https://qpos-privacy-policy.vercel.app";

// Pro price as shown inside the app. Change both when the price changes.
const PRO_PRICE = "Rp 99.000";
const PRO_PRICE_NORMAL = "Rp 259.000";

const features = [
  {
    title: "Jualan cepat",
    lead: "Ketuk menu, atur jumlah, bayar. Selesai dalam hitungan detik.",
    points: [
      "Tunai, QRIS, transfer, atau metode bayar Anda sendiri",
      "Tombol uang pas, kembalian dihitung otomatis",
      "Diskon diatur sekali, tinggal pilih saat bayar",
      "Nomor antrian, data pelanggan, dan bayar nanti (kasbon)",
    ],
    image: { src: "/landing/phone-order.webp", alt: "Layar pesanan baru di QPOS", kind: "phone" },
  },
  {
    title: "Struk rapi",
    lead: "Cetak ke printer thermal atau kirim lewat WhatsApp.",
    points: [
      "Printer thermal Bluetooth atau jaringan, 58 mm dan 80 mm",
      "Bagikan struk sebagai gambar lewat WhatsApp, Telegram, atau email",
      "Nama toko, alamat, nomor telepon, dan pesan terima kasih",
    ],
    image: { src: "/landing/receipt.webp", alt: "Contoh struk yang dicetak dari QPOS", kind: "receipt" },
  },
  {
    title: "Menu dan stok",
    lead: "Semua produk di satu tempat, lengkap dengan foto dan harga modal.",
    points: [
      "Foto, harga jual, harga modal, kategori, dan barcode",
      "Scan barcode dengan kamera HP",
      "Impor semua menu sekaligus dari Excel",
      "Catat stok masuk dan pantau jumlah stok",
    ],
    image: { src: "/landing/phone-menu.webp", alt: "Daftar menu di QPOS", kind: "phone" },
  },
  {
    title: "Laporan dan arus kas",
    lead: "Lihat menu terlaris dan uang masuk-keluar tanpa menghitung manual.",
    points: [
      "Laporan per pesanan, per menu, dan per metode pembayaran",
      "Hari ini, kemarin, bulan ini, atau tanggal pilihan sendiri",
      "Arus kas: catat pemasukan dan pengeluaran, lihat saldo",
    ],
    image: { src: "/landing/tablet-report.webp", alt: "Laporan penjualan di QPOS", kind: "tablet" },
  },
] as const;

const businesses = [
  "Kedai kopi",
  "Toko roti",
  "Warung makan",
  "Seblak",
  "Angkringan",
  "Food truck",
  "Kios",
  "Rumah makan",
  "Toko kelontong",
  "Lapak pasar",
];

const freeList = [
  "Catat penjualan tanpa batas",
  "Cetak dan bagikan struk",
  "Menu, kategori, barcode, impor Excel",
  "Stok masuk dan jumlah stok",
  "Laporan penjualan dan arus kas",
  "Data pelanggan dan kasbon",
  "Backup dan restore data",
];

const proList = [
  "Ekspor laporan ke PDF dan Excel (CSV)",
  "Grafik penjualan",
  "Logo toko di struk",
  "Catat stok keluar",
];

const steps = [
  {
    title: "Beli di Shopee",
    text: "Pesan QPOS Pro di toko resmi kami. Bayar sekali, tanpa biaya bulanan.",
  },
  {
    title: "Terima kode aktivasi",
    text: "Kode aktivasi Pro dikirim ke email Anda setelah pesanan diproses.",
  },
  {
    title: "Aktifkan di aplikasi",
    text: "Buka Pengaturan, pilih QPOS Pro, lalu masukkan kode. Fitur Pro langsung terbuka.",
  },
];

// Real public reviews, in the reviewers' own words.
const reviews = [
  {
    text: "Aplikasinya cepet banget, gaada loading atau lemot sama sekali. Mantap.",
    name: "s*****7",
    source: "Pembeli di Shopee",
  },
  {
    text: "Aplikasinya oke banget nih.",
    name: "Andri Alfarizky",
    source: "Ulasan Google Play",
  },
  {
    text: "Kemudahan: mudah. Alhamdulillah berjalan lancar.",
    name: "nanatt._",
    source: "Pembeli di Shopee",
  },
];

const faqs = [
  {
    q: "Apakah QPOS benar-benar gratis?",
    a: "Ya. Mencatat penjualan, mencetak struk, mengatur menu dan stok, serta melihat laporan semuanya gratis. QPOS Pro hanya menambah ekspor laporan, grafik penjualan, logo di struk, dan stok keluar.",
  },
  {
    q: "Apakah perlu internet?",
    a: "Tidak. Semua data tersimpan di HP atau tablet Anda, jadi QPOS tetap jalan saat sinyal hilang. Internet hanya dipakai sekali, saat mengaktifkan QPOS Pro.",
  },
  {
    q: "Perangkat apa yang bisa dipakai?",
    a: "HP dan tablet Android. Tampilan menyesuaikan layar tablet secara otomatis.",
  },
  {
    q: "Printer apa yang didukung?",
    a: "Printer thermal Bluetooth atau jaringan, ukuran kertas 58 mm dan 80 mm.",
  },
  {
    q: "Bagaimana kalau saya ganti HP?",
    a: "Backup data di HP lama, lalu restore di HP baru. Untuk QPOS Pro, pilih reset perangkat di aplikasi; kode OTP dikirim ke email Anda, dan lisensi bisa diaktifkan lagi di HP baru. Lisensi tetap berlaku.",
  },
  {
    q: "Apakah QPOS Pro dibayar tiap bulan?",
    a: "Tidak. Bayar sekali, dipakai selamanya di satu perangkat.",
  },
  {
    q: "Di mana data saya disimpan?",
    a: "Di perangkat Anda sendiri, bukan di server kami. Karena itu, backup data secara rutin agar aman kalau HP rusak atau hilang.",
  },
];

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"
      />
    </svg>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-5 w-5 flex-none ${className}`} viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3-4.2 4.2a1 1 0 0 1-1.4 0L6.3 11a1 1 0 1 1 1.4-1.4l1.1 1.1 3.5-3.5a1 1 0 0 1 1.4 1.4Z"
      />
    </svg>
  );
}

function PlayButton({ label = "Unduh gratis di Google Play", light = false }: { label?: string; light?: boolean }) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-base font-bold transition ${
        light
          ? "bg-white text-brand-dark hover:bg-brand-tint"
          : "bg-brand text-white hover:bg-brand-dark"
      }`}
    >
      <PlayIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

function ShopeeButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={SHOPEE_URL}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center justify-center rounded-xl bg-shopee px-6 py-3.5 text-base font-bold text-white transition hover:bg-shopee-dark ${className}`}
    >
      {label}
    </a>
  );
}

function Screenshot({ src, alt, kind }: { src: string; alt: string; kind: "phone" | "tablet" | "receipt" }) {
  if (kind === "receipt") {
    return (
      <div className="flex justify-center rounded-3xl bg-brand px-6 py-10">
        <Image src={src} alt={alt} width={560} height={1125} className="h-auto w-48 rotate-2 drop-shadow-2xl sm:w-56" />
      </div>
    );
  }
  if (kind === "tablet") {
    return (
      <div className="rounded-3xl bg-brand p-5 sm:p-8">
        <div className="rounded-2xl bg-ink p-2 shadow-2xl">
          <Image src={src} alt={alt} width={1400} height={933} className="h-auto w-full rounded-lg" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center rounded-3xl bg-brand px-6 py-10">
      <div className="w-48 rounded-[2rem] bg-ink p-2 shadow-2xl sm:w-56">
        <Image src={src} alt={alt} width={640} height={1377} className="h-auto w-full rounded-[1.5rem]" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-white text-ink">
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="flex items-center gap-2.5 text-xl font-extrabold text-brand-dark">
            <Image src="/landing/qpos-logo.svg" alt="" width={36} height={36} className="rounded-lg" />
            QPOS
          </a>
          <div className="hidden items-center gap-7 text-[15px] font-semibold text-muted md:flex">
            <a className="hover:text-brand" href="#fitur">Fitur</a>
            <a className="hover:text-brand" href="#pro">Gratis vs Pro</a>
            <a className="hover:text-brand" href="#aktivasi">Cara aktivasi</a>
            <a className="hover:text-brand" href="#faq">FAQ</a>
          </div>
          <a
            href={PLAY_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            <PlayIcon className="h-4 w-4" />
            Unduh gratis
          </a>
        </nav>
      </header>

      {/* Hero: what it is, who it is for, what to do next */}
      <section id="top" className="overflow-hidden bg-brand text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="mb-4 inline-block rounded-full bg-accent px-3.5 py-1 text-sm font-bold text-ink">
              Gratis · Tanpa internet · Tanpa daftar akun
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Aplikasi kasir gratis untuk warung, kafe, dan toko.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Catat penjualan dalam hitungan detik, cetak struk, dan lihat menu
              yang paling laris. Semua data tersimpan di HP Anda, jadi jualan
              tidak berhenti saat sinyal hilang.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PlayButton light />
              <a
                href="#pro"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/70 px-6 py-3 text-base font-bold text-white transition hover:bg-white/10"
              >
                Lihat QPOS Pro
              </a>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-2xl font-extrabold">1.500+</dt>
                <dd className="text-sm text-white/75">unduhan di Google Play</dd>
              </div>
              <div>
                <dt className="text-2xl font-extrabold">4,6 ★</dt>
                <dd className="text-sm text-white/75">rating Google Play</dd>
              </div>
              <div>
                <dt className="text-2xl font-extrabold">30 bahasa</dt>
                <dd className="text-sm text-white/75">dan 44 mata uang</dd>
              </div>
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-xl pb-10 lg:pb-0">
            <div className="rounded-2xl bg-ink p-2 shadow-2xl">
              <Image
                src="/landing/tablet-order.webp"
                alt="QPOS di tablet: memilih menu dan membuat pesanan"
                width={1400}
                height={933}
                priority
                className="h-auto w-full rounded-lg"
              />
            </div>
            <div className="absolute -bottom-2 -left-3 w-[30%] rounded-[1.4rem] bg-ink p-1.5 shadow-2xl sm:-left-8 lg:-bottom-10">
              <Image
                src="/landing/phone-order.webp"
                alt="QPOS di HP"
                width={640}
                height={1377}
                priority
                className="h-auto w-full rounded-[1.1rem]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three reasons, in the owner's own terms */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-extrabold">Gratis untuk jualan sehari-hari</h2>
            <p className="mt-2 text-muted">Tanpa biaya bulanan dan tanpa batas jumlah transaksi.</p>
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Jalan tanpa internet</h2>
            <p className="mt-2 text-muted">Data tersimpan di perangkat Anda. Sinyal hilang, kasir tetap buka.</p>
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Langsung pakai</h2>
            <p className="mt-2 text-muted">Tidak perlu daftar akun. Pasang, isi menu, mulai jualan.</p>
          </div>
        </div>
      </section>

      <section id="fitur" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          Semua yang dibutuhkan kasir, tanpa yang bikin ribet.
        </h2>
        <div className="mt-12 space-y-16 md:space-y-24">
          {features.map((f, i) => (
            <div key={f.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <Screenshot {...f.image} />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold">{f.title}</h3>
                <p className="mt-3 text-lg text-muted">{f.lead}</p>
                <ul className="mt-6 space-y-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check className="mt-0.5 text-brand" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Cocok untuk usaha seperti ini</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {businesses.map((b) => (
              <li key={b} className="rounded-full border border-line bg-white px-4 py-2 font-semibold">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Free versus Pro: the one decision this page asks for */}
      <section id="pro" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Gratis sudah cukup untuk jualan. Pro untuk yang butuh lebih.</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Mulai dengan versi gratis. Upgrade ke Pro kapan saja; data Anda tetap ada.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line p-7 sm:p-9">
            <h3 className="text-xl font-extrabold">QPOS Gratis</h3>
            <p className="mt-3 text-4xl font-extrabold">Rp 0</p>
            <p className="mt-1 text-muted">Selamanya</p>
            <ul className="mt-7 space-y-3">
              {freeList.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-0.5 text-brand" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PlayButton label="Unduh gratis" />
            </div>
          </div>
          <div className="rounded-3xl bg-brand p-7 text-white sm:p-9">
            <h3 className="text-xl font-extrabold">QPOS Pro</h3>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
              <span className="text-4xl font-extrabold">{PRO_PRICE}</span>
              <span className="text-lg text-white/70 line-through">{PRO_PRICE_NORMAL}</span>
            </p>
            <p className="mt-1 text-white/80">Sekali bayar, tanpa biaya bulanan</p>
            <p className="mt-7 font-bold">Semua fitur gratis, ditambah:</p>
            <ul className="mt-3 space-y-3">
              {proList.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-0.5 text-accent" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ShopeeButton label="Beli QPOS Pro di Shopee" />
            </div>
          </div>
        </div>
      </section>

      <section id="aktivasi" className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Cara mengaktifkan QPOS Pro</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-muted">
            <b className="text-ink">Ganti HP?</b> Pilih reset perangkat di menu QPOS Pro. Kode OTP dikirim ke
            email Anda, lalu lisensi bisa diaktifkan di HP baru. Tidak perlu beli lagi.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Kata pengguna</h2>
        <p className="mt-3 text-muted">Ulasan publik di Google Play dan Shopee.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col border-t-2 border-ink pt-5">
              <div className="text-accent-dark" aria-label="5 dari 5 bintang">★★★★★</div>
              <blockquote className="mt-3 text-lg font-semibold leading-snug">“{r.text}”</blockquote>
              <figcaption className="mt-auto pt-5 text-sm text-muted">
                <b className="block text-ink">{r.name}</b>
                {r.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="faq" className="bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Pertanyaan umum</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {f.q}
                  <span className="text-2xl font-normal text-muted transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-muted">
            Masih ada pertanyaan?{" "}
            <a className="font-bold text-brand underline underline-offset-4" href={WHATSAPP_URL} target="_blank" rel="noopener">
              Chat kami di WhatsApp
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-brand text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Pasang hari ini, langsung jualan.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
            Gratis, tanpa daftar akun. Upgrade ke Pro kapan saja kalau butuh.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PlayButton light />
            <ShopeeButton label={`Beli Pro, ${PRO_PRICE}`} />
          </div>
        </div>
      </section>

      <footer className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5 text-xl font-extrabold">
              <Image src="/landing/qpos-logo.svg" alt="" width={32} height={32} className="rounded-lg" />
              QPOS
            </p>
            <p className="mt-3 max-w-sm text-white/65">
              Kasir gratis dan offline untuk usaha kecil di Indonesia. Dibuat oleh Pemimpin Teknologi Indonesia, Sukabumi.
            </p>
          </div>
          <div>
            <h2 className="font-bold">Produk</h2>
            <ul className="mt-3 space-y-2 text-white/65">
              <li><a className="hover:text-white" href={PLAY_URL} target="_blank" rel="noopener">Unduh di Google Play</a></li>
              <li><a className="hover:text-white" href={SHOPEE_URL} target="_blank" rel="noopener">QPOS Pro di Shopee</a></li>
              <li><a className="hover:text-white" href="#faq">Pertanyaan umum</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold">Bantuan</h2>
            <ul className="mt-3 space-y-2 text-white/65">
              <li><a className="hover:text-white" href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a className="hover:text-white" href={PRIVACY_URL} target="_blank" rel="noopener">Kebijakan Privasi</a></li>
              <li><a className="hover:text-white" href={TERMS_URL} target="_blank" rel="noopener">Syarat dan Ketentuan</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/50">
            © {new Date().getFullYear()} QPOS. Google Play dan logo Google Play adalah merek dagang Google LLC.
          </p>
        </div>
      </footer>
    </main>
  );
}
