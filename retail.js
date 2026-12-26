// Snapshot from Tableau Public, TB_H071211010_MuhamadRezaHasan / Dashboard1.
// Each period uses SUM(sale_price) in USD, COUNTD(order_id), COUNTD(user_id).
// Distinct counts for a longer period cannot be obtained by adding the months.
{
  const overall = [10772210.51, 124936, 79906];
  const years = {
    2019: { total: [291776.51, 3368, 3117], months: [
      [1448.15, 18, 18], [3685.27, 45, 45], [6865.61, 99, 99],
      [13216.06, 147, 147], [17185.53, 224, 222], [27082.6, 272, 265],
      [27014.38, 316, 310], [31568.06, 368, 364], [32413.1, 405, 400],
      [38590.53, 448, 437], [43310.59, 517, 513], [49396.63, 577, 572],
    ] },
    2020: { total: [1000982.28, 11523, 10201], months: [
      [53659.09, 643, 635], [56241.16, 663, 654], [64959.95, 771, 762],
      [66507.27, 748, 734], [70980.29, 853, 847], [77351.3, 886, 879],
      [82928.86, 1018, 1003], [93423.53, 1132, 1116], [102241.97, 1185, 1170],
      [105443.97, 1200, 1184], [107940.78, 1246, 1227], [119304.11, 1380, 1360],
    ] },
    2021: { total: [2040293.02, 23549, 20277], months: [
      [124752.74, 1481, 1464], [123722.55, 1458, 1438], [136018.46, 1647, 1613],
      [146397.85, 1699, 1677], [161685.67, 1881, 1844], [152715.22, 1842, 1810],
      [175057.18, 2054, 2018], [184058.38, 2218, 2184], [184527.21, 2137, 2099],
      [206246.15, 2396, 2353], [213581.42, 2435, 2402], [231530.19, 2720, 2673],
    ] },
    2022: { total: [3887253.18, 45270, 36292], months: [
      [232109.78, 2789, 2737], [224851.93, 2632, 2589], [257279.96, 3020, 2963],
      [272241.1, 3200, 3148], [293575.06, 3470, 3394], [305857.4, 3570, 3477],
      [322730.66, 3944, 3851], [354751.02, 4129, 4021], [365024.81, 4258, 4168],
      [405126.97, 4770, 4615], [399605.73, 4826, 4666], [454098.76, 5464, 5271],
    ] },
    2023: { total: [3551905.51, 41419, 31793], months: [
      [503297.12, 5947, 5717], [486372.94, 5942, 5680], [636166.89, 7593, 7096],
      [718773.77, 8557, 7857], [1193529.38, 13955, 11119], [13765.41, 177, 162],
    ] },
  };

  const labels = {
    id: {
      title: "Penjualan Ritel", period: "Pilih periode", metrics: ["Penjualan", "Pesanan", "Pelanggan"],
      yearly: "per tahun", monthly: "per bulan", range: "10 Jan 2019 – 2 Jun 2023",
      high: "Tertinggi", partial: "2019 mulai 10 Jan. 2023 hingga 2 Jun.",
      january: "Data Januari dimulai tanggal 10.", june: "Data Juni hanya mencakup tanggal 1 dan 2.",
      overview: "Ringkasan penjualan", trend: "Penjualan bulanan", partners: "Perbandingan distributor",
      countries: "5 negara teratas", products: "5 kategori terlaris", recent: "2 Mar – 2 Jun 2023",
      markets: ["Tiongkok", "Amerika Serikat", "Brasil", "Korea Selatan", "Prancis"],
      peak: "Penjualan Mei 2023 naik 66% dari April. Data Juni hanya mencakup dua hari.",
      share: "Chicago menyumbang 43,3% dari total penjualan ketiga distributor.",
    },
    en: {
      title: "Retail Sales", period: "Select period", metrics: ["Sales", "Orders", "Customers"],
      yearly: "by year", monthly: "by month", range: "Jan 10, 2019 – Jun 2, 2023",
      high: "Peak", partial: "2019 starts Jan 10. 2023 ends Jun 2.",
      january: "January starts on Jan 10.", june: "June only covers Jun 1–2.",
      overview: "Sales overview", trend: "Monthly sales", partners: "Distributor comparison",
      countries: "Top 5 countries", products: "Top 5 categories", recent: "Mar 2 – Jun 2, 2023",
      markets: ["China", "United States", "Brazil", "South Korea", "France"],
      peak: "May 2023 sales rose 66% from April. June covers only two days.",
      share: "Chicago accounted for 43.3% of sales across these three distributors.",
    }
  };

  const icons = [
    '<circle cx="12" cy="12" r="9"/><path d="M15 8.5h-4a1.75 1.75 0 0 0 0 3.5h2a1.75 1.75 0 0 1 0 3.5H9M12 6v2.5m0 7V18"/>',
    '<path d="M5 7h14l1.5 14h-17L5 7Zm4 2V6a3 3 0 1 1 6 0v3"/>',
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 6 0 0 1 14 0m0-15a3.5 3.5 0 0 1 0 6.5m2 3a6 6 0 0 1 4 5.5"/>'
  ];
  const money = (n, lang) => {
    const million = n >= 1e6;
    const suffix = lang === "id" ? (million ? " jt" : " rb") : (million ? "M" : "K");
    const value = n / (million ? 1e6 : 1000);
    return "$" + value.toLocaleString(lang, { maximumFractionDigits: million ? 2 : value < 10 ? 1 : 0 }) + suffix;
  };
  const exact = (n, metric, lang) => metric ? n.toLocaleString(lang)
    : "$" + n.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const month = (i, lang) => new Date(2023, i, 1).toLocaleDateString(lang, { month: "short" });

  customElements.define("retail-summary", class extends HTMLElement {
    connectedCallback() {
      const lang = document.documentElement.lang;
      const t = labels[lang];
      let metric = 0;
      this.innerHTML = `
        <div class="retail-head">
          <img src="img/tools/tableau.svg" alt="" width="32" height="32" />
          <h3>${t.title}</h3>
          <label class="retail-period">
            <span class="sr">${t.period}</span>
            <select>
              <option value="">2019–2023</option>
              ${Object.keys(years).map(y => `<option>${y}</option>`).join("")}
            </select>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </label>
        </div>
        <div class="retail-metrics" role="group" aria-label="${t.overview}">
          ${t.metrics.map((name, i) => `
            <button type="button">
              <span><svg viewBox="0 0 24 24" aria-hidden="true">${icons[i]}</svg>${name}</span>
              <strong></strong>
            </button>`).join("")}
        </div>
        <div class="retail-caption"><b></b><output></output></div>
        <div class="retail-plot" role="group"></div>
        <p class="retail-note"></p>`;

      const period = this.querySelector("select");
      const buttons = this.querySelectorAll(".retail-metrics button");
      const caption = this.querySelector(".retail-caption b");
      const readout = this.querySelector("output");
      const plot = this.querySelector(".retail-plot");
      const note = this.querySelector(".retail-note");

      const draw = () => {
        const year = period.value;
        const total = year ? years[year].total : overall;
        const rows = year ? years[year].months : Object.values(years).map(y => y.total);
        const highest = Math.max(...rows.map(row => row[metric]));
        const periodName = i => year ? month(i, lang) : Object.keys(years)[i];
        const peak = t.high + " · " + periodName(rows.findIndex(row => row[metric] === highest));
        buttons.forEach((btn, i) => {
          btn.setAttribute("aria-pressed", i === metric);
          btn.setAttribute("aria-label", t.metrics[i] + " " + exact(total[i], i, lang));
          btn.querySelector("strong").textContent = i ? total[i].toLocaleString(lang) : money(total[i], lang);
        });
        this.dataset.metric = metric;
        caption.textContent = t.metrics[metric] + " " + (year ? t.monthly : t.yearly);
        readout.textContent = peak;
        note.textContent = !year ? t.partial : year === "2019" ? t.january : year === "2023" ? t.june : "";
        plot.setAttribute("aria-label", caption.textContent + " " + year);
        plot.classList.toggle("dense", rows.length > 6);
        plot.innerHTML = rows.map((row, i) => {
          const name = periodName(i);
          const value = row[metric];
          const label = name + " · " + exact(value, metric, lang);
          const partial = (i === 0 && (!year || year === "2019")) ||
            (i === rows.length - 1 && (!year || year === "2023"));
          return `<button type="button" aria-label="${label}" tabindex="${i === 0 ? 0 : -1}" style="--height:${value / highest * 100}%">
            <span class="retail-bar${partial ? " partial" : ""}${value === highest ? " peak" : ""}">
              <b>${metric ? value.toLocaleString(lang) : money(value, lang)}</b>
            </span>
            <span class="retail-tick">${name}</span>
          </button>`;
        }).join("");

        const reset = () => {
          plot.querySelector(".picked")?.classList.remove("picked");
          readout.textContent = peak;
        };
        for (const bar of plot.children) {
          const inspect = () => {
            plot.querySelector(".picked")?.classList.remove("picked");
            bar.classList.add("picked");
            readout.textContent = bar.getAttribute("aria-label");
          };
          bar.onpointerenter = bar.onclick = inspect;
          bar.onfocus = () => {
            plot.querySelector('[tabindex="0"]').tabIndex = -1;
            bar.tabIndex = 0;
            inspect();
          };
          bar.onblur = reset;
        }
        plot.onpointerleave = reset;
      };
      plot.onkeydown = (e) => {
        const next = {
          ArrowLeft: e.target.previousElementSibling, ArrowRight: e.target.nextElementSibling,
          Home: plot.firstElementChild, End: plot.lastElementChild
        }[e.key];
        if (next) { e.preventDefault(); next.focus(); }
      };
      buttons.forEach((btn, i) => { btn.onclick = () => { metric = i; draw(); }; });
      period.onchange = draw;
      draw();
    }
  });

  // Match the four worksheets' original filters, independent of the summary selector.
  customElements.define("retail-details", class extends HTMLElement {
    connectedCallback() {
      const lang = document.documentElement.lang;
      const t = labels[lang];
      const panel = (title, range, names, values, insight = "") => {
        const max = Math.max(...values);
        return `<section>
          <h4>${title}</h4>
          <small>${range}</small>
          <ul>${values.map((n, i) => `<li>
            <span>${names[i]}</span><b>${exact(n, 0, lang)}</b>
            <i aria-hidden="true" style="width:${100 * n / max}%"></i>
          </li>`).join("")}</ul>
          ${insight ? `<p>${insight}</p>` : ""}
        </section>`;
      };
      this.innerHTML = [
        panel(t.trend, t.recent, [2, 3, 4, 5].map(i => month(i, lang)), [617079.63, 718773.77, 1193529.38, 13765.41], t.peak),
        panel(t.partners, "2022", ["Chicago", "Los Angeles", "New Orleans"], [475336.3, 343960.44, 278153.15], t.share),
        panel(t.countries, t.range, t.markets, [3632639.81, 2416196.88, 1583912.95, 552752.7, 538182.98]),
        panel(t.products, t.recent, ["Outerwear & Coats", "Jeans", "Sweaters", "Swim", "Fashion Hoodies & Sweatshirts"], [303220.64, 292219.38, 196250.01, 157679.15, 155042.16])
      ].join("");
    }
  });
}
