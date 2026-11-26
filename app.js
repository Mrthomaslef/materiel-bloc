/* Matériel Bloc RI — Abaques Cryo · RF · ECT + matériel de la semaine (Cochin, Radiologie B) */
(() => {
  "use strict";
  const D = window.ABAQUES_DATA || { devices: [], ect: {} };
  const W = window.SEMAINE_DATA || { generated: null, gestes: [] };
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => n == null ? "—" : String(Math.round(n * 10) / 10).replace(".", ",");
  const KEY = "materiel_bloc_v1";
  const S = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } })();
  S.stock ||= {}; S.ordered ||= {}; S.g ||= {}; S.manual ||= []; S.ini ||= "TL"; S.scope ||= "all";
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} };
  const toast = t => { const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => (el.hidden = true), 1800); };
  const haptic = (p = 12) => { try { navigator.vibrate && navigator.vibrate(p); } catch (_) {} };

  /* ---------------- Navigation ---------------- */
  function showTab(t) {
    document.querySelectorAll(".tab").forEach(s => s.classList.toggle("active", s.id === "tab-" + t));
    document.querySelectorAll("nav.bottom button").forEach(b => b.classList.toggle("on", b.dataset.tab === t));
    S.tab = t; save(); window.scrollTo(0, 0);
    if (t === "plan") renderPlan(); if (t === "ect") renderEct(); if (t === "week") renderWeek();
  }
  document.querySelectorAll("nav.bottom button").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

  /* ---------------- Dessin des zones (SVG à l'échelle, mm) ---------------- */
  const PAL = { cryo: ["#bae6fd", "#38bdf8", "#0369a1", "#082f49"], rf: ["#fed7aa", "#fb923c", "#c2410c", "#7c2d12"] };
  function zoneSVG(zones, o = {}) {
    const mod = o.mod || "cryo", mini = !!o.mini, axial = !!o.axial;
    const zs = zones.filter(z => z && z.w).map(z => ({ ...z, l: z.l || z.w, approx: !z.l }));
    if (!zs.length) return `<svg class="${mini ? "mini-svg" : "big-svg"}" viewBox="-20 -20 40 40"><text x="0" y="3" text-anchor="middle" font-size="5" fill="currentColor" opacity=".5">pas de données</text></svg>`;
    const tum = o.tumor;
    const maxW = Math.max(...zs.map(z => z.w), tum ? tum.w + 2 * tum.m : 0);
    const maxL = Math.max(...zs.map(z => z.l), tum ? tum.l + 2 * tum.m : 0);
    const R = Math.max(maxW, maxL) / 2 + (mini ? 4 : 9);
    const labW = mini ? 0 : 30;
    const vb = `${-R} ${-R} ${2 * R + labW} ${2 * R}`;
    const pal = PAL[mod] || PAL.cryo;
    const order = zs.map((z, i) => ({ z, i })).sort((a, b) => b.z.w * b.z.l - a.z.w * a.z.l);
    let g = "";
    if (!mini) {
      for (let x = -Math.floor(R / 10) * 10; x <= R; x += 10) g += `<line x1="${x}" y1="${-R}" x2="${x}" y2="${R}" />`;
      for (let y = -Math.floor(R / 10) * 10; y <= R; y += 10) g += `<line x1="${-R}" y1="${y}" x2="${R}" y2="${y}" />`;
      g = `<g stroke="currentColor" stroke-opacity=".08" stroke-width=".3">${g}</g>`;
    }
    const n = zs.length;
    let el = "";
    order.forEach(({ z, i }, k) => {
      const c = pal[Math.min(pal.length - 1, n === 1 ? 2 : Math.round(i * (pal.length - 2) / Math.max(1, n - 1)))];
      el += `<ellipse cx="0" cy="0" rx="${z.w / 2}" ry="${(axial ? (z.d || z.l) : z.l) / 2}" fill="${c}" fill-opacity="${n === 1 ? 0.55 : 0.32 + 0.18 * k}" stroke="${c}" stroke-width="${mini ? .8 : .5}" ${z.approx ? 'stroke-dasharray="2 1.5"' : ""}/>`;
    });
    let needle = "";
    if (axial && o.n > 1) {
      const sp = 7.5, pts = o.n === 2 ? [[-sp, 0], [sp, 0]] : o.n === 3 ? [[0, -sp], [-sp * .87, sp / 2], [sp * .87, sp / 2]] : [[-sp, -sp], [sp, -sp], [-sp, sp], [sp, sp]];
      needle = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="currentColor"/>`).join("");
    } else if (axial) {
      needle = `<circle cx="0" cy="0" r="1.3" fill="currentColor"/>`;
    } else {
      const inner = order[order.length - 1].z;
      const tip = inner.l / 2 * 0.45;
      needle = `<line x1="0" y1="${-R}" x2="0" y2="${tip}" stroke="currentColor" stroke-width="${mini ? 1.4 : 1}" stroke-linecap="round"/><circle cx="0" cy="${tip}" r="${mini ? 1 : .8}" fill="currentColor"/>`;
    }
    let tumEl = "";
    if (tum) {
      tumEl = `<ellipse cx="0" cy="0" rx="${tum.w / 2 + tum.m}" ry="${tum.l / 2 + tum.m}" fill="none" stroke="#dc2626" stroke-width=".5" stroke-dasharray="1.2 1.2"/>` +
        `<ellipse cx="0" cy="0" rx="${tum.w / 2}" ry="${tum.l / 2}" fill="#dc2626" fill-opacity=".18" stroke="#dc2626" stroke-width=".7"/>`;
    }
    let lab = "";
    if (!mini) {
      zs.forEach((z, i) => {
        const c = pal[Math.min(pal.length - 1, n === 1 ? 2 : Math.round(i * (pal.length - 2) / Math.max(1, n - 1)))];
        lab += `<g transform="translate(${R + 1},${-R + 6 + i * 8})"><rect width="4" height="4" y="-3.3" rx="1" fill="${c}"/><text x="6" font-size="3.6" fill="currentColor">${esc(z.t)}</text><text x="6" y="4" font-size="3.4" fill="currentColor" opacity=".7">${fmt(z.w)} × ${z.approx ? "?" : fmt(axial ? (z.d || z.l) : z.l)} mm</text></g>`;
      });
      lab += `<g transform="translate(${-R + 2},${R - 3})"><line x1="0" x2="10" y1="0" y2="0" stroke="currentColor" stroke-width=".6"/><text x="12" y="1.2" font-size="3.2" fill="currentColor" opacity=".7">10 mm</text></g>`;
      if (axial) lab += `<text x="${-R + 2}" y="${-R + 5}" font-size="3.4" fill="currentColor" opacity=".7">Vue axiale (largeur × profondeur)</text>`;
    }
    return `<svg class="${mini ? "mini-svg" : "big-svg"}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${g}${el}${tumEl}${needle}${lab}</svg>`;
  }

  /* ---------------- Abaques ---------------- */
  const MODS = [["all", "Tous"], ["cryo", "❄️ Cryo"], ["rf-tumeur", "🔥 RF tumeurs"], ["rf-os", "🦴 RF os"], ["rf-neuro", "🧠 RF nerfs"], ["ect", "⚡ ECT"]];
  let fMod = S.fMod || "all";
  const devKey = d => d.modality === "rf" ? "rf-" + d.family : d.modality;
  /* Aiguilles les plus utilisées à Cochin (trames CRO officielles + check-list bloc de l'Agenda RI) */
  const TOP = {
    "bsc-icerod": { r: 1, use: "Cryo Boston de référence parties molles : 2 aiguilles (trame CRO)" },
    "bsc-icesphere": { r: 2, use: "Cryo Boston : petites lésions, zone sphérique" },
    "bsc-iceforce-cx": { r: 3, use: "Cryo Boston 14G : grosses masses / debulking" },
    "bsc-iceseed": { r: 4, use: "Cryoneurolyse et Morton (IceSeed Cx 100 / Cx 175)" },
    "sie-vprobe24": { r: 5, use: "Cryo Varian : cible osseuse" },
    "sie-vprobe38": { r: 6, use: "Cryo Varian 3,8 mm : grosses lésions (abaque non publiée)" },
    "mdt-osteocool-20": { r: 7, use: "2 sondes OCP 20 mm + trocarts, puis cimentoplastie" },
    "mdt-osteocool-10": { r: 8, use: "OCP 10 mm : petites lésions vertébrales" },
    "mdt-cooltip-07": { r: 9, use: "RF Covidien 7-150 : ostéome ostéoïde, petites lésions" },
    "mdt-cooltip-10": { r: 10, use: "RF Covidien 10-150" },
    "mdt-cooltip-20": { r: 11, use: "RF Covidien 20-150 : lésions plus volumineuses" },
    "stryker-venom-20": { r: 12, use: "RF géniculés (3 canules) et RF de nerf" },
  };
  const topTag = d => TOP[d.id] ? `<span class="tag top">⭐ Cochin n°${TOP[d.id].r}</span>` : (d.cochin ? `<span class="tag cochin">Cochin</span>` : "");
  function renderChips() {
    $("#mod-chips").innerHTML = MODS.map(([v, l]) => `<button class="chip ${fMod === v ? "on" : ""}" data-v="${v}">${l}</button>`).join("");
    $("#mod-chips").querySelectorAll("button").forEach(b => b.onclick = () => {
      if (b.dataset.v === "ect") return showTab("ect");
      fMod = b.dataset.v; S.fMod = fMod; save(); renderChips(); renderList();
    });
  }
  function renderManu() {
    const ms = [...new Set(D.devices.map(d => d.manufacturer))].sort((a, b) => a.localeCompare(b, "fr"));
    $("#f-manu").innerHTML = `<option value="">Tous les constructeurs</option>` + ms.map(m => `<option>${esc(m)}</option>`).join("");
  }
  const confLbl = { high: "Source constructeur", medium: "Source secondaire", low: "Donnée incertaine" };
  function dimsTxt(d) {
    if (!d.zones.length) return `<span class="warn">Pas d'abaque chiffrée publiée</span>`;
    return d.zones.slice(0, 3).map(z => `${esc(z.t)} <b>${fmt(z.w)} × ${z.l ? fmt(z.l) : "?"}</b>`).join(" · ");
  }
  function renderList() {
    const manu = $("#f-manu").value, q = $("#f-q").value.trim().toLowerCase(), coch = $("#f-cochin").checked;
    const all = D.devices.filter(d => (fMod === "all" || devKey(d) === fMod) && (!manu || d.manufacturer === manu) && (!coch || d.cochin) &&
      (!q || `${d.name} ${d.manufacturer} ${d.system} ${d.variant} ${d.origin}`.toLowerCase().includes(q)));
    const top = all.filter(d => TOP[d.id]).sort((a, b) => TOP[a.id].r - TOP[b.id].r), rest = all.filter(d => !TOP[d.id]);
    const card = d => `
      <button class="card${TOP[d.id] ? " is-top" : ""}" data-id="${d.id}">
        ${zoneSVG(d.zones, { mod: d.modality, mini: true })}
        <div class="ct">
          <h3>${esc(d.name)}</h3>
          <p class="m">${esc(d.manufacturer)} · ${esc(d.system)}${d.gauge ? " · " + esc(d.gauge) : ""}</p>
          <div class="dims">${dimsTxt(d)}</div>
          <div>${TOP[d.id] ? `<div class="top-use">${esc(TOP[d.id].use)}</div>` : ""}
          <div><span class="tag ${d.modality}">${d.modality === "cryo" ? "Cryo" : d.family === "os" ? "RF os" : d.family === "neuro" ? "RF nerf" : "RF"}</span>${topTag(d)}<span class="conf ${d.confidence}">${confLbl[d.confidence]}</span></div>
        </div>
      </button>`;
    $("#dev-list").innerHTML = !all.length ? `<p class="disclaimer">Aucun dispositif pour ces filtres.</p>` :
      (top.length ? `<h2 class="list-h">⭐ Les plus utilisées à Cochin</h2><div class="cards">${top.map(card).join("")}</div>` : "") +
      (rest.length ? `<h2 class="list-h">${top.length ? "Autres dispositifs" : "Dispositifs"}</h2><div class="cards">${rest.map(card).join("")}</div>` : "");
    $("#dev-list").querySelectorAll(".card").forEach(c => c.onclick = () => openDevice(c.dataset.id));
  }
  ["#f-manu", "#f-cochin"].forEach(s => $(s).addEventListener("change", renderList));
  $("#f-q").addEventListener("input", renderList);

  function openSheet(html) {
    $("#sheet-body").innerHTML = html; $("#sheet").hidden = false; document.body.style.overflow = "hidden";
  }
  function closeSheet() { $("#sheet").hidden = true; document.body.style.overflow = ""; }
  document.querySelectorAll("[data-close]").forEach(e => e.addEventListener("click", closeSheet));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

  function openDevice(id, nSel = 1, tumor = null) {
    const d = D.devices.find(x => x.id === id); if (!d) return;
    const multi = d.multi && d.multi.length;
    let zones = d.zones, axial = false;
    if (multi && nSel > 1) {
      const m = d.multi.find(x => x.n === nSel);
      zones = d.zones.map((z, i) => ({ t: z.t, w: m.zones[i][0], l: m.zones[i][1], d: m.zones[i][1] }));
      axial = true;
    }
    const tbl = d.zones.length ? `
      <table class="dt"><thead><tr><th>${d.modality === "cryo" ? "Isotherme" : "Zone"}</th><th>1 aiguille (l × L)</th>${multi ? d.multi.map(m => `<th>${m.n} aig.</th>`).join("") : ""}</tr></thead>
      <tbody>${d.zones.map((z, i) => `<tr><td>${esc(z.t)}</td><td><b>${fmt(z.w)} × ${z.l ? fmt(z.l) : "?"}</b></td>${multi ? d.multi.map(m => `<td>${m.zones[i] ? m.zones[i].join(" × ") : "—"}</td>`).join("") : ""}</tr>`).join("")}</tbody></table>
      ${multi ? `<p class="hint">Multi-aiguilles : coupe axiale largeur × profondeur (mm), espacement optimal ${esc(d.spacing)} (l'espacement exact du test n'est pas précisé par le constructeur).</p>` : ""}` : `<p class="warn">Aucune abaque chiffrée publiée par le constructeur.</p>`;
    openSheet(`
      <h2 style="margin-right:40px">${esc(d.name)}</h2>
      <div><span class="tag ${d.modality}">${d.modality === "cryo" ? "Cryoablation" : "Radiofréquence"}</span>${TOP[d.id] ? `<span class="tag top">⭐ Cochin n°${TOP[d.id].r}</span>` : d.cochin ? `<span class="tag cochin">Cochin : ${esc(d.cochin)}</span>` : ""}<span class="conf ${d.confidence}">${confLbl[d.confidence]}</span></div>
      ${TOP[d.id] ? `<p class="top-banner">⭐ Utilisation courante à Cochin : ${esc(TOP[d.id].use)}</p>` : ""}
      ${multi ? `<div class="seg" id="nsel" style="margin-top:12px">${[1, ...d.multi.map(m => m.n)].map(n => `<button data-n="${n}" class="${n === nSel ? "on" : ""}">${n} aiguille${n > 1 ? "s" : ""}</button>`).join("")}</div>` : ""}
      ${zoneSVG(zones, { mod: d.modality, axial, n: nSel, tumor })}
      ${tbl}
      <dl class="kv">
        <dt>Constructeur</dt><dd>${esc(d.manufacturer)}${d.origin ? ` <span class="m">(${esc(d.origin)})</span>` : ""}</dd>
        <dt>Console</dt><dd>${esc(d.system)}</dd>
        ${d.variant ? `<dt>Modèles</dt><dd>${esc(d.variant)}</dd>` : ""}
        <dt>Calibre</dt><dd>${esc(d.gauge || "—")}${d.diameter_mm ? ` (${fmt(d.diameter_mm)} mm)` : ""}${d.active_mm ? ` · partie active ${d.active_mm} mm` : ""}</dd>
        <dt>${d.modality === "cryo" ? "Agent" : "Mode"}</dt><dd>${esc(d.agent || "—")}</dd>
        <dt>Protocole</dt><dd>${esc(d.protocol || "non publié")}</dd>
        ${d.spacing ? `<dt>Espacement</dt><dd>${esc(d.spacing)}</dd>` : ""}
      </dl>
      ${d.notes && d.notes.length ? `<ul class="notes">${d.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
      ${d.modality === "cryo" ? `<p class="hint">Le 0 °C n'est pas létal : viser l'isotherme −20 / −40 °C sur la tumeur + 5–10 mm, avec des aiguilles à moins de 1 cm du bord tumoral (BSC).</p>` : ""}
      <div class="srcs"><b>Sources</b>${d.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}</div>`);
    const ns = $("#nsel"); if (ns) ns.querySelectorAll("button").forEach(b => b.onclick = () => openDevice(id, +b.dataset.n, tumor));
  }

  /* ---------------- Planificateur ---------------- */
  let pMod = S.pMod || "cryo";
  function isoIdx(d, sel) {
    const want = sel === "1" ? "−20" : sel === "2" ? "−40" : "0";
    return d.zones.findIndex(z => want === "0" ? /(^|\s)0 °C|bord|Glaçon/i.test(z.t) : z.t.includes(want));
  }
  function renderPlan() {
    $("#plan-mod").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === pMod));
    $("#p-iso-wrap").style.display = pMod === "cryo" ? "" : "none";
    const pw = +$("#p-w").value || 0, pl = +$("#p-l").value || 0, m = +$("#p-m").value || 0, iso = $("#p-iso").value;
    const reqW = pw + 2 * m, reqL = (pl || pw) + 2 * m;
    $("#plan-hint").innerHTML = pw ? `Zone à couvrir : <b>${fmt(reqW)} mm</b> en transverse × <b>${fmt(reqL)} mm</b> dans l'axe de l'aiguille${pl ? "" : " (axe de l'aiguille = transverse par défaut)"}.` : "Saisir la taille de la lésion.";
    if (!pw) { $("#plan-res").innerHTML = ""; return; }
    const res = [];
    D.devices.filter(d => d.modality === pMod && d.zones.length && d.family !== "neuro").forEach(d => {
      if (pMod === "cryo") {
        const i = isoIdx(d, iso); if (i < 0) return;
        const z = d.zones[i];
        const lenOk = z.l ? z.l >= reqL : null;
        if (z.w >= reqW && lenOk !== false) res.push({ d, n: 1, w: z.w, l: z.l, lenUnknown: lenOk === null, t: z.t });
        (d.multi || []).forEach(mm => {
          const [w, dd] = mm.zones[i] || [];
          if (w && Math.min(w, dd) >= reqW && (!z.l || z.l >= reqL)) res.push({ d, n: mm.n, w, l: dd, axial: true, t: z.t, lenUnknown: !z.l });
        });
      } else {
        const z = d.zones[0];
        if (z.w >= reqW && (z.l || z.w) >= reqL) res.push({ d, n: 1, w: z.w, l: z.l || z.w, t: z.t, invivo: d.zones[1] });
      }
    });
    res.sort((a, b) => a.n - b.n || a.w - b.w);
    const best = new Map();
    res.forEach(r => { if (!best.has(r.d.id)) best.set(r.d.id, r); });
    const out = [...best.values()].sort((a, b) => a.n - b.n || (TOP[a.d.id] ? 0 : 1) - (TOP[b.d.id] ? 0 : 1) || a.w - b.w);
    $("#plan-res").innerHTML = out.length ? out.map(r => `
      <button class="card${TOP[r.d.id] ? " is-top" : ""}" data-id="${r.d.id}" data-n="${r.n}">
        ${zoneSVG([{ t: r.t, w: r.w, l: r.l, d: r.l }], { mod: pMod, mini: true, axial: r.axial, n: r.n, tumor: { w: pw, l: r.axial ? pw : (pl || pw), m } })}
        <div class="ct">
          <h3>${r.n > 1 ? `<b>${r.n} ×</b> ` : ""}${esc(r.d.name)}</h3>
          <p class="m">${esc(r.d.manufacturer)} · ${esc(r.t)} : ${fmt(r.w)} × ${fmt(r.l)} mm${r.axial ? " (coupe axiale)" : ""}</p>
          <div class="dims">Marge latérale obtenue ≈ <b>${fmt((Math.min(r.w, r.l || r.w) - pw) / 2)} mm</b>${r.lenUnknown ? ` · <span class="warn">longueur non publiée</span>` : ""}${r.invivo ? ` · <span class="warn">in vivo : ${fmt(r.invivo.w)} × ${fmt(r.invivo.l)}</span>` : ""}</div>
          <div>${topTag(r.d)}<span class="conf ${r.d.confidence}">${confLbl[r.d.confidence]}</span></div>
        </div>
      </button>`).join("") : `<p class="disclaimer">Aucune configuration publiée ne couvre ${fmt(reqW)} mm${pMod === "cryo" ? " avec cette isotherme : envisager plus d'aiguilles, plusieurs positions ou des pull-backs" : " : envisager plusieurs positions / électrodes ou une autre technique"}.</p>`;
    $("#plan-res").querySelectorAll(".card").forEach(c => c.onclick = () => openDevice(c.dataset.id, +c.dataset.n, { w: pw, l: +c.dataset.n > 1 ? pw : (pl || pw), m }));
  }
  $("#plan-mod").querySelectorAll("button").forEach(b => b.onclick = () => { pMod = b.dataset.v; S.pMod = pMod; save(); renderPlan(); });
  ["#p-w", "#p-l", "#p-m", "#p-iso"].forEach(s => $(s).addEventListener("input", renderPlan));

  /* ---------------- ECT ---------------- */
  let bDose = 15000;
  function renderBleo() {
    const p = parseFloat(String($("#b-p").value).replace(",", ".")), t = parseFloat(String($("#b-t").value).replace(",", "."));
    $("#b-dose").querySelectorAll("button").forEach(b => b.classList.toggle("on", +b.dataset.v === bDose));
    if (!(p > 0 && t > 0)) { $("#b-res").innerHTML = `<span class="hint">Surface corporelle (Mosteller) puis dose, plafonnée à 30 000 UI.</span>`; return; }
    const sc = Math.sqrt(p * t / 3600), raw = bDose * sc, dose = Math.min(raw, 30000);
    $("#b-res").innerHTML = `SC <b>${fmt(sc)} m²</b> → dose <b class="big">${Math.round(dose).toLocaleString("fr-FR")} UI</b>${raw > 30000 ? ` <span class="warn">(plafond 30 000 UI)</span>` : ""}<br>
      <span class="hint">Soit ${Math.ceil(dose / 15000)} flacon(s) de 15 000 UI · IV en 2–5 min · commande pharmacie J-3. Dose cumulée max 400 000 UI.</span>`;
  }
  $("#b-dose").querySelectorAll("button").forEach(b => b.onclick = () => { bDose = +b.dataset.v; renderBleo(); });
  ["#b-p", "#b-t"].forEach(s => $(s).addEventListener("input", renderBleo));
  function renderVolt() {
    const d = parseFloat(String($("#v-d").value).replace(",", "."));
    if (!(d > 0)) { $("#v-res").innerHTML = ""; return; }
    const v = 100 * d, set = Math.min(3000, Math.max(500, v));
    let msg = `Régler <b class="big">${Math.round(set)} V</b> (1000 V/cm × ${fmt(d / 10)} cm)`;
    if (v > 3000) msg += `<br><span class="warn">⚠︎ > 30 mm : plafond 3000 V → champ ≈ ${Math.round(3000 / (d / 10))} V/cm, insuffisant. Rapprocher les aiguilles.</span>`;
    else if (v < 500) msg += `<br><span class="warn">⚠︎ Minimum 500 V → champ ${Math.round(500 / (d / 10))} V/cm.</span>`;
    else msg += `<br><span class="okc">✓ Dans la plage du VITAE (500–3000 V)</span>`;
    $("#v-res").innerHTML = msg + `<p class="hint">Mesurer chaque paire sur le TDM ; parties actives parallèles, dans la lésion. Champ réversible cible > 400 V/cm (os > 350 V/cm).</p>`;
  }
  $("#v-d").addEventListener("input", renderVolt);

  // Minuteur de fenêtre bléomycine : 8 → 40 min après la FIN de l'injection
  let tickT = null, lastPhase = null;
  function renderTimer() {
    const el = $("#ect-timer"), t0 = S.timer;
    if (!t0) {
      el.className = "panel timer";
      el.innerHTML = `<h2>⏱ Fenêtre d'électroporation</h2><p class="hint" style="margin:0 0 10px">Lancer à la <b>fin</b> de l'injection IV de bléomycine. Impulsions de 8 à 40 min (SOP 2018).</p><button class="btn" id="t-go">💉 Fin d'injection — démarrer</button>`;
      $("#t-go").onclick = () => { S.timer = Date.now(); save(); haptic(30); renderTimer(); };
      clearInterval(tickT); tickT = null; return;
    }
    const s = Math.max(0, (Date.now() - t0) / 1000), mm = Math.floor(s / 60), ss = Math.floor(s % 60);
    const phase = s < 480 ? "wait" : s <= 2400 ? "open" : "over";
    if (lastPhase && phase !== lastPhase) haptic([200, 100, 200]);
    lastPhase = phase;
    const left = phase === "wait" ? 480 - s : 2400 - s;
    const lm = Math.floor(left / 60), ls = Math.floor(left % 60);
    const state = phase === "wait" ? `Attendre — ouverture dans ${lm}:${String(ls).padStart(2, "0")}` : phase === "open" ? `✅ Fenêtre ouverte — encore ${lm}:${String(ls).padStart(2, "0")}` : "Fenêtre de 40 min dépassée (acceptable si dans l'intérêt du patient, SOP)";
    el.className = "panel timer " + phase;
    el.innerHTML = `<h2>⏱ Fenêtre d'électroporation</h2>
      <div class="clock">${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}</div>
      <div class="state">${state}</div>
      <div class="bar"><i class="w"></i><i class="p" style="width:${Math.min(100, s / 2400 * 100)}%"></i></div>
      <div class="bar-l"><span>0</span><span>8 min</span><span>40 min</span></div>
      <button class="btn ghost sm" id="t-reset" style="margin-top:12px">Réinitialiser</button>`;
    $("#t-reset").onclick = () => { if (confirm("Réinitialiser le minuteur ?")) { S.timer = null; lastPhase = null; save(); renderTimer(); } };
    if (!tickT) tickT = setInterval(() => { if ($("#tab-ect").classList.contains("active")) renderTimer(); }, 1000);
  }
  function renderEct() {
    renderTimer(); renderBleo(); renderVolt();
    if ($("#ect-ref").dataset.done) return;
    const E = D.ect;
    $("#ect-ref").dataset.done = 1;
    $("#ect-ref").innerHTML = `
      <h2 style="margin:16px 4px 8px">Générateurs</h2>
      <div class="ref-list">${E.generators.map(g => `<div class="ref"><h3>${esc(g.name)} ${g.cochin ? `<span class="tag cochin">Cochin</span>` : ""}</h3><p class="m" style="margin:0 0 4px;color:var(--mut);font-size:13px">${esc(g.manufacturer)} · ${esc(g.ce)}</p><ul class="notes">${g.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul><div class="srcs">${g.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}</div></div>`).join("")}</div>
      <h2 style="margin:16px 4px 8px">Électrodes IGEA</h2>
      <div class="ref-list">${E.electrodes.map(e => `<div class="ref"><h3>${esc(e.ref)} ${e.cochin ? `<span class="tag cochin">Cochin</span>` : ""}<span class="conf ${e.confidence}">${confLbl[e.confidence]}</span></h3>
        <dl class="kv"><dt>Type</dt><dd>${esc(e.type)}</dd><dt>Calibre</dt><dd>${esc(e.gauge)}</dd><dt>Longueur</dt><dd>${esc(e.length)}</dd><dt>Partie active</dt><dd>${esc(e.active)}</dd><dt>Géométrie</dt><dd>${esc(e.geometry)}</dd><dt>Tension</dt><dd><b>${esc(e.voltage)}</b></dd><dt>Écartement</dt><dd>${esc(e.spacing)}</dd><dt>Indication</dt><dd>${esc(e.use)}</dd></dl></div>`).join("")}
        <div class="srcs"><a href="https://www.igeamedical.com/design/igea/pdf/elettrochemioterapia/prodotti/cliniporator-vitae/MOD_VGP02ts_Technical_Data_Sheet_Rev.1.2_EN.pdf" target="_blank" rel="noopener">IGEA — fiche technique Cliniporator VITAE Rev 1.2 ↗</a></div></div>
      <div class="ref" style="margin-top:12px"><h3>💉 Bléomycine — SOP 2018</h3><ul class="notes">${E.bleo.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul><div class="srcs">${E.bleo.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}</div></div>
      <div class="ref" style="margin-top:12px"><h3>🦴 ECT osseuse</h3><ul class="notes">${E.bone.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul><div class="srcs">${E.bone.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("")}</div></div>`;
  }

  /* ---------------- Matériel par geste (catalogue Cochin, calé sur les CR) ---------------- */
  const MOD_LBL = {
    ect: "Électrochimiothérapie", cryo: "Cryoablation", cryo_morton: "Cryo Morton", cryo_neuro: "Cryoneurolyse", rf_os: "RF osseuse", rf_genic: "RF géniculés",
    rf_nerf: "RF nerf", osteocool: "OsteoCool", cimento: "Cimentoplastie", vissage: "Vissage", koa: "Sclérothérapie", biopsie_os: "Biopsie osseuse", biopsie_pm: "Biopsie parties molles",
    ponction: "Ponction", arthro: "Arthrographie", infil_rachis: "Infiltration rachis", infil_art: "Infiltration", test_anesth: "Test anesthésique"
  };
  const SPECIFIC = ["ect", "cryo", "cryo_morton", "cryo_neuro", "rf_os", "rf_genic", "rf_nerf", "osteocool", "cimento", "vissage", "koa", "biopsie_os", "biopsie_pm"];
  function matFor(g) {
    const m = new Set(g.mods), it = [], add = (id, label, opts, def, q, x = {}) => it.push({ id, label, opts, def, q, ...x });
    const isCryo = m.has("cryo") || m.has("cryo_morton") || m.has("cryo_neuro");
    if (m.has("cryo")) add("cryo_probe", "Cryosondes", ["IceRod 1.5", "IceFORCE 2.1 CX", "IceSphere 1.5", "IceSeed 1.5", "V-Probe 2.4", "V-Probe 3.8"], g.os ? "V-Probe 2.4" : g.big ? "IceFORCE 2.1 CX" : "IceRod 1.5", g.big ? 3 : 2, { hint: "≥ 2 sondes au-delà de 3 cm" });
    if (m.has("cryo_morton")) add("morton_probe", "Cryosonde Morton", ["IceSeed Cx 175", "IceSeed Cx 100"], "IceSeed Cx 175", 1);
    if (m.has("cryo_neuro")) add("neuro_probe", "Cryosonde cryoneurolyse", ["IceSeed 1.5", "IceSeed Cx 100", "IceSeed Cx 175"], "IceSeed 1.5", 1);
    if (isCryo) {
      add("cryo_gas", "Gaz (console réservée)", ["Bouteille d'argon", "Bouteille d'hélium"], "Bouteille d'argon", 1);
      if (g.noble) add("cryo_thermo", "Thermocouple", ["ThermoSensor"], "ThermoSensor", 1, { warn: "Structure noble / peau proche" });
    }
    if (m.has("rf_os")) {
      add("rf_elec", "Électrode RF Cool-tip", ["Cool-tip 7-150", "Cool-tip 10-150", "Cool-tip 7-100", "Cool-tip 20-150"], "Cool-tip 7-150", 1);
      add("rf_plates", "Plaques de retour RF", ["Plaque de retour"], "Plaque de retour", 2);
      if (g.noble) add("rf_thermo", "Thermocouple RF", ["Thermocouple"], "Thermocouple", 1, { warn: "Structure noble / articulaire proche" });
    }
    if (m.has("rf_genic")) add("genic_can", "Canules RF géniculés (NGSL, NGSM, NGIM)", ["Venom 20G"], "Venom 20G", 3);
    if (m.has("rf_nerf")) add("nerf_can", "Canule RF nerf", ["Venom 20G", "Canule 18G 100 mm"], "Venom 20G", 1);
    if (m.has("rf_genic") || m.has("rf_nerf")) add("rfn_plate", "Plaque de retour RF", ["Plaque de retour"], "Plaque de retour", 1);
    if (m.has("osteocool")) { add("ocp_probe", "Sondes OsteoCool", ["OCP 20 mm", "OCP 15 mm", "OCP 10 mm", "OCP 7 mm"], "OCP 20 mm", 2); add("ocp_troc", "Introducteurs OsteoCool", ["Kit d'accès 13G", "Kit d'accès 10G"], "Kit d'accès 13G", 2); }
    if (m.has("ect")) {
      add("ect_elec", "Électrodes IGEA VGD (Cliniporator réservé)", ["IGEA 18G 20 cm 20 mm", "IGEA 17G 16 cm 40 mm", "IGEA 17G 16 cm 20 mm", "IGEA 17G 12 cm 30 mm", "IGEA 17G 12 cm 20 mm", "IGEA 15G 16 cm 30 mm"], "IGEA 18G 20 cm 20 mm", 4, { hint: "4 à 6 autour de la lésion" });
      add("bleo", "Bléomycine 15 000 UI (pharmacie J-3)", ["Bléomycine 15 000 UI"], "Bléomycine 15 000 UI", 2, { warn: "Prescription nominative" });
    }
    if (m.has("cryo") && g.os) add("cryo_coax", "Accès osseux cryo", ["Coaxiale Arrow 11G", "Trocart 13G", "Tréphine 13G"], "Coaxiale Arrow 11G", 1);
    if (g.cryoBx) add("cryo_bx", "Prélèvement per-geste", ["Trocart 14G", "Trocart 13G"], "Trocart 14G", 1);
    if (m.has("rf_os")) add("rf_coax", "Accès osseux RF", ["Coaxiale Arrow 11G 6 cm", "Coaxiale Arrow 11G 10 cm", "Tréphine 13G", "Kit de forage"], "Coaxiale Arrow 11G 6 cm", 1);
    if (m.has("cimento")) add("cim_troc", "Trocarts de cimentoplastie", ["Tam'kit 13G 150 mm", "Trocart 11G", "Trocart 10G", "Trocart 13G"], "Tam'kit 13G 150 mm", 2);
    if (m.has("cimento") || m.has("osteocool") || m.has("vissage")) add("cim", "Ciment acrylique", ["Vertaplex", "Ciment Tam'kit"], "Vertaplex", 1);
    if (m.has("vissage")) { add("vis", "Vis canulées", ["Asnis 6.5 mm", "Asnis 7.3 mm", "Asnis 8 mm"], "Asnis 8 mm", 2, { hint: "Longueurs planifiées sur le TDM" }); add("kw", "Broches-guides", ["Kirschner 300 mm"], "Kirschner 300 mm", 2); }
    if (m.has("koa")) { add("koa_troc", "Trocarts de sclérothérapie", ["Thiebaud 13G"], "Thiebaud 13G", 2); add("koa_agent", "Agent sclérosant", ["Éthanol absolu", "Aetoxisclérol 3 %"], "Éthanol absolu", 1); }
    if (m.has("biopsie_os")) add("bx_os", "Kit de biopsie osseuse", ["Kit Arrow 11G", "Bonopty 13G", "Madison 13G", "Laredo 11G"], "Kit Arrow 11G", 1);
    if (m.has("biopsie_pm")) add("bx_pm", "Aiguille de biopsie", ["Tru-Cut 14G", "Tru-Cut 16G", "Tru-Cut 18G", "Coaxiale 13G"], "Tru-Cut 14G", 1);
    if (["infil_rachis", "infil_art", "arthro", "test_anesth", "ponction"].some(x => m.has(x))) add("aig", "Aiguilles", ["Spinale 22G 90 mm", "Spinale 22G 120 mm", "Spinale 20G", "18G", "22G", "25G"], m.has("ponction") ? "18G" : "Spinale 22G 90 mm", m.has("test_anesth") ? 3 : 1);
    return it;
  }
  const NOTES = {
    cryo: "Cryo : 10 min → 9 min passif + 1 min actif → 6 min (10-10-10 si os)", cryo_morton: "Morton : 30 s à 5 % puis 3 min 30 à 30 %",
    rf_os: "OO : 6 min à 90 °C — hydrodissection au G5 % uniquement (ou CO₂)", rf_genic: "Géniculés : 90 s × 80 °C par cible",
    osteocool: "OsteoCool : 70 °C (90 °C si lytique), compter le temps > 60 °C, puis cimentoplastie", ect: "ECT : AG curarisée — impulsions 8 à 40 min après la fin du bolus, 1000 V/cm par paire"
  };

  /* ---------------- Semaine ---------------- */
  const isoD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const monday = (d, add = 0) => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7) + 7 * add); return x; };
  const fmtDay = iso => new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const fmtShort = d => d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
  let wOff = S.wOff ?? 1;
  const gState = id => (S.g[id] ||= { choice: {}, qty: {}, done: {}, extra: [] });
  const openG = new Set();

  function weekGestes() {
    const a = monday(new Date(), wOff), b = new Date(a); b.setDate(b.getDate() + 6);
    const A = isoD(a), B = isoD(b), ini = (S.ini || "").toUpperCase();
    const all = [...(W.gestes || []), ...S.manual];
    return {
      a, b, list: all.filter(g => g.date >= A && g.date <= B)
        .filter(g => S.light || g.mods.some(x => SPECIFIC.includes(x)))
        .filter(g => S.scope !== "mine" || g.manual || (g.op || []).includes(ini))
        .sort((x, y) => (x.date + x.heure).localeCompare(y.date + y.heure))
    };
  }
  function itemsOf(g) {
    const st = gState(g.id);
    const base = matFor(g).map(it => ({ ...it, ref: st.choice[it.id] || it.def, n: st.qty[it.id] ?? it.q, done: !!st.done[it.id] }));
    st.extra.forEach((x, i) => base.push({ id: "x" + i, label: "Ajout", opts: [x.ref], ref: x.ref, n: x.n || 1, done: !!st.done["x" + i], extra: true }));
    return base.filter(it => it.n > 0);
  }
  function renderWeekChips() {
    const labels = ["Cette semaine", "Semaine prochaine", "Dans 2 semaines"];
    $("#week-chips").innerHTML = labels.map((l, i) => { const a = monday(new Date(), i), b = new Date(a); b.setDate(b.getDate() + 4); return `<button class="chip ${wOff === i ? "on" : ""}" data-i="${i}">${l} <span style="opacity:.6">${fmtShort(a)}–${fmtShort(b)}</span></button>`; }).join("");
    $("#week-chips").querySelectorAll("button").forEach(b => b.onclick = () => { wOff = +b.dataset.i; S.wOff = wOff; save(); renderWeek(); });
  }
  function renderWeek() {
    renderWeekChips();
    $("#w-scope").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === S.scope));
    $("#w-ini").value = S.ini; $("#w-light").checked = !!S.light;
    const { a, list } = weekGestes();
    // Besoins agrégés par référence
    const need = {};
    list.forEach(g => itemsOf(g).forEach(it => {
      const r = (need[it.ref] ||= { n: 0, res: 0, first: g.date });
      r.n += it.n; if (it.done) r.res += it.n; if (g.date < r.first) r.first = g.date;
    }));
    const rows = Object.entries(need).map(([ref, v]) => {
      const s = S.stock[ref], has = s !== undefined && s !== "";
      return { ref, ...v, s: has ? +s : null, manque: has ? Math.max(0, v.n - +s) : null, ord: !!S.ordered[ref] };
    }).sort((x, y) => (y.manque > 0) - (x.manque > 0) || x.first.localeCompare(y.first) || x.ref.localeCompare(y.ref, "fr"));
    const nKo = rows.filter(r => r.manque > 0 && !r.ord).length, nUnk = rows.filter(r => r.s === null).length;
    $("#week-recap").innerHTML = list.length ? `
      <div class="recap">
        <h2>📦 Besoins — semaine du ${fmtShort(a)} <span class="kpi">${list.length} geste${list.length > 1 ? "s" : ""}</span>${nKo ? `<span class="kpi ko">⚠︎ ${nKo} à commander</span>` : ""}${nUnk ? `<span class="kpi">${nUnk} stock à saisir</span>` : ""}</h2>
        <table class="dt"><thead><tr><th>Référence</th><th class="num">Besoin</th><th class="num">Stock</th><th class="ck" title="Commandé / réservé">✓</th></tr></thead>
        <tbody>${rows.map(r => `<tr class="${r.manque > 0 && !r.ord ? "ko" : ""} ${r.ord ? "done" : ""}">
          <td>${esc(r.ref)}<div class="st-b ${r.s === null ? "unk" : r.manque > 0 ? "ko" : "ok"}">${r.s === null ? "stock ?" : r.manque > 0 ? `manque ${r.manque}` : "OK"} · 1er besoin ${new Date(r.first + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" })}</div></td>
          <td class="num"><b>${r.n}</b></td>
          <td class="num"><input class="st" inputmode="numeric" data-ref="${esc(r.ref)}" value="${r.s ?? ""}" placeholder="?" /></td>
          <td class="ck"><input type="checkbox" data-ord="${esc(r.ref)}" ${r.ord ? "checked" : ""} aria-label="Commandé" /></td></tr>`).join("")}</tbody></table>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn sm" id="w-copy">📋 Copier la liste de commande</button><button class="btn ghost sm" id="w-reset-ord">↺ Décocher tout</button></div>
      </div>` : `<div class="recap"><h2>📦 Semaine du ${fmtShort(a)}</h2><p class="hint">Aucun geste à matériel spécifique${S.scope === "mine" ? " pour vos initiales" : ""}.</p></div>`;
    $("#week-recap").querySelectorAll("input.st").forEach(i => i.onchange = () => { const v = i.value.trim(); if (v === "") delete S.stock[i.dataset.ref]; else S.stock[i.dataset.ref] = Math.max(0, parseInt(v, 10) || 0); save(); renderWeek(); });
    $("#week-recap").querySelectorAll("input[data-ord]").forEach(i => i.onchange = () => { S.ordered[i.dataset.ord] = i.checked; haptic(); save(); renderWeek(); });
    const cp = $("#w-copy");
    if (cp) cp.onclick = () => {
      const txt = `Matériel RI — semaine du ${fmtShort(a)}\n` + rows.filter(r => !r.ord).map(r => `• ${r.ref} × ${r.n}${r.s !== null ? ` (stock ${r.s}${r.manque > 0 ? ` → commander ${r.manque}` : ""})` : ""}`).join("\n");
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast("Liste copiée"), () => prompt("Copier :", txt));
    };
    const rs = $("#w-reset-ord"); if (rs) rs.onclick = () => { rows.forEach(r => delete S.ordered[r.ref]); save(); renderWeek(); };

    // Gestes par jour
    let html = "", day = "";
    list.forEach(g => {
      if (g.date !== day) { day = g.date; html += `<div class="day-h">${fmtDay(day)}</div>`; }
      const its = itemsOf(g), done = its.filter(i => i.done).length, full = its.length && done === its.length, open = openG.has(g.id);
      const flags = [g.os && "os", g.noble && "structure noble", g.big && "volumineux", g.manual && "ajout local"].filter(Boolean);
      html += `<div class="geste ${full ? "full" : ""}" data-g="${g.id}">
        <button class="geste-h" data-tog="${g.id}"><span class="hh">${esc(g.heure === "PM" ? "AP-M" : g.heure === "AM" ? "Matin" : g.heure || "—")}</span>
          <span class="gt"><div class="gl">${esc(g.label)}</div><div class="gs">${flags.map(f => `<span class="pill">${f}</span>`).join("")}${(g.op || []).map(o => `<span class="pill">${esc(o)}</span>`).join("")}${!open ? its.map(i => `<span class="pill ${i.done ? "ok" : ""}">${esc(i.ref)}${i.n > 1 ? " ×" + i.n : ""}</span>`).join("") : ""}</div></span>
          <span class="prog">${full ? "✓ prêt" : `${done}/${its.length}`} ${open ? "▾" : "▸"}</span></button>
        ${open ? `<div class="geste-b">${its.map(i => `
          <div class="it ${i.done ? "done" : ""}">
            <input type="checkbox" data-ck="${i.id}" ${i.done ? "checked" : ""} aria-label="Réservé" />
            <div><div class="il">${esc(i.label)}${i.warn ? ` · <span class="hintw">${esc(i.warn)}</span>` : ""}${i.hint ? ` · ${esc(i.hint)}` : ""}</div>
              ${i.opts.length > 1 ? `<select data-ch="${i.id}">${i.opts.map(o => `<option ${o === i.ref ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>` : `<b>${esc(i.ref)}</b>`}</div>
            <div class="qty"><button data-q="${i.id}" data-d="-1" aria-label="Moins">−</button><b>${i.n}</b><button data-q="${i.id}" data-d="1" aria-label="Plus">+</button></div>
          </div>`).join("")}
          ${g.mods.filter(x => NOTES[x]).map(x => `<div class="note-t">💡 ${esc(NOTES[x])}</div>`).join("")}
          <div style="display:flex;gap:6px;margin-top:10px"><input placeholder="Ajouter une référence…" data-addx="${g.id}" /><button class="btn sm" data-addxb="${g.id}" style="margin:0">+</button></div>
          ${g.manual ? `<button class="btn ghost sm" data-del="${g.id}" style="margin-top:8px">Supprimer ce geste</button>` : ""}
        </div>` : ""}
      </div>`;
    });
    $("#week-list").innerHTML = html;
    $("#week-list").querySelectorAll("[data-tog]").forEach(b => b.onclick = () => { const id = b.dataset.tog; openG.has(id) ? openG.delete(id) : openG.add(id); renderWeek(); });
    $("#week-list").querySelectorAll(".geste").forEach(card => {
      const id = card.dataset.g, st = gState(id);
      card.querySelectorAll("[data-ck]").forEach(c => c.onchange = () => { st.done[c.dataset.ck] = c.checked; haptic(); save(); renderWeek(); });
      card.querySelectorAll("[data-ch]").forEach(c => c.onchange = () => { st.choice[c.dataset.ch] = c.value; save(); renderWeek(); });
      card.querySelectorAll("[data-q]").forEach(b => b.onclick = () => {
        const k = b.dataset.q, cur = itemsOf(list.find(g => g.id === id)).find(i => i.id === k);
        const n = Math.max(0, (cur ? cur.n : 1) + +b.dataset.d);
        if (k.startsWith("x")) { const x = st.extra[+k.slice(1)]; if (n === 0) st.extra.splice(+k.slice(1), 1); else x.n = n; } else st.qty[k] = n;
        haptic(); save(); renderWeek();
      });
      const inp = card.querySelector("[data-addx]"), btn = card.querySelector("[data-addxb]");
      if (btn) { const go = () => { const v = inp.value.trim(); if (!v) return; st.extra.push({ ref: v, n: 1 }); save(); renderWeek(); }; btn.onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); }; }
      const del = card.querySelector("[data-del]");
      if (del) del.onclick = () => { if (confirm("Supprimer ce geste ajouté localement ?")) { S.manual = S.manual.filter(g => g.id !== id); delete S.g[id]; save(); renderWeek(); } };
    });
    const gen = W.generated ? new Date(W.generated).toLocaleString("fr-FR", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "jamais";
    $("#week-src").innerHTML = `Gestes importés de l'Agenda RI (anonymisés : date, type de geste, initiales opérateur) — synchro ${gen}. Stock, coches et ajouts sont enregistrés sur cet appareil. Un geste non trouvé par erreur ? Il peut avoir été ajouté sans mot-clé reconnu dans le Sheet.`;
  }
  $("#w-scope").querySelectorAll("button").forEach(b => b.onclick = () => { S.scope = b.dataset.v; save(); renderWeek(); });
  $("#w-ini").addEventListener("change", e => { S.ini = e.target.value.trim().toUpperCase(); save(); renderWeek(); });
  $("#w-light").addEventListener("change", e => { S.light = e.target.checked; save(); renderWeek(); });
  $("#a-mod").innerHTML = Object.entries(MOD_LBL).map(([k, v]) => `<option value="${k}">${v}</option>`).join("") + `<option value="ect+cryo">Cryoablation + ECT</option>`;
  $("#a-date").value = isoD(monday(new Date(), 1));
  $("#a-add").onclick = () => {
    const date = $("#a-date").value; if (!date) return toast("Date requise");
    const mv = $("#a-mod").value, mods = mv === "ect+cryo" ? ["ect", "cryo"] : [mv];
    const h = $("#a-h").value;
    S.manual.push({ id: "m" + Date.now().toString(36), manual: true, date, heure: h ? h.replace(":", "h") : "", mods, label: mods.map(m => MOD_LBL[m]).join(" + "), os: $("#a-os").checked, noble: $("#a-noble").checked, big: $("#a-big").checked, cryoBx: false, op: [] });
    save(); toast("Geste ajouté");
    const d0 = new Date(date + "T12:00:00"); for (let i = 0; i < 3; i++) { const a = monday(new Date(), i), b = new Date(a); b.setDate(b.getDate() + 6); if (d0 >= a && d0 <= b) { wOff = i; S.wOff = i; } }
    $(".add-geste").open = false; renderWeek();
  };

  /* ---------------- Pull-to-refresh (tactile uniquement) ---------------- */
  if (matchMedia("(hover: none) and (pointer: coarse)").matches) {
    const ptr = $("#ptr"); let y0 = null, dy = 0;
    window.addEventListener("touchstart", e => { y0 = window.scrollY <= 0 && $("#sheet").hidden ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    window.addEventListener("touchmove", e => {
      if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0);
      const k = Math.min(1, dy / 90); ptr.style.opacity = k; ptr.style.transform = `translateY(${-40 + 60 * k}px) rotate(${dy * 3}deg)`;
    }, { passive: true });
    window.addEventListener("touchend", () => {
      if (y0 === null) return; y0 = null;
      if (dy > 90) { ptr.classList.add("spin"); haptic(20); (navigator.serviceWorker && navigator.serviceWorker.getRegistration ? navigator.serviceWorker.getRegistration().then(r => r && r.update()) : Promise.resolve()).finally(() => setTimeout(() => location.reload(), 350)); }
      else { ptr.style.opacity = 0; ptr.style.transform = "translateY(-40px)"; }
    });
  }

  /* ---------------- Service worker ---------------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js?v=6").catch(() => {});
  }

  /* ---------------- Init ---------------- */
  renderManu(); renderChips(); renderList();
  showTab(["abaques", "plan", "ect", "week"].includes(S.tab) ? S.tab : "abaques");
})();
