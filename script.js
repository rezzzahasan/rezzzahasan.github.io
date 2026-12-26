{
  // ---------- Text in both languages ----------
  const T = {
    id: {
      script: "dari angka jadi",
      big: "insight.",
      lead: "<span class=\"type\">Data Analyst &amp; Web Developer.</span><br /><b>Hello world! Saya Reza, lulusan Sistem Informasi UNHAS<img class=\"uni-logo\" src=\"img/unhas.webp\" alt=\"\" width=\"201\" height=\"240\" />, sekarang magang di Telkom Indonesia.</b>",
      lViz: "# Dashboard Tableau",
      vizHint: "geser →",
      vizOpen: "Buka Tableau",
      vizDetails: "Lihat rincian",
      vizAll: "Lihat semua",
      vizLink: "Buka di Tableau Public",
      vizLoad: "Memuat dashboard…",
      vizSlow: "Masih memuat. Anda juga bisa membuka Tableau Public langsung.",
      vizFail: "Tableau belum bisa dimuat. Pratinjau tetap tersedia di sini.",
      toolsPause: "Hentikan gerakan logo",
      toolsPlay: "Jalankan gerakan logo",
      lExp: "# Pengalaman",
      lEdu: "# Pendidikan",
      expBefore: "Pengalaman sebelumnya",
      exp2Role: "Project Manager &amp; Designer",
      exp2Meta: "Infinite Learning (MSIB Batch 6) · Feb – Jul 2024",
      exp2Desc: "Memimpin tim proyek, mendesain UI di Figma, dan membangun front-end dengan React dan Tailwind CSS.",
      exp3Role: "UI/UX Designer Intern",
      exp3Meta: "Niagahoster · Des 2023 – Jan 2024",
      exp3Desc: "Melakukan riset pengguna, menyusun user journey, dan menguji desain lewat usability testing.",
      eduUni: "S1 Sistem Informasi · IPK 3,66",
      eduBadge: "LULUS JULI 2026",
      badge: "SEDANG MAGANG",
      role: "<b>Data Analyst &amp; Visualization Intern.</b> Unit Performance, Risk &amp; Quality (PRQ), sejak Nov 2026.",
      t1: "Menyiapkan data dan membuat dashboard serta laporan untuk memantau performa, risiko, dan kualitas.",
      t2: "Excel, Power BI, dan aplikasi internal Telkom.",
      cvShort: "Lihat CV",
      lFolder: "# Karya",
      lFeat: "# Proyek unggulan",
      featBadge: "STUDI KASUS",
      featSub: "Web app kasir, stok, dan upah untuk bengkel keluarga. Dipakai pemilik dan 2 kasir.",
      s1: "Masalah", s2: "Proses", s3: "Hasil",
      featCta: "Baca studi kasus",
      caseOpen: "Baca studi kasus",
      nProj: "3 proyek",
      nWeb: "2 proyek",
      nData: "2 proyek",
      you: "Designer",
      hr: "Analyst",
      cert: "Sertifikat",
      data: "Analisis Data",
      nCert: "5 sertifikat",
      lSkill: "# Keahlian",
      dataviz: "Visualisasi data",
      analysis: "Analisis data",
      auto: "Otomasi VBA &amp; Apps Script",
      lContact: "# Kontak",
      coffee: "Ada lowongan atau proyek? Chat saya",
      sharkSay: "Yuk, ngobrol! 👋",
      sharkAria: "Maskot hiu, ketuk untuk menyapa",
      close: "Tutup",
      mailCopied: "Email disalin",
      mailTip: "Salin email",
    },
    en: {
      script: "from numbers to",
      big: "insight.",
      lead: "<span class=\"type\">Data Analyst &amp; Web Developer.</span><br /><b>Hello world! I'm Reza, an Information Systems graduate from Hasanuddin University<img class=\"uni-logo\" src=\"img/unhas.webp\" alt=\"\" width=\"201\" height=\"240\" />, now interning at Telkom Indonesia.</b>",
      lViz: "# Tableau Dashboards",
      vizHint: "swipe →",
      vizOpen: "Open Tableau",
      vizDetails: "View details",
      vizAll: "See all",
      vizLink: "Open on Tableau Public",
      vizLoad: "Loading dashboard…",
      vizSlow: "Still loading. You can also open Tableau Public directly.",
      vizFail: "Tableau couldn't load. You can still view the preview here.",
      toolsPause: "Pause the moving logos",
      toolsPlay: "Play the moving logos",
      lExp: "# Experience",
      lEdu: "# Education",
      expBefore: "Earlier experience",
      exp2Role: "Project Manager &amp; Designer",
      exp2Meta: "Infinite Learning (MSIB Batch 6) · Feb – Jul 2024",
      exp2Desc: "Led the project team, designed the UI in Figma and built the front end with React and Tailwind CSS.",
      exp3Role: "UI/UX Designer Intern",
      exp3Meta: "Niagahoster · Dec 2023 – Jan 2024",
      exp3Desc: "Ran user research, mapped user journeys and tested designs through usability testing.",
      eduUni: "Bachelor of Information Systems · GPA 3.66",
      eduBadge: "GRADUATED JULY 2026",
      badge: "CURRENT INTERNSHIP",
      role: "<b>Data Analyst &amp; Visualization Intern.</b> Performance, Risk &amp; Quality (PRQ) unit, since Nov 2026.",
      t1: "Preparing data and building dashboards and reports to monitor performance, risk and quality.",
      t2: "Excel, Power BI and Telkom's internal tools.",
      cvShort: "View CV",
      lFolder: "# Work",
      lFeat: "# Featured project",
      featBadge: "CASE STUDY",
      featSub: "A cashier, stock and wage web app for my family's repair shop. Used by the owner and 2 cashiers.",
      s1: "Problem", s2: "Process", s3: "Result",
      featCta: "Read the case study",
      caseOpen: "Read the case study",
      nProj: "3 projects",
      nWeb: "2 projects",
      nData: "2 projects",
      you: "Designer",
      hr: "Analyst",
      cert: "Certificates",
      data: "Data Analysis",
      nCert: "5 certificates",
      lSkill: "# Skills",
      dataviz: "Data visualization",
      analysis: "Data analysis",
      auto: "VBA &amp; Apps Script automation",
      lContact: "# Contact",
      coffee: "Hiring or have a project? Message me",
      sharkSay: "Let's chat! 👋",
      sharkAria: "Shark mascot, tap to say hi",
      close: "Close",
      mailCopied: "Email copied",
      mailTip: "Copy email",
    }
  };

  // Folder contents. Optional fields: img (picture), d (story), pts (key points).
  const folders = {
    id: {
      data: { title: "Analisis Data", items: [
        { img: "img/karirnex-dashboard.webp", t: "Analisis Penjualan Omnichannel: 10.000 Transaksi",
          s: "Excel · PivotTable · VBA · Bootcamp KarirNex, Agu 2026",
          d: "Studi kasus toko oleh-oleh dengan tiga sheet yang saling terhubung: 2.500 pelanggan, 10.000 transaksi, dan 54.961 baris detail produk (data latihan, bukan data toko asli). Saya mengolahnya dari data mentah sampai jadi dashboard dan laporan yang siap dibaca.",
          pts: [
            "Menjawab pertanyaan bisnis dengan COUNTIF dan SUMIFS, lalu mengelompokkan 10.000 transaksi secara otomatis memakai nested IF.",
            "Membangun dashboard interaktif dengan PivotTable dan PivotChart: pendapatan Rp9,17 M, 89,6% pesanan selesai, puncak transaksi di bulan Mei.",
            "Memperbaiki bug macro VBA yang salah membaca kolom, lalu memakainya untuk membuat laporan PowerPoint otomatis.",
            "Merangkum semua temuan jadi laporan Word 14 halaman dan deck presentasi."
          ] },
        { t: "Dashboard Kepegawaian Rumah Sakit",
          s: "Power BI · Proyek kuliah, Des 2023",
          d: "Dashboard satu halaman untuk melihat komposisi pegawai sebuah RSUD di Makassar (data 2022) dalam sekali lihat.",
          pts: [
            "Kartu ringkasan jumlah pegawai, laki-laki, dan perempuan.",
            "Grafik komposisi berdasarkan pendidikan, pangkat golongan, dan kelas jabatan.",
            "Filter jabatan supaya pembaca bisa menyaring datanya sendiri."
          ] }
      ]},
      web: { title: "Web App", items: [
        { t: "Aplikasi Penjualan Maestro Motor", s: "Dibangun dengan bantuan AI · Self-hosted · Mulai Okt 2026",
          d: "Web app kasir, stok, dan upah untuk bengkel keluarga. Dipakai pemilik dan 2 kasir.", go: "maestro" },
        { img: "img/ratu-boga.webp", t: "Ratu Boga", s: "Web development",
          d: "Mendesain dan membangun halaman utama website Ratu Boga." }
      ]},
      maestro: { title: "Studi kasus", items: [
        { t: "Aplikasi Penjualan Maestro Motor", s: "Dibangun dengan bantuan AI · Self-hosted · Mulai Okt 2026",
          d: "Web app kasir, stok, dan upah untuk bengkel dan toko sparepart keluarga. Dirancang mengikuti cara kerja pemilik, bukan memaksa pemilik mengikuti aplikasi.",
          cs: [
            { k: "Masalah", p: "Toko belum punya pencatatan. Nota hanya dibuat kalau pelanggan minta.",
              pts: [
                "Stok sering selisih, dan barang kadang dipesan dobel padahal masih ada.",
                "Jasa Service yang sudah dibayar langsung oleh pelanggan kadang ditagih lagi ke toko.",
                "Untuk memastikan siapa bekerja dan jam berapa, pemilik harus memutar ulang CCTV."
              ] },
            { k: "Proses", p: "Dibangun mulai Oktober 2026 setelah lulus, dengan bantuan AI di laptop, lalu di-deploy sendiri memakai domain gratis dan laptop sebagai server.",
              pts: [
                "Toko pernah mencoba aplikasi kasir berbayar, tapi fiturnya terlalu banyak dan membingungkan. Jadi aplikasi ini hanya berisi fitur yang benar-benar dipakai.",
                "Diuji langsung oleh penggunanya: pemilik dan dua kasir yang bergantian hari.",
                "Tiap revisi berangkat dari pertanyaan sederhana: bagian mana yang susah saat input data, cek stok, dan di kasir, sampai apakah tulisan dan warnanya cukup jelas."
              ] },
            { k: "Hasil", p: "Sekarang alur uang dan barang di toko jauh lebih jelas.",
              pts: [
                "Penjualan barang, jasa Service, stok masuk dan keluar, retur, serta upah karyawan tercatat di satu tempat.",
                "Stok bisa dicek sebelum order, dan pembayaran upah Service tercatat sehingga mudah dicocokkan.",
                "Datanya memperlihatkan barang paling laku, waktu paling ramai, dan porsi jasa Service dibanding penjualan barang.",
                "Pelajaran terbesar: untuk pengguna orang tua, fitur sedikit tapi tepat lebih berguna daripada aplikasi yang lengkap."
              ] }
          ] }
      ]},
      uiux: { title: "UI/UX", items: [
        { img: "img/yukuliah.webp", t: "YuKuliah: Aplikasi Rekomendasi Kampus", s: "Skripsi · Design Thinking · Figma, 2026",
          d: "Ada 4.416 perguruan tinggi aktif di Indonesia, dan calon mahasiswa sering kebanjiran informasi. YuKuliah membantu mereka menemukan jurusan dan kampus yang cocok lewat tes minat RIASEC, pencarian kampus, serta info pendaftaran dan beasiswa.",
          pts: [
            "Wawancara 5 calon pengguna, lalu menyusun persona, user flow, sitemap, dan design system.",
            "Prototipe dari wireframe sampai high-fidelity di Figma.",
            "Uji usability dengan SUS pada 20 responden: skor 84,75, kategori Excellent (grade A)."
          ] },
        { img: "img/Niagahoster.webp", t: "Niagahoster", s: "Redesign · Project-Based Internship, Des 2023 – Jan 2024",
          d: "Redesign landing page dan alur checkout supaya pembelian paket hosting lebih mudah." },
        { img: "img/HiColleagues.webp", t: "HiColleagues", s: "Redesign landing page",
          d: "Redesign landing page di Figma dengan susunan dan hierarki visual yang lebih jelas." }
      ]},
      cert: { title: "Sertifikat", items: [
        { img: "img/cert-karirnex.webp", t: "Microsoft Office Specialist: Excel, Word & PowerPoint", s: "KarirNex · Agu 2026 · Predikat EXPERT" },
        { img: "img/cert-msib.webp", t: "Studi Independen Web Development (MSIB Batch 6)", s: "Infinite Learning · Feb – Jun 2024" },
        { img: "img/Certificate-Niagahoster.webp", t: "UI/UX Designer Project-Based Internship", s: "Niagahoster × Rakamin · Des 2023 – Jan 2024" },
        { img: "img/Certificate-MySkill.webp", t: "Figma for UI/UX Design", s: "MySkill · Feb 2024" },
        { img: "img/cert-myskill-dashboard.webp", t: "Designing Dashboard UI", s: "MySkill · Jan 2024" }
      ]}
    },
    en: {
      data: { title: "Data Analysis", items: [
        { img: "img/karirnex-dashboard.webp", t: "Omnichannel Sales Analysis: 10,000 Transactions",
          s: "Excel · PivotTable · VBA · KarirNex Bootcamp, Aug 2026",
          d: "A case study of a souvenir shop with three linked sheets: 2,500 customers, 10,000 transactions and 54,961 product lines (practice data, not a real store's). I took it from raw data all the way to a dashboard and a ready-to-read report.",
          pts: [
            "Answered business questions with COUNTIF and SUMIFS, then auto-grouped all 10,000 transactions with nested IFs.",
            "Built an interactive PivotTable and PivotChart dashboard: Rp9.17B revenue, 89.6% of orders completed, transactions peaking in May.",
            "Fixed a VBA macro bug that read the wrong column, then used it to generate a PowerPoint report automatically.",
            "Wrapped the findings into a 14-page Word report and a presentation deck."
          ] },
        { t: "Hospital Staff Dashboard",
          s: "Power BI · University project, Dec 2023",
          d: "A one-page dashboard showing the staff make-up of a public hospital in Makassar (2022 data) at a glance.",
          pts: [
            "Summary cards for total, male and female staff.",
            "Charts by education level, civil-service rank and job class.",
            "A job filter so readers can slice the data themselves."
          ] }
      ]},
      web: { title: "Web App", items: [
        { t: "Maestro Motor Sales App", s: "Built with AI assistance · Self-hosted · Started Oct 2026",
          d: "A cashier, stock and wage web app for my family's repair shop. Used by the owner and 2 cashiers.", go: "maestro" },
        { img: "img/ratu-boga.webp", t: "Ratu Boga", s: "Web development",
          d: "Designed and built the core pages of the Ratu Boga website." }
      ]},
      maestro: { title: "Case study", items: [
        { t: "Maestro Motor Sales App", s: "Built with AI assistance · Self-hosted · Started Oct 2026",
          d: "A cashier, stock and wage web app for my family's motorcycle repair and parts shop. Designed around how the owner works, instead of making the owner adapt to the app.",
          cs: [
            { k: "Problem", p: "The shop kept no records. Receipts were written only when a customer asked for one.",
              pts: [
                "Stock often didn't add up, and parts were sometimes reordered while still on the shelf.",
                "Service jobs already paid for by the customer were sometimes claimed again from the shop.",
                "To check who worked and when, the owner had to rewind the CCTV footage."
              ] },
            { k: "Process", p: "Started in October 2026 after graduating. Built with AI assistance on my laptop, then self-deployed on a free domain with the laptop as the server.",
              pts: [
                "The shop had tried a paid POS app, but it had so many features it confused the owner. This app only has the features the shop actually uses.",
                "Tested by its real users: the owner and two cashiers who work on different days.",
                "Every revision started from simple questions: what's hard when entering data, checking stock or at the till, down to whether the text and colours are clear enough."
              ] },
            { k: "Result", p: "Money and stock at the shop are now far clearer.",
              pts: [
                "Sales of parts and service jobs, stock in and out, returns and staff wages all live in one place.",
                "Stock can be checked before ordering, and service wage payments are recorded, so they're easy to reconcile.",
                "The data shows the best-selling items, the busiest times, and the share of service work versus parts sales.",
                "Biggest lesson: for older users, a few well-chosen features beat a complete app."
              ] }
          ] }
      ]},
      uiux: { title: "UI/UX", items: [
        { img: "img/yukuliah.webp", t: "YuKuliah: Campus Recommendation App", s: "Undergraduate thesis · Design Thinking · Figma, 2026",
          d: "Indonesia has 4,416 active universities, and future students are often buried in information. YuKuliah helps them find a fitting major and campus through a RIASEC interest test, campus search, and admission and scholarship info.",
          pts: [
            "Interviewed 5 potential users, then built personas, user flows, a sitemap and a design system.",
            "Prototyped from wireframes to high fidelity in Figma.",
            "Usability-tested with SUS on 20 respondents: a score of 84.75, rated Excellent (grade A)."
          ] },
        { img: "img/Niagahoster.webp", t: "Niagahoster", s: "Redesign · Project-Based Internship, Dec 2023 – Jan 2024",
          d: "Redesigned the landing page and checkout flow to make buying hosting packages easier." },
        { img: "img/HiColleagues.webp", t: "HiColleagues", s: "Landing page redesign",
          d: "Landing page redesign in Figma with a clearer layout and visual hierarchy." }
      ]},
      cert: { title: "Certificates", items: [
        { img: "img/cert-karirnex.webp", t: "Microsoft Office Specialist: Excel, Word & PowerPoint", s: "KarirNex · Aug 2026 · EXPERT level" },
        { img: "img/cert-msib.webp", t: "Independent Study in Web Development (MSIB Batch 6)", s: "Infinite Learning · Feb – Jun 2024" },
        { img: "img/Certificate-Niagahoster.webp", t: "UI/UX Designer Project-Based Internship", s: "Niagahoster × Rakamin · Dec 2023 – Jan 2024" },
        { img: "img/Certificate-MySkill.webp", t: "Figma for UI/UX Design", s: "MySkill · Feb 2024" },
        { img: "img/cert-myskill-dashboard.webp", t: "Designing Dashboard UI", s: "MySkill · Jan 2024" }
      ]}
    }
  };

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Tableau Public vizzes ----------
  // To add a viz: copy its link from Tableau Public and add one entry.
  const PROFILE = "https://public.tableau.com/app/profile/muhamad.reza.hasan";
  const TABLEAU_PROFILE = `${PROFILE}/vizzes`;
  const VIZ = [
    { url: "https://public.tableau.com/views/TB_H071211010_MuhamadRezaHasan/Dashboard1",
      img: "img/tableau/dashboard-penjualan-ritel.webp?v=1", // own screenshot; leave out to use Tableau's thumbnail
      title: { id: "Dashboard Penjualan Ritel", en: "Retail Sales Dashboard" },
      retail: true,
      id: "Proyek Visualisasi Informasi · Universitas Hasanuddin",
      en: "Information Visualization project · Hasanuddin University" },
    // { url: "https://public.tableau.com/app/profile/muhamad.reza.hasan/viz/WorkbookName/SheetName",
    //   title: "Judul viz",
    //   id: "Satu kalimat isi viz.", en: "One sentence about the viz." },
  ];

  // Workbook and sheet names from a Tableau Public link
  const vizTrack = document.getElementById("viz-track");
  const vt = (x) => (typeof x === "string" ? x : x[lang]); // text that may differ per language
  const pad2 = (k) => String(k).padStart(2, "0");
  const ptsList = (a) => `<ul class="pts">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const vizParts = (url) => {
    const m = String(url).match(/\/(?:viz|views)\/([^/?#]+)\/([^/?#]+)/);
    if (!m) return null;
    const [, wb, sh] = m;
    return {
      thumb: `https://public.tableau.com/static/images/${wb.slice(0, 2)}/${wb}/${sh}/1.png`,
      embed: `https://public.tableau.com/views/${wb}/${sh}?:showVizHome=no&:embed=y&:display_count=n&:origin=viz_share_link`,
      link: `${PROFILE}/viz/${wb}/${sh}`
    };
  };

  // ---------- Language switch ----------
  let lang = "id";
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "id" || saved === "en") lang = saved;
    else if (!/^id|^ms/i.test(navigator.language || "")) lang = "en";
  } catch (e) { /* storage blocked */ }

  const langBtn = document.getElementById("lang");
  const mail = document.getElementById("mail");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Tools marquee: button stops and restarts the moving logos
  const toolsBtn = document.getElementById("tools-toggle");
  const tools = document.querySelector(".tools");
  const labelTools = () => toolsBtn.setAttribute("aria-label", T[lang][tools.classList.contains("paused") ? "toolsPlay" : "toolsPause"]);
  toolsBtn.addEventListener("click", () => { tools.classList.toggle("paused"); labelTools(); });

  const apply = () => {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (t[el.dataset.i18n] != null) el.innerHTML = t[el.dataset.i18n]; });
    if (mail) mail.title = t.mailTip;
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t[el.dataset.i18nAria]));
    langBtn.dataset.on = lang;
    labelTools();
    renderViz();
  };

  function renderViz() {
    if (!vizTrack) return;
    const t = T[lang];
    vizTrack.innerHTML = VIZ.map((v, i) => {
      const p = vizParts(v.url);
      if (!p) return "";
      if (v.retail && customElements.get("retail-summary")) return `
      <article class="viz viz-card" aria-label="${esc(vt(v.title))}">
        <retail-summary></retail-summary>
        <div class="viz-actions">
          <button type="button" data-viz="${i}" data-details aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/></svg>
            ${esc(t.vizDetails)}
          </button>
          <button type="button" data-viz="${i}" aria-haspopup="dialog">${esc(t.vizOpen)} <span aria-hidden="true">→</span></button>
        </div>
      </article>`;
      return `
      <button class="viz" type="button" data-viz="${i}"${v.img ? ` aria-label="${esc(t.vizOpen)}: ${esc(vt(v.title))}"` : ""}>
        <span class="viz-card${v.img ? " own" : ""}">
          ${v.img ? "" : `<span class="feat-top">${v.tag ? `<em class="feat-badge">${esc(vt(v.tag))}</em>` : "<span></span>"}<span class="viz-logo" aria-hidden="true"><img src="img/tools/tableau.svg" alt="" width="26" height="26" /></span></span>
          <b class="feat-title">${esc(vt(v.title))}</b>`}
          <span class="thumb${v.img ? " own" : ""}">
            <img src="${esc(v.img || p.thumb)}" alt="" loading="lazy" onerror="this.remove()" />
          </span>
          <span class="feat-cta">${esc(t.vizOpen)} <span aria-hidden="true">→</span>${v.img ? `<img class="viz-mini" src="img/tools/tableau.svg" alt="" width="22" height="22" />` : ""}</span>
        </span>
      </button>`;
    }).join("");
    const more = document.getElementById("viz-more");
    if (more) { more.href = TABLEAU_PROFILE; more.firstChild.textContent = t.vizAll + " "; }
    vizTrack.closest(".vizzes").classList.toggle("few", VIZ.length < 2);
  }

  langBtn.addEventListener("click", () => {
    lang = lang === "id" ? "en" : "id";
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
    apply();
  });
  apply();

  // ---------- Scroll reveal ----------
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    document.querySelectorAll(".stagger").forEach((el) => [...el.children].forEach((c, k) => c.style.setProperty("--i", k)));
  }

  // ---------- Footer year ----------
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- Multiplayer cursors roam across every folder ----------
  const deck = document.querySelector(".folders");
  if (deck) {
    const curs = [...deck.querySelectorAll(".cursor")];
    const cards = [...deck.querySelectorAll(".folder")];
    const at = curs.map(() => -1);
    const place = (c, i) => {
      // pick a folder neither cursor is on right now
      let k, tries = 0;
      do { k = Math.floor(Math.random() * cards.length); } while (at.includes(k) && ++tries < 20);
      at[i] = k;
      const f = cards[k];
      const x = Math.min(f.offsetLeft + f.offsetWidth * (0.2 + Math.random() * 0.55), deck.clientWidth - c.offsetWidth - 4);
      // stay over the papers (top part), never on the folder title
      const y = f.offsetTop + f.offsetHeight * (0.1 + Math.random() * 0.18);
      c.style.setProperty("--x", `${Math.round(x)}px`);
      c.style.setProperty("--y", `${Math.round(y)}px`);
    };
    curs.forEach(place);
    if (!calm && cards.length > 1) {
      curs.forEach((c, i) => {
        const hop = () => { if (!document.hidden) place(c, i); setTimeout(hop, 2200 + Math.random() * 1600); };
        setTimeout(hop, 900 + i * 1100);
      });
    }
    // phones fire resize when the URL bar hides; only re-place when the width really changes
    let deckW = deck.clientWidth;
    addEventListener("resize", () => {
      if (deck.clientWidth === deckW) return;
      deckW = deck.clientWidth;
      curs.forEach(place);
    });
  }

  // ---------- Headline frame: pull a corner handle, it springs back (text stays put) ----------
  const box = document.querySelector(".sel-box");
  if (box) {
    const size = box.querySelector(".sel-size");
    const dirs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    let st = null;
    box.querySelectorAll("i").forEach((h, k) => {
      h.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        st = { x: e.clientX, y: e.clientY, k, w: box.offsetWidth, h: box.offsetHeight };
        box.classList.add("drag");
        h.setPointerCapture(e.pointerId);
      });
      h.addEventListener("pointermove", (e) => {
        if (!st) return;
        const [sx, sy] = dirs[st.k];
        // grow the frame from the bottom-right edge whichever corner is pulled
        const gx = Math.max(-st.w * 0.4, Math.min(160, (e.clientX - st.x) * sx));
        const gy = Math.max(-st.h * 0.4, Math.min(100, (e.clientY - st.y) * sy));
        box.style.setProperty("--gx", `${gx}px`);
        box.style.setProperty("--gy", `${gy}px`);
        size.textContent = `${Math.round(st.w + gx)} × ${Math.round(st.h + gy)}`;
      });
      const drop = () => {
        if (!st) return;
        st = null;
        box.classList.remove("drag");
        box.style.removeProperty("--gx");
        box.style.removeProperty("--gy");
      };
      h.addEventListener("pointerup", drop);
      h.addEventListener("pointercancel", drop);
    });
  }

  // ---------- Shark mascot: strolls along the footer, waves + offers a chat when tapped ----------
  const shark = document.getElementById("shark");
  if (shark) {
    const lane = shark.parentElement, body = shark.querySelector(".shark-body");
    const part = (c) => shark.querySelector(`.sk-${c}`);
    const legF = part("legF"), legB = part("legB"), finF = part("finF"), finB = part("finB"), tail = part("tail");
    const rot = (el, deg, x, y) => el.setAttribute("transform", `rotate(${deg.toFixed(1)} ${x} ${y})`);
    const SPEED = 0.034, STRIDE = 30; // px per ms, px per step
    let x = 0, dir = 1, ph = 0, last = 0, hold = 0, seen = false, raf = 0;
    let maxX = 0;
    const measure = () => { maxX = Math.max(0, lane.clientWidth - shark.offsetWidth); };
    measure(); new ResizeObserver(measure).observe(lane);
    const turn = (d) => { dir = d; shark.classList.toggle("r", d > 0); };
    // gait: legs swing in opposite phase, fins and tail follow, body bobs at each foot-down
    const pose = () => {
      const s = Math.sin(ph), lift = Math.abs(Math.cos(ph)) * 2.6;
      rot(legF, s * 24, 48.5, 56); rot(legB, -s * 24, 34.5, 56);
      rot(finF, -s * 14, 38, 42); rot(finB, s * 10, 26, 40); rot(tail, s * 7, 25, 56);
      body.style.transform = `translateY(${-lift}px) rotate(${s * 2.5}deg)`;
      shark.style.transform = `translate3d(${x}px,0,0)`;
    };
    const tick = (t) => {
      raf = 0;
      if (!seen) return;
      const dt = Math.min(50, t - (last || t)); last = t;
      if (!shark.classList.contains("hi")) {
        const d = dt * SPEED;
        x += dir * d; ph += (d / STRIDE) * Math.PI;
        if (x >= maxX) { x = maxX; turn(-1); }
        if (x <= 0) { x = 0; turn(1); }
        pose();
      }
      raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!calm && seen && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
    const wave = (ms) => {
      clearTimeout(hold);
      // keep the speech bubble inside the column near either edge
      const say = shark.querySelector(".shark-say"), half = say.offsetWidth / 2 - shark.offsetWidth / 2;
      say.style.setProperty("--sx", `${Math.max(0, half - x) - Math.max(0, half - (maxX - x))}px`);
      body.style.transform = "";
      shark.classList.add("hi");
      if (ms) hold = setTimeout(rest, ms);
    };
    const rest = () => shark.classList.remove("hi");
    shark.querySelector(".shark-btn").addEventListener("click", () => wave(4000));
    shark.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") wave(0); });
    shark.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hold = setTimeout(rest, 1200); });
    turn(1);
    if (calm) { x = maxX; turn(-1); pose(); }
    new IntersectionObserver(([en]) => { seen = en.isIntersecting; go(); }).observe(lane);
  }

  // ---------- Toast ----------
  const toast = document.getElementById("toast");
  const flash = (el, cls) => { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 2200); };
  const show = (msg) => { toast.textContent = msg; flash(toast, "on"); };

  // ---------- Email: tap copies the address (mail apps are often not set up) ----------
  if (mail) mail.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(mail.textContent.trim());
      e.preventDefault();
      flash(mail, "done"); show(T[lang].mailCopied);
    } catch (err) { /* no clipboard: let mailto open */ }
  });

  // ---------- Folder sheet ----------
  const sheet = document.getElementById("sheet");
  const body = document.getElementById("sheet-body");
  const title = document.getElementById("sheet-title");

  const openSheet = (key) => {
      const f = folders[lang][key];
      title.textContent = f.title;
      body.innerHTML = f.items.map((i) => `
        <article class="item">
          ${i.img ? `<img src="${esc(i.img)}" alt="" loading="lazy" />` : ""}
          <h4>${esc(i.t)}</h4>
          <p class="sub">${esc(i.s)}</p>
          ${i.d ? `<p>${esc(i.d)}</p>` : ""}
          ${i.pts ? ptsList(i.pts) : ""}
          ${i.cs ? `<ol class="cs">${i.cs.map((c, k) => `
            <li class="cs-step">
              <p class="cs-k"><span>${pad2(k + 1)}</span>${esc(c.k)}</p>
              <p>${esc(c.p)}</p>
              ${ptsList(c.pts)}
            </li>`).join("")}</ol>` : ""}
          ${i.go ? `<button class="item-go" type="button" data-go="${esc(i.go)}">${esc(T[lang].caseOpen)} <span aria-hidden="true">→</span></button>` : ""}
        </article>`).join("");
      showSheet();
  };
  // An open sheet owns one history entry, so the phone's Back closes it instead of leaving the page
  let entry = false;
  const showSheet = () => {
    if (!sheet.open) {
      sheet.showModal();
      history.pushState({ sheet: true }, "");
      entry = true;
    }
    sheet.scrollTop = 0;
  };
  addEventListener("popstate", () => { if (entry) { entry = false; sheet.close(); } });
  document.querySelectorAll("[data-open]").forEach((btn) => btn.addEventListener("click", () => openSheet(btn.dataset.open)));
  body.addEventListener("click", (e) => { const go = e.target.closest("[data-go]"); if (go) openSheet(go.dataset.go); });
  // Keep the local breakdown usable without a connection to Tableau.
  vizTrack.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-viz]");
    if (!btn) return;
    const v = VIZ[+btn.dataset.viz];
    const p = vizParts(v.url);
    const t = T[lang];
    title.textContent = vt(v.title);
    const details = btn.hasAttribute("data-details");
    body.innerHTML = `
      <div class="viz-meta">
        ${v[lang] ? `<p class="viz-desc">${esc(v[lang])}</p>` : ""}
        <a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t.vizLink)} <span aria-hidden="true">↗</span></a>
      </div>
      ${details ? "<retail-details></retail-details>" : `
        <div class="viz-frame">
          <img class="viz-poster" src="${esc(v.img || p.thumb)}" alt="${esc(vt(v.title))}" />
          <p class="viz-wait" role="status">${esc(t.vizLoad)}</p>
          <iframe src="${esc(p.embed)}" title="${esc(vt(v.title))}" inert allowfullscreen></iframe>
        </div>`}`;
    sheet.classList.add("wide");
    showSheet();
    if (details) return;
    // The picture stays until Tableau says the dashboard is drawn. The iframe "load" event comes
    // seconds too early, and also fires when Tableau is blocked, so it is not used here.
    const box = body.querySelector(".viz-frame"), frame = box.querySelector("iframe"), wait = box.querySelector(".viz-wait");
    const stop = new AbortController();
    const finish = () => { stop.abort(); clearTimeout(slow); clearTimeout(giveUp); };
    const ready = () => { finish(); frame.inert = false; box.classList.add("ready"); wait.remove(); };
    const fail = () => {
      if (stop.signal.aborted) return;
      finish();
      frame.remove();
      box.classList.add("fail");
      wait.textContent = t.vizFail;
      if (v.retail && customElements.get("retail-details")) {
        box.replaceChildren(wait, document.createElement("retail-details"));
      }
    };
    const slow = setTimeout(() => { wait.textContent = t.vizSlow; }, 10000);
    const giveUp = setTimeout(fail, 45000);
    addEventListener("message", (e) => {
      if (e.source === frame.contentWindow && String(e.data).startsWith("tableau.completed")) ready();
    }, { signal: stop.signal });
    sheet.addEventListener("close", finish, { once: true, signal: stop.signal });
    // tiny request to the same host: fails at once when Tableau can't be reached
    fetch(p.thumb, { mode: "no-cors", signal: stop.signal }).catch(fail);
  });
  sheet.addEventListener("close", () => {
    if (entry) { entry = false; history.back(); }
    if (sheet.classList.contains("wide")) { sheet.classList.remove("wide"); body.innerHTML = ""; }
  });

  document.getElementById("close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  // Phone: drag the sheet header down to close, let go early and it springs back
  const head = sheet.querySelector(".sheet-head");
  const phone = matchMedia("(max-width: 699px)");
  let pull = null;
  const settle = (to, done) => {
    if (calm) { sheet.style.transform = ""; if (done) done(); return; }
    const from = getComputedStyle(sheet).transform;
    sheet.style.transform = "";
    const an = sheet.animate([{ transform: from }, { transform: to }], { duration: 200, easing: "ease-out" });
    if (done) an.onfinish = done;
  };
  head.addEventListener("pointerdown", (e) => {
    if (!phone.matches || e.button > 0 || e.target.closest("#close")) return;
    pull = { y: e.clientY, t: performance.now(), d: 0 };
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener("pointermove", (e) => {
    if (!pull) return;
    pull.d = Math.max(0, e.clientY - pull.y);
    sheet.style.transform = `translateY(${pull.d}px)`;
  });
  const letGo = (e) => {
    if (!pull) return;
    const { d, t } = pull;
    pull = null;
    const flick = d > 30 && d / (performance.now() - t) > 0.6;
    if (e.type === "pointerup" && (d > 110 || flick)) settle("translateY(100%)", () => sheet.close());
    else if (d) settle("none");
  };
  head.addEventListener("pointerup", letGo);
  head.addEventListener("pointercancel", letGo);
}

/* ---------- Lanyard physics ----------
   The strap swings like a pendulum from its top, the card hangs from the clip
   with its own lagging swing and twists a little with speed. Drag the card to
   swing it; scrolling nudges it. Only transform is written each frame. */
(() => {
  const lan = document.querySelector(".lanyard");
  if (!lan) return;
  const card = lan.querySelector(".idcard");
  const face = lan.querySelector(".id-face");

  // Flexible strap: two fabric strands (back + front) drawn as SVG curves.
  // Each leaves the top hanging straight down (as from the neck) and bends
  // towards the clip, lagging behind the swing, so it never looks rigid.
  const strap = lan.querySelector(".strap");
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "strap-svg");
  svg.innerHTML = `
    <path class="shade" stroke="rgba(0,0,0,.16)" transform="translate(2 3)"/>
    <path class="shade" stroke="rgba(0,0,0,.16)" transform="translate(2 3)"/>
    <g class="back">
      <path stroke="#123f8c"/><path stroke="rgba(255,255,255,.22)" stroke-dasharray="3 2"/>
      <path stroke="#1a56b5"/><path stroke="rgba(0,0,0,.08)" stroke-dasharray="1 2"/>
    </g>
    <g class="front">
      <path stroke="#1755b8"/><path stroke="rgba(255,255,255,.45)" stroke-dasharray="3 2"/>
      <path stroke="#2d7ff9"/><path stroke="rgba(255,255,255,.07)" stroke-dasharray="1 2"/>
      <path stroke="rgba(255,255,255,.16)"/>
    </g>
    <path id="strap-text" stroke="none"/>
    <text dominant-baseline="central"><textPath href="#strap-text" startOffset="8">REZA HASAN · DATA ANALYST · REZA HASAN · DATA ANALYST · REZA HASAN</textPath></text>`;
  strap.appendChild(svg);
  strap.classList.add("flex");
  const backP = [...svg.querySelectorAll(".back path")];
  const frontP = [...svg.querySelectorAll(".front path")];
  const textP = svg.querySelector("#strap-text");
  const shadeP = [...svg.querySelectorAll(".shade")];
  const TOP = 80; // strands run this far above the box, off the top of the screen
  let H = 0, W = 0;
  const size = () => {
    H = strap.offsetHeight; W = strap.offsetWidth;
    const sw = W * 0.82, pad = W * 3;
    svg.setAttribute("width", pad * 2); svg.setAttribute("height", H + TOP);
    svg.setAttribute("viewBox", `${-pad} ${-TOP} ${pad * 2} ${H + TOP}`);
    svg.style.top = `${-TOP}px`;
    shadeP.forEach((p) => p.setAttribute("stroke-width", sw + 1));
    const widths = [sw, sw - 2.5, sw - 5, sw - 5, sw * 0.3];
    [...backP, ...frontP].forEach((p, i) => p.setAttribute("stroke-width", widths[i < 4 ? i : i - 4]));
  };
  size();
  addEventListener("resize", size);

  const f = (v) => v.toFixed(1);
  let ext = 0;                // how far the strap is pulled longer (px)
  function drawStrap(ang, vel) {
    const H0 = H; H = H0 + ext;
    const r = ang * Math.PI / 180;
    const dx = Math.sin(r), dy = Math.cos(r);           // world "down" in the strap's frame
    const lag = Math.max(-H * 0.3, Math.min(H * 0.3, vel * H * 0.0016));
    const curve = (x0, x1, rev) => {
      const p1 = [x0 + dx * H * 0.45, dy * H * 0.45];
      const p2 = [x1 + lag, H * 0.6];
      const up = `${f(x0 - dx * TOP)} ${f(-dy * TOP)}`;
      return rev
        ? `M${f(x1)} ${f(H)}C${f(p2[0])} ${f(p2[1])} ${f(p1[0])} ${f(p1[1])} ${f(x0)} 0L${up}`
        : `M${up}L${f(x0)} 0C${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])} ${f(x1)} ${f(H)}`;
    };
    const s = W * 0.55, e = W * 0.22;
    const db = curve(s, e), df = curve(-s, -e);
    backP.forEach((p) => p.setAttribute("d", db));
    shadeP[0].setAttribute("d", db); shadeP[1].setAttribute("d", df);
    frontP.forEach((p) => p.setAttribute("d", df));
    textP.setAttribute("d", curve(-s, -e, true));
    H = H0;
  }
  drawStrap(0, 0);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let a = 2, va = 0;          // strap angle (deg) and velocity
  let b = 0, vb = 0;          // card angle relative to strap
  let tw = 0;                 // card twist (rotateY)
  let t = 0, last = 0, raf = 0, visible = true;
  let drag = null;            // { off, prevA, prevT, d0, prevE }
  let ve = 0, lastExt = "";   // stretch velocity, last written --ext
  const KL = 95, CL = 5.5;    // stretch spring: bouncy on release
  const K = 16, C = 1.1, KB = 70, CB = 7;
  const clamp = (v, m) => Math.max(-m, Math.min(m, v));

  const pivot = () => {
    const r = lan.offsetParent.getBoundingClientRect();
    return { x: r.left + lan.offsetLeft + lan.offsetWidth / 2, y: r.top + lan.offsetTop };
  };
  const distAt = (e) => { const p = pivot(); return Math.hypot(e.clientX - p.x, e.clientY - p.y); };
  // rubber band: easy at first, stiffer the further it goes
  const band = (raw) => raw > 0 ? 70 * (1 - Math.exp(-raw / 70)) : Math.max(raw * 0.15, -6);
  const angleAt = (e) => {
    const p = pivot();
    return -Math.atan2(e.clientX - p.x, e.clientY - p.y) * 180 / Math.PI;
  };

  function frame(now) {
    raf = 0;
    const dt = Math.min((now - (last || now)) / 1000, 1 / 30) || 1 / 60;
    last = now; t += dt;
    let acc;
    if (drag) {
      acc = 0;
    } else {
      const breeze = 6 * Math.sin(t * 1.25) + 3 * Math.sin(t * 2.1 + 1);
      acc = -K * (a - 1) - C * va + breeze;
      va += acc * dt; a += va * dt;
      ve += (-KL * ext - CL * ve) * dt; ext += ve * dt;
      if (Math.abs(ext) < 0.05 && Math.abs(ve) < 0.5) { ext = 0; ve = 0; }
    }
    const e = ext.toFixed(1);
    if (e !== lastExt) { lastExt = e; lan.style.setProperty("--ext", `${e}px`); } // only restyle when the stretch changes
    a = clamp(a, 50);
    const accB = -KB * b - CB * vb - (drag ? 0 : acc) * 0.45;
    vb += accB * dt; b = clamp(b + vb * dt, 28);
    tw += (clamp(va * 0.18, 28) - tw) * Math.min(1, dt * 8);

    lan.style.transform = `rotate(${a.toFixed(2)}deg)`;
    drawStrap(a, va);
    card.style.transform = `perspective(700px) rotate(${b.toFixed(2)}deg) rotateY(${tw.toFixed(2)}deg)`;
    face.style.setProperty("--sx", `${clamp((a + b) * 2.2 - tw * 1.6, 45).toFixed(1)}%`);
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };

  card.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    card.setPointerCapture(e.pointerId);
    card.classList.add("drag");
    drag = { off: a - angleAt(e), prevA: a, prevT: performance.now(), d0: distAt(e) - ext, prevE: ext };
    va = 0; ve = 0;
  });
  card.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const now = performance.now();
    const na = clamp(angleAt(e) + drag.off, 50);
    const dt = Math.max((now - drag.prevT) / 1000, 1 / 120);
    va = va * 0.5 + ((na - drag.prevA) / dt) * 0.5;
    const ne = band(distAt(e) - drag.d0);
    ve = ve * 0.5 + ((ne - drag.prevE) / dt) * 0.5;
    a = na; ext = ne; drag.prevA = na; drag.prevE = ne; drag.prevT = now;
  });
  const release = () => {
    if (!drag) return;
    drag = null; card.classList.remove("drag");
    va = clamp(va, 400); ve = clamp(ve, 600);
  };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
  card.addEventListener("lostpointercapture", release);

  let lastY = scrollY;
  addEventListener("scroll", () => {
    const d = scrollY - lastY; lastY = scrollY;
    if (!drag) va += clamp(d * 0.6, 40);
  }, { passive: true });

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; start(); }).observe(lan);
  document.addEventListener("visibilitychange", start);
  start();
})();
