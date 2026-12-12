{
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Rotating speech bubble
  const lines = ["halo, aku Reza", "magang di Telkom", "suka bikin dashboard", "lulusan Unhas"];
  const say = document.getElementById("say");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let n = 0;
  if (say && !calm) {
    setInterval(() => {
      n = (n + 1) % lines.length;
      say.parentElement.classList.remove("pop");
      void say.offsetWidth;
      say.textContent = lines[n];
      say.parentElement.classList.add("pop");
    }, 2600);
  }

  // Toast
  const toast = document.getElementById("toast");
  const show = (msg) => {
    toast.textContent = msg;
    toast.classList.add("on");
    setTimeout(() => toast.classList.remove("on"), 2200);
  };

  // Share button
  document.getElementById("share").addEventListener("click", async () => {
    const url = location.href;
    try {
      if (navigator.share) { await navigator.share({ title: "Reza Hasan", url }); return; }
    } catch (e) { /* cancelled or blocked */ }
    try { await navigator.clipboard.writeText(url); show("Link disalin"); }
    catch (e) { show(url); }
  });

  // Folder contents
  const folders = {
    maestro: {
      title: "Web App",
      items: [
        { t: "Maestro Motor sales app", s: "Google Apps Script · Google Sheets",
          d: "Sistem penjualan untuk toko sparepart dan jasa service motor. Mencatat penjualan barang dan service, stok masuk dan keluar, retur, serta upah karyawan. Pemilik bisa memantau penjualan, pemasukan, dan stok dari HP dengan tampilan sederhana ala iOS." }
      ]
    },
    uiux: {
      title: "UI/UX",
      items: [
        { img: "img/Niagahoster.png", t: "Niagahoster", s: "Redesign · Project-Based Internship, Des 2023 – Jan 2024",
          d: "Redesign landing page dan alur checkout supaya pembelian paket hosting lebih mudah." },
        { img: "img/HiColleagues.png", t: "HiColleagues", s: "Redesign landing page",
          d: "Redesign landing page di Figma dengan susunan dan hierarki visual yang lebih jelas." },
        { img: "img/ratu-boga.png", t: "Ratu Boga", s: "Web development",
          d: "Mendesain dan membangun halaman utama website Ratu Boga." }
      ]
    },
    cert: {
      title: "Sertifikat",
      items: [
        { img: "img/Certificate-Niagahoster.png", t: "UI/UX Designer Project-Based Internship", s: "Niagahoster · Des 2023 – Jan 2024" },
        { img: "img/Certificate-MySkill.png", t: "Figma for UI/UX Design", s: "MySkill · Feb 2024" }
      ]
    }
  };

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sheet = document.getElementById("sheet");
  const body = document.getElementById("sheet-body");
  const title = document.getElementById("sheet-title");

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = folders[btn.dataset.open];
      title.textContent = f.title;
      body.innerHTML = f.items.map((i) => `
        <article class="item">
          ${i.img ? `<img src="${esc(i.img)}" alt="" loading="lazy" />` : ""}
          <h4>${esc(i.t)}</h4>
          <p class="sub">${esc(i.s)}</p>
          ${i.d ? `<p>${esc(i.d)}</p>` : ""}
        </article>`).join("");
      sheet.showModal();
    });
  });
  document.getElementById("close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
}
