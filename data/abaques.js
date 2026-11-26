/* Abaques constructeurs — Cryoablation, Radiofréquence, Électrochimiothérapie
 * Base vérifiée le 26/11/2026 sur documents constructeurs (IFU, brochures, fiches techniques)
 * et littérature. Toute valeur absente des sources = null (jamais inventée).
 * Dimensions : [largeur (petit axe), longueur (grand axe)] en mm.
 * ⚠︎ Conditions de banc (gel 37 °C, tissu ex vivo…) : les zones in vivo sont souvent PLUS PETITES.
 */
window.ABAQUES_DATA = {
  version: "2026-11-26",
  devices: [
    /* ========================= CRYOABLATION ========================= */
    {
      id: "bsc-iceseed", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceSeed 1.5", variant: "droite / 90°", gauge: "17G", diameter_mm: 1.5,
      agent: "Argon (décongélation hélium) · tige NON isolée", protocol: "Gel 37 °C · 10 min congélation – 5 min décongélation passive – 10 min",
      zones: [{ t: "0 °C", w: 24, l: 30 }, { t: "−20 °C", w: 15, l: 20 }, { t: "−40 °C", w: 8, l: 10 }],
      spacing: "1,0 cm",
      multi: [
        { n: 2, zones: [[36, 33], [25, 23], [17, 14]] },
        { n: 3, zones: [[41, 45], [32, 34], [23, 26]] },
        { n: 4, zones: [[48, 48], [38, 38], [28, 29]] }
      ],
      notes: ["Tige non isolée : protéger la peau (gant de sérum tiède) — cibles superficielles, cryoneurolyse.", "Longueur de tige 17,5 cm."],
      cochin: "Cryoneurolyse · Morton (Cx 100 / Cx 175)", confidence: "high",
      sources: [
        { label: "BSC Cryoablation Treatment Planning PI-814202-AB (37 °C)", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/downloads/PI-814202-AB-Cryoablation-Treatment-Planning-37-FINAL-CORRECTED-PSST.pdf" },
        { label: "BSC Classic Needle Sell Sheet PI-1240404-AA", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/Classic_Needle_Sell_Sheet.pdf" }
      ]
    },
    {
      id: "bsc-icesphere", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceSphere 1.5", variant: "droite / 90° / S 90° courte 10 cm", gauge: "17G", diameter_mm: 1.5,
      agent: "Argon (décongélation hélium) · tige isolée", protocol: "Gel 37 °C · 10-5-10 min",
      zones: [{ t: "0 °C", w: 33, l: 37 }, { t: "−20 °C", w: 23, l: 29 }, { t: "−40 °C", w: 15, l: 23 }],
      spacing: "1,0 – 1,5 cm",
      multi: [
        { n: 2, zones: [[48, 41], [38, 32], [29, 22]] },
        { n: 3, zones: [[54, 50], [45, 40], [36, 31]] },
        { n: 4, zones: [[58, 59], [48, 49], [38, 41]] }
      ],
      notes: ["Glaçon sphérique.", "Écart entre documents BSC pour 3 aiguilles (Sell Sheet : 53×51 / 42×41 / 33×33)."],
      cochin: "Catalogue bloc", confidence: "high",
      sources: [
        { label: "BSC PI-814202-AB", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/downloads/PI-814202-AB-Cryoablation-Treatment-Planning-37-FINAL-CORRECTED-PSST.pdf" },
        { label: "BSC ICEfx Brochure PI-806906-AA", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/pdf-documents/PI-806906-AA%20ICEfx%20Brochure-%20FINAL.pdf" }
      ]
    },
    {
      id: "bsc-icesphere-cx", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceSphere 1.5 CX", variant: "90°", gauge: "17G", diameter_mm: 1.5,
      agent: "Argon · décongélation sans hélium (i-Thaw / FastThaw)", protocol: "Gel 37 °C · 10-5-10 min · débit argon 100 %",
      zones: [{ t: "0 °C", w: 31, l: 36 }, { t: "−20 °C", w: 22, l: 28 }, { t: "−40 °C", w: 13, l: 23 }],
      spacing: "1,0 – 1,5 cm",
      multi: [
        { n: 2, zones: [[46, 39], [36, 29], [26, 19]] },
        { n: 3, zones: [[52, 48], [43, 37], [34, 28]] },
        { n: 4, zones: [[55, 58], [45, 47], [36, 39]] }
      ],
      notes: ["Ablation du trajet (track ablation) : 1,7 mm × 14 mm."],
      cochin: "", confidence: "high",
      sources: [
        { label: "BSC CX Needle Brochure", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Brochure.pdf" },
        { label: "BSC CX Needle Treatment Planning", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Treatment_Planning.pdf" }
      ]
    },
    {
      id: "bsc-icerod", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceRod 1.5 / PLUS / i-Thaw", variant: "droite / 90°", gauge: "17G", diameter_mm: 1.5,
      agent: "Argon (PLUS : hélium ; i-Thaw : décongélation électrique)", protocol: "Gel 37 °C · 10-5-10 min",
      zones: [{ t: "0 °C", w: 35, l: 52 }, { t: "−20 °C", w: 25, l: 45 }, { t: "−40 °C", w: 16, l: 40 }],
      spacing: "1,0 – 1,5 cm",
      multi: [
        { n: 2, zones: [[49, 44], [39, 34], [29, 24]] },
        { n: 3, zones: [[59, 53], [49, 43], [39, 33]] },
        { n: 4, zones: [[60, 61], [51, 51], [40, 42]] }
      ],
      notes: ["Glaçon allongé.", "Multi-aiguilles : valeurs de la famille IceRod (fiche CX).", "Catalogue BSC : 0 °C 34 × 55 mm."],
      cochin: "Sonde de référence parties molles", confidence: "high",
      sources: [
        { label: "BSC PI-814202-AB", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/downloads/PI-814202-AB-Cryoablation-Treatment-Planning-37-FINAL-CORRECTED-PSST.pdf" },
        { label: "BSC Catalogue PI-929802-AA", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/pdf-documents/PI-929802-AA%20Cryoablation%20Product%20Catalogue-FINAL.pdf" }
      ]
    },
    {
      id: "bsc-icerod-cx", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceRod 1.5 CX", variant: "90°", gauge: "17G", diameter_mm: 1.5,
      agent: "Argon · décongélation sans hélium (i-Thaw / FastThaw)", protocol: "Gel 37 °C · 10-5-10 min · débit argon 100 %",
      zones: [{ t: "0 °C", w: 36, l: 53 }, { t: "−20 °C", w: 26, l: 45 }, { t: "−40 °C", w: 16, l: 39 }],
      spacing: "1,0 – 1,5 cm",
      multi: [
        { n: 2, zones: [[49, 44], [39, 34], [29, 24]] },
        { n: 3, zones: [[59, 53], [49, 43], [39, 33]] },
        { n: 4, zones: [[60, 61], [51, 51], [40, 42]] }
      ],
      notes: ["Ablation du trajet : 2,3 mm × 30 mm.", "PI-814202 : −40 °C = 17 × 39 mm ; 2 aiguilles 51×45 / 41×35 / 30×25."],
      cochin: "", confidence: "high",
      sources: [
        { label: "BSC CX Needle Brochure", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Brochure.pdf" },
        { label: "BSC CX Needle Treatment Planning", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Treatment_Planning.pdf" }
      ]
    },
    {
      id: "bsc-icepearl-cx", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IcePearl 2.1 CX", variant: "droite / 90° / L 23 cm", gauge: "14G", diameter_mm: 2.1,
      agent: "Argon · décongélation sans hélium", protocol: "Gel 37 °C · 10-5-10 min · débit argon 100 %",
      zones: [{ t: "0 °C", w: 36, l: 41 }, { t: "−20 °C", w: 27, l: 32 }, { t: "−40 °C", w: 18, l: 26 }],
      spacing: "1,0 – 1,5 cm",
      multi: [
        { n: 2, zones: [[51, 44], [41, 34], [32, 25]] },
        { n: 3, zones: [[60, 53], [49, 43], [40, 34]] },
        { n: 4, zones: [[61, 62], [51, 52], [41, 44]] }
      ],
      notes: ["Glaçon sphérique.", "Ablation du trajet : 2,1 mm × 13 mm."],
      cochin: "", confidence: "high",
      sources: [
        { label: "BSC CX Needle Brochure", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Brochure.pdf" },
        { label: "BSC PI-814202-AB", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/downloads/PI-814202-AB-Cryoablation-Treatment-Planning-37-FINAL-CORRECTED-PSST.pdf" }
      ]
    },
    {
      id: "bsc-iceforce-cx", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceFORCE 2.1 CX", variant: "droite / 90° / L 23 cm", gauge: "14G", diameter_mm: 2.1,
      agent: "Argon · décongélation sans hélium", protocol: "Gel 37 °C · 10-5-10 min · débit argon 100 %",
      zones: [{ t: "0 °C", w: 42, l: 57 }, { t: "−20 °C", w: 32, l: 49 }, { t: "−40 °C", w: 23, l: 42 }],
      spacing: "1,5 – 2,0 cm",
      multi: [
        { n: 2, zones: [[61, 50], [52, 40], [42, 30]] },
        { n: 3, zones: [[64, 67], [54, 56], [44, 47]] },
        { n: 4, zones: [[71, 73], [61, 62], [50, 52]] }
      ],
      notes: ["Plus grosse aiguille CX.", "Ablation du trajet : 2,5 mm × 29 mm."],
      cochin: "Grosses masses / debulking", confidence: "high",
      sources: [
        { label: "BSC CX Needle Brochure", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Brochure.pdf" },
        { label: "BSC CX Needle Treatment Planning", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/visualice/CX_Needle_Treatment_Planning.pdf" }
      ]
    },
    {
      id: "bsc-iceedge", modality: "cryo", manufacturer: "Boston Scientific", origin: "ex-Galil / BTG",
      system: "Visual-ICE · ICEfx", name: "IceEDGE 2.4", variant: "90°", gauge: "13G", diameter_mm: 2.4,
      agent: "Argon (décongélation hélium)", protocol: "Gel 37 °C · 10-5-10 min",
      zones: [{ t: "0 °C", w: 40, l: 55 }, { t: "−20 °C", w: 30, l: 48 }, { t: "−40 °C", w: 21, l: 41 }],
      spacing: "1,5 – 2,0 cm",
      multi: [
        { n: 2, zones: [[59, 50], [49, 39], [39, 28]] },
        { n: 3, zones: [[66, 66], [56, 56], [45, 48]] },
        { n: 4, zones: [[71, 73], [62, 62], [52, 53]] }
      ],
      notes: ["Gamme « Classic 2.4 » — tige 17,5 cm."],
      cochin: "", confidence: "high",
      sources: [
        { label: "BSC PI-814202-AB", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/cryoablation/downloads/PI-814202-AB-Cryoablation-Treatment-Planning-37-FINAL-CORRECTED-PSST.pdf" }
      ]
    },
    {
      id: "sie-vprobe24", modality: "cryo", manufacturer: "Siemens Healthineers", origin: "ex-Endocare / HealthTronics / Varian",
      system: "Cryocare CS", name: "V-Probe 2.4", variant: "glace variable (curseur 1,5 → 5 cm)", gauge: "≈13G", diameter_mm: 2.4,
      agent: "Argon (décongélation hélium)", protocol: "Modèle tissulaire 32 °C · 10-5-10 min · réglage 3 cm (étude, pas abaque constructeur)",
      zones: [{ t: "≈ −2 °C (bord du glaçon)", w: 43, l: null }, { t: "−20 °C", w: 26, l: null }, { t: "−40 °C", w: 19, l: null }],
      spacing: null, multi: null,
      notes: [
        "Le curseur fixe la LONGUEUR de l'isotherme −40 °C : 1,5 / 2,5 / 3 / 4 / 5 cm.",
        "Réglage 4 cm : −20 °C Ø 26 mm, −40 °C Ø 18 mm, glaçon Ø 46 mm.",
        "Seuls les diamètres sont publiés ; l'abaque Siemens est graphique, sans chiffres. Étude financée par Endocare."
      ],
      cochin: "Catalogue bloc (os)", confidence: "medium",
      sources: [
        { label: "Baust et al. Technol Cancer Res Treat 2017 (PMC5762047)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5762047/" },
        { label: "Siemens Healthineers — série de cas V-PROBE", url: "https://marketing.webassets.siemens-healthineers.com/07f5dcc1237accb6/cba1a41119e8/siemens-healthineers-interventional-oncology-case-study-cryoablation-v-probe.pdf" }
      ]
    },
    {
      id: "sie-vprobe38", modality: "cryo", manufacturer: "Siemens Healthineers", origin: "ex-Endocare / Varian",
      system: "Cryocare CS / Cryocare Pro", name: "V-Probe 3.8 · Cryocare 1.7 / 2.4 / 3.8 · PerCryo", variant: "droites / angle droit", gauge: "1,7 mm ≈16G · 2,4 mm ≈13G · 3,8 mm ≈9G", diameter_mm: null,
      agent: "Argon (décongélation hélium)", protocol: null,
      zones: [], spacing: null, multi: null,
      notes: ["Aucune abaque chiffrée publique : IFU sonde (PL35-0121) à demander au représentant Siemens.", "Ne pas extrapoler les valeurs de la V-Probe 2.4."],
      cochin: "Catalogue bloc (V-Probe 3.8)", confidence: "low",
      sources: [{ label: "Interventional News — lancement V-Probe", url: "https://interventionalnews.com/endocare-launches-right-angle-v-probe-variable-ice-cryoprobe/" }]
    },
    {
      id: "icecure-prosense", modality: "cryo", manufacturer: "IceCure Medical", origin: "ex-IceSense3",
      system: "ProSense", name: "Cryosonde ProSense 10G elliptique", variant: "10G (3,4 mm) / 13G (2,4 mm), sphérique ou elliptique", gauge: "10G / 13G", diameter_mm: 3.4,
      agent: "Azote liquide (circuit fermé, cœur jusqu'à −170 °C)", protocol: "Sein in vivo · 9 min congélation – 8 min décongélation – 9 min (ICE3)",
      zones: [{ t: "Glaçon (écho)", w: 37, l: 47 }],
      spacing: null, multi: null,
      notes: ["Glaçon mesuré en échographie in vivo après la 2e congélation (36,9 ± 5,1 × 46,9 ± 6,8 mm).", "Banc 510(k) : glaçon ≥ 40 mm avec 1 sonde.", "Isothermes −20 / −40 °C non publiées."],
      cochin: "", confidence: "medium",
      sources: [
        { label: "FDA De Novo DEN220077", url: "https://fda.innolitics.com/device/DEN220077" },
        { label: "FDA 510(k) K183213", url: "https://fda.innolitics.com/device/K183213" }
      ]
    },

    /* ========================= RADIOFRÉQUENCE — TUMEURS ========================= */
    {
      id: "mdt-cooltip-07", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series", name: "Cool-tip 0,7 cm (RFA1507 / ACT1507)", variant: "≈ 15 cm", gauge: "17G", active_mm: 7,
      agent: "Monopolaire refroidie · contrôle par impédance · 200 W max", protocol: null,
      zones: [], spacing: null, multi: null,
      notes: ["Probablement la « 7-150 / 7-140 » du catalogue Cochin (pointe 7 mm, longueur 14,4 cm).", "Aucune zone constructeur publiée pour 7 mm.", "Ostéome ostéoïde Cochin : 6 min à 90 °C (cf. fiche OO)."],
      cochin: "Ostéome ostéoïde (7-150)", confidence: "medium",
      sources: [{ label: "Covidien E Series — catalogue 2012", url: "http://docs.exhausmed.com/DOCS/COVIDIEN/2012/Catalogues/doc264404.PDF" }]
    },
    {
      id: "mdt-cooltip-10", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series", name: "Cool-tip 1 cm (RFA1510)", variant: "15 cm", gauge: "17G", active_mm: 10,
      agent: "Monopolaire refroidie · contrôle par impédance", protocol: null,
      zones: [], spacing: null, multi: null,
      notes: ["Probablement la « 10-150 » Cochin.", "Aucune zone constructeur publiée pour 1 cm."],
      cochin: "10-150", confidence: "medium",
      sources: [{ label: "Covidien E Series — catalogue", url: "http://docs.exhausmed.com/DOCS/COVIDIEN/2012/Catalogues/doc264404.PDF" }]
    },
    {
      id: "mdt-cooltip-20", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series", name: "Cool-tip 2 cm (RFA1020 / 1520 / 2020)", variant: "10 / 15 / 20 cm", gauge: "17G", active_mm: 20,
      agent: "Monopolaire refroidie · contrôle par impédance", protocol: "Ex vivo (organe non précisé) — « jusqu'à »",
      zones: [{ t: "Zone", w: 23, l: 26 }], spacing: null, multi: null,
      notes: ["Probablement la « 20-150 » Cochin (RFA1520)."],
      cochin: "20-150", confidence: "medium",
      sources: [{ label: "Endovascular Today — device guide", url: "https://evtoday.com/device-guide/us/ablation-devices" }]
    },
    {
      id: "mdt-cooltip-30", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series", name: "Cool-tip 3 cm (RFA1030 → 2530)", variant: "10 / 15 / 20 / 25 cm", gauge: "17G", active_mm: 30,
      agent: "Monopolaire refroidie · contrôle par impédance", protocol: "Ex vivo — « jusqu'à » · 12 min standard",
      zones: [{ t: "Zone (ex vivo)", w: 31, l: 37 }, { t: "Foie porcin in vivo 12 min", w: 18, l: 36 }], spacing: null, multi: null,
      notes: ["In vivo porcin 12 min : 16–20 × 36 mm (16 min : 17–22 × 36).", "Prolonger au-delà de 12 min n'apporte presque rien."],
      cochin: "", confidence: "high",
      sources: [
        { label: "Endovascular Today", url: "https://evtoday.com/device-guide/us/ablation-devices" },
        { label: "RF multi-électrodes, porc in vivo (PMC4287407)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287407/" }
      ]
    },
    {
      id: "mdt-cooltip-cluster", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series", name: "Cool-tip Cluster 3 × 2,5 cm (RFAC)", variant: "3 aiguilles à 5 mm · 10 / 15 / 20 cm", gauge: "3 × 17G", active_mm: 25,
      agent: "Monopolaire refroidie · impédance", protocol: "Ex vivo « jusqu'à » · 12 min",
      zones: [{ t: "Zone (ex vivo)", w: 42, l: 45 }, { t: "Foie porcin in vivo 12 min", w: 25, l: 38 }], spacing: null, multi: null,
      notes: ["In vivo porcin 12 min : 21–29 × 38 mm."],
      cochin: "", confidence: "high",
      sources: [{ label: "Endovascular Today", url: "https://evtoday.com/device-guide/us/ablation-devices" }, { label: "PMC4287407", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287407/" }]
    },
    {
      id: "mdt-cooltip-multi3", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series + switching", name: "Kit multiple 3 × 3 cm (RFA15303)", variant: "aussi kit de 2 (RFA15302)", gauge: "3 × 17G", active_mm: 30,
      agent: "Monopolaire commutée (switching)", protocol: "Ex vivo « jusqu'à »",
      zones: [{ t: "Zone (ex vivo)", w: 52, l: 55 }], spacing: null, multi: null,
      notes: ["Prototype in vivo porcin (3 × 3 cm à 2 cm, 12 min) : 28–42 × 34 mm."],
      cochin: "", confidence: "medium",
      sources: [{ label: "Endovascular Today", url: "https://evtoday.com/device-guide/us/ablation-devices" }]
    },
    {
      id: "mdt-cooltip-multi4", modality: "rf", family: "tumeur", manufacturer: "Covidien (Medtronic)", origin: "Cool-tip",
      system: "Cool-tip E Series + switching", name: "Kit multiple 3 × 4 cm (RFA15403)", variant: "", gauge: "3 × 17G", active_mm: 40,
      agent: "Monopolaire commutée", protocol: "Ex vivo « jusqu'à »",
      zones: [{ t: "Zone (ex vivo)", w: 65, l: 67 }], spacing: null, multi: null, notes: [],
      cochin: "", confidence: "medium",
      sources: [{ label: "Endovascular Today", url: "https://evtoday.com/device-guide/us/ablation-devices" }]
    },
    ...[20, 30, 35, 40, 50].map(d => ({
      id: "bsc-leveen-" + d, modality: "rf", family: "tumeur", manufacturer: "Boston Scientific", origin: "",
      system: "RF 3000 (200 W, 460 kHz)", name: `LeVeen ${(d / 10).toLocaleString("fr-FR")} cm`,
      variant: d === 20 ? "Standard / SuperSlim 17G" : d === 30 ? "Standard / SuperSlim 17G / CoAccess" : d === 35 || d === 40 ? "Standard / CoAccess" : "Standard",
      gauge: d === 50 ? "13G" : "14G (13–15G)", active_mm: d,
      agent: "Monopolaire non refroidie · fin = roll-off d'impédance", protocol: "Minuteur par défaut 15 min · roll-off puis 2e roll-off à ≈ 70 % de la puissance max",
      zones: [{ t: "Diamètre annoncé", w: d, l: d }], spacing: null, multi: null,
      notes: [
        "Zone annoncée = diamètre du parapluie déployé (sphère).",
        d === 35 ? "Protocole publié : départ 50 W, +10 W/min jusqu'à 90 W → roll-off ; pause 20–30 s ; reprise à 70 W → 2e roll-off (Curley 1999)." : "Puissance de départ propre à chaque taille : notice électrode (non publique).",
        d === 50 ? "BfArM 2005 : algorithme modifié pour le 5 cm + surveillance des plaques (brûlures)." : ""
      ].filter(Boolean),
      cochin: "", confidence: "medium",
      sources: [
        { label: "BSC — brochure RFA Europe", url: "https://www.bostonscientific.com/content/dam/bostonscientific/pi/portfolio-group/ablation/eu-ablation-rfa/pi-radiofrequency-ablation-brochure.pdf" },
        { label: "Endovascular Today", url: "https://evtoday.com/device-guide/us/ablation-devices" }
      ]
    })),
    {
      id: "bsc-soloist", modality: "rf", family: "tumeur", manufacturer: "Boston Scientific", origin: "",
      system: "RF 3000", name: "Soloist (aiguille droite)", variant: "18 cm", gauge: "16,5G", active_mm: null,
      agent: "Monopolaire · roll-off", protocol: null,
      zones: [{ t: "Zone annoncée", w: 10, l: 15 }], spacing: null, multi: null, notes: [],
      cochin: "", confidence: "high",
      sources: [{ label: "BSC RF 3000 — brochure", url: "http://hailonginterco.com/vnt_upload/product/11_2014/RF3000_Brochure_English.pdf" }]
    },
    ...[30, 40, 50].map(d => ({
      id: "ad-starburst-xl-" + d, modality: "rf", family: "tumeur", manufacturer: "AngioDynamics", origin: "RITA",
      system: "RITA 1500X (250 W)", name: `StarBurst XL — déploiement ${d / 10} cm`, variant: "10 / 15 / 25 cm · Semi-Flex 25 cm", gauge: "14G", active_mm: d,
      agent: "Monopolaire · contrôle en température (5 thermocouples)", protocol: "Cible 105 °C",
      zones: [{ t: "Sphère annoncée", w: d, l: d }], spacing: null, multi: null,
      notes: ["Volumes annoncés : 3 cm = 14,1 cm³ · 4 cm = 33,5 cm³ · 5 cm = 65,5 cm³.", `Pointe de la canule à ${d === 50 ? "1,5" : "1,0"} cm du centre de l'ablation.`],
      cochin: "", confidence: "high",
      sources: [{ label: "Fiche StarBurst XL", url: "https://www.balmermedical.ch/images/prod-oncology/radiofrequency-tissue-ablation/pdf/Accessories/Starburst-XL_v.EN.pdf" }]
    })),
    {
      id: "ad-talon", modality: "rf", family: "tumeur", manufacturer: "AngioDynamics", origin: "RITA",
      system: "RITA 1500X + pompe IntelliFlow", name: "StarBurst Talon (perfusée)", variant: "15 / 25 cm · Semi-Flex", gauge: "14G", active_mm: null,
      agent: "Monopolaire · température · perfusion saline", protocol: "Paliers : 2 cm (0 min) → 3 cm (5 min) → 4 cm (9 min)",
      zones: [{ t: "Bras déployés 4 cm, 9 min", w: 40, l: 40 }, { t: "3 cm, 5 min", w: 30, l: 35 }, { t: "2 cm, 0 min", w: 20, l: 30 }, { t: "Bras rentrés", w: 10, l: 27.5 }],
      spacing: null, multi: null, notes: ["4 cm en ≈ 11 min au total."],
      cochin: "", confidence: "high",
      sources: [{ label: "Fiche StarBurst Talon", url: "http://www.balmermedical.ch/images/prod-oncology/radiofrequency-tissue-ablation/pdf/Accessories/Starburst-Talon_v.EN.pdf" }]
    },
    {
      id: "ad-xli", modality: "rf", family: "tumeur", manufacturer: "AngioDynamics", origin: "RITA",
      system: "RITA 1500X + IntelliFlow", name: "StarBurst Xli-enhanced (jusqu'à 7 cm)", variant: "7 bras, déploiement 2 → 7 cm", gauge: "14–15G (sources discordantes)", active_mm: 70,
      agent: "Monopolaire · température · perfusée", protocol: "Mode Xli-enhanced : 105 °C · 5 cm ≈ 10 min",
      zones: [{ t: "Sphère max annoncée", w: 70, l: 70 }], spacing: null, multi: null,
      notes: ["Abaque temps/palier officielle non publique."],
      cochin: "", confidence: "medium",
      sources: [{ label: "Série CHC Xli (PMC3553293)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3553293/" }]
    },
    {
      id: "oly-celon", modality: "rf", family: "tumeur", manufacturer: "Olympus", origin: "Celon",
      system: "CelonLab POWER (250 W) + Aquaflow III", name: "CelonProSurge T20 / T30 / T40 (bipolaire)", variant: "tiges 100 / 150 / 200 mm", gauge: "15G (1,8 mm)", active_mm: null,
      agent: "Bipolaire (2 pôles sur la même tige), refroidie · multipolaire 2 à 6 applicateurs", protocol: "Thyroïde : T20 25 W · T30 35 W · T40 45 W · multipolaire ≈ 1 W/mm/applicateur",
      zones: [], spacing: null, multi: null,
      notes: ["Code = longueur de tige − longueur active (mm).", "Aucune abaque de taille de zone publiée."],
      cochin: "", confidence: "medium",
      sources: [{ label: "Olympus CELON — guide thyroïde", url: "https://www.olympus.rs/medical/rmt/media/Content/Content-MSD/Images/SCP-Pages/Vein-Treatment/RADIOFREQUENCY-ABLATION-OF-THYROID-NODULES_CELON-Power-Procedure-Guide_EN_18037.pdf" }]
    },
    {
      id: "starmed-viva-18", modality: "rf", family: "tumeur", manufacturer: "STARmed", origin: "",
      system: "VIVA combo RF", name: "Star RFA 18G — pointe 10 mm", variant: "4 / 5 / 7 / 10 mm · 7 / 10 cm", gauge: "18G", active_mm: 10,
      agent: "Monopolaire refroidie", protocol: "Ex vivo : 4 mm 5 W 20 s · 5 mm 20 W 7 s · 7 mm 30 W 15 s · 10 mm 50 W 20 s",
      zones: [{ t: "10 mm", w: 9.2, l: 12.3 }, { t: "7 mm", w: 8.4, l: 10.7 }, { t: "5 mm", w: 5.5, l: 7.9 }, { t: "4 mm", w: 5.2, l: 5.3 }],
      spacing: null, multi: null, notes: ["Pointes pour thyroïde / petites lésions.", "19G : 10 mm 7,5 × 11,0 · 7 mm 4,5 × 8,8 · 5 mm 3,8 × 7,2 · 4 mm 4,8 × 4,7."],
      cochin: "", confidence: "medium",
      sources: [{ label: "Endovascular Today", url: "https://evtoday.com/device-guide/us/ablation-devices" }]
    },

    /* ========================= RADIOFRÉQUENCE — OS ========================= */
    ...[[7, 10, 11, "6 min 30"], [10, 13, 17, "7 min 30"], [15, 18, 23, "11 min 30"], [20, 21, 29, "15 min"]].map(([a, w, l, t]) => ({
      id: "mdt-osteocool-" + a, modality: "rf", family: "os", manufacturer: "Medtronic", origin: "",
      system: "OsteoCool (générateur OC01 + pompe OC02)", name: `OsteoCool ${a} mm`, variant: `OCP1${String(a).padStart(2, "0")} simple / OCP2${String(a).padStart(2, "0")} double`, gauge: "17G", active_mm: a,
      agent: "Bipolaire coaxiale refroidie · contrôle en température", protocol: `Cible 70 °C à la pointe · montée 10 °C/min · ≤ 20 W/sonde · durée par défaut ${t}`,
      zones: [{ t: "Zone (os, vertèbre)", w, l }], spacing: null, multi: null,
      notes: [
        "Brochure : « " + l + " × " + w + " mm » (axe non précisé) — conditions de test non indiquées.",
        "Kits d'accès 13G, 10G ou 8G (OsteoCool 2.0 : kit 10G os dur).",
        a === 20 ? "Masterclass : prendre la plus grande électrode qui rentre ; ablations réelles souvent plus petites." : "",
        "Contre-indiqué au rachis cervical et chez les porteurs de pacemaker ou d'implant électronique."
      ].filter(Boolean),
      cochin: a === 10 || a === 20 ? "OCP " + a + " mm au catalogue" : "", confidence: "high",
      sources: [
        { label: "Medtronic OsteoCool — brochure HCP UC201802590aEE", url: "https://www.lindaremedical.co.uk/wp-content/uploads/2023/10/osteocool-ablation-hcp-brochure.pdf" },
        { label: "Medtronic OsteoCool 2.0", url: "https://www.medtronic.com/en-us/healthcare-professionals/products/surgical-energy/ablation/radiofrequency-ablation/systems/osteocool-2-0-bone-tumor-ablation-system.html" }
      ]
    })),
    {
      id: "merit-spinestar-510", modality: "rf", family: "os", manufacturer: "Merit Medical", origin: "ex-DFINE",
      system: "STAR · générateur MetaSTAR", name: "SpineSTAR 5|10 (articulée)", variant: "thermocouples à 5 et 10 mm du centre", gauge: null, active_mm: null,
      agent: "Bipolaire · pointe articulée jusqu'à 90°", protocol: "3 / 5 / 7,5 / 10 W · arrêt auto quand le thermocouple proximal (10 mm) atteint 50 °C",
      zones: [{ t: "Zone max (TC 10 mm à 50 °C)", w: 15, l: 20 }, { t: "Arrêt au TC distal 5 mm", w: 7, l: 15 }], spacing: null, multi: null,
      notes: ["Ellipsoïde 20 × 15 × 15 mm (courbes constructeur, Tomasian 2018).", "Petit nidus proche du canal : arrêt sur le TC 5 mm (≈ 15 × 7 × 7 mm).", "Introducteur 10G dans la série publiée."],
      cochin: "", confidence: "high",
      sources: [{ label: "Merit STAR", url: "https://www.merit.com/?p=52186" }, { label: "Tomasian & Jennings AJNR 2018 (PMC7655417)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7655417/" }]
    },
    {
      id: "merit-spinestar-1015", modality: "rf", family: "os", manufacturer: "Merit Medical", origin: "ex-DFINE",
      system: "STAR · MetaSTAR", name: "SpineSTAR 10|15 (articulée)", variant: "thermocouples à 10 et 15 mm", gauge: null, active_mm: null,
      agent: "Bipolaire articulée", protocol: "Arrêt quand le TC proximal (15 mm) atteint 50 °C · puissance et durée non publiées",
      zones: [{ t: "Zone max annoncée", w: 20, l: 30 }], spacing: null, multi: null, notes: [],
      cochin: "", confidence: "high",
      sources: [{ label: "Merit STAR", url: "https://www.merit.com/?p=52186" }]
    },
    {
      id: "oo-rosenthal", modality: "rf", family: "os", manufacturer: "Référence (protocole)", origin: "Rosenthal / MGH",
      system: "Générateur RF monopolaire conventionnel", name: "Ostéome ostéoïde — pointe active 1 cm", variant: "coaxial dans le trajet de forage", gauge: null, active_mm: 10,
      agent: "Monopolaire non refroidie", protocol: "90 °C · 6 min (Radiology 2003) · 4 min dans les 1res séries",
      zones: [{ t: "Nécrose (sphère ≈ 1 cm)", w: 10, l: 10 }], spacing: null, multi: null,
      notes: ["1 position si nidus ≤ 10 mm, positions chevauchantes au-delà.", "2003 : 263 patients, 89 % de succès clinique.", "Cochin : 6 min à 90 °C — hydrodissection au G5 % uniquement (ou CO₂)."],
      cochin: "Protocole OO Cochin", confidence: "high",
      sources: [{ label: "Rosenthal Radiology 1995 (PMID 7480692)", url: "https://pubmed.ncbi.nlm.nih.gov/7480692/" }, { label: "Rosenthal Radiology 2003 (PMID 12944597)", url: "https://pubmed.ncbi.nlm.nih.gov/12944597/" }]
    },

    /* ========================= RADIOFRÉQUENCE — NERFS ========================= */
    {
      id: "avanos-coolief-4", modality: "rf", family: "neuro", manufacturer: "Avanos", origin: "ex-Halyard / Kimberly-Clark",
      system: "COOLIEF (PMG-115-TD)", name: "COOLIEF sonde refroidie 4 mm", variant: "CRK-17-100-4", gauge: "17G", active_mm: 4,
      agent: "Monopolaire refroidie", protocol: "60 °C · 150 s (2 min 30) en pratique",
      zones: [{ t: "Lésion sphérique (IFU)", w: 10, l: 12 }], spacing: null, multi: null,
      notes: ["La lésion se projette en avant de la pointe.", "Ex vivo (Cedeño 2017) : 11,2 × 10,7 mm, 595 mm³.", "Sonde 5,5 mm : 12 mm sphérique · 2 mm : 4–6 mm."],
      cochin: "", confidence: "medium",
      sources: [{ label: "Halyard COOLIEF IFU (ManualsLib)", url: "https://www.manualslib.de/manual/536898/Halyard-Coolief.html?page=5" }, { label: "Cedeño Pain Physician 2017", url: "https://painphysicianjournal.com/current/pdf?article=NDYyMA%3D%3D&journal=107" }]
    },
    {
      id: "stryker-venom-20", modality: "rf", family: "neuro", manufacturer: "Stryker", origin: "",
      system: "MultiGen", name: "Venom 20G — électrode protrusive 10 mm", variant: "18G : 6,9 × 11,7 mm", gauge: "20G", active_mm: 10,
      agent: "Monopolaire, électrode en V", protocol: "80 °C · 90 s",
      zones: [{ t: "90 s", w: 5.9, l: 11.6 }, { t: "150 s", w: 6.3, l: 12.1 }], spacing: null, multi: null,
      notes: ["Blanc de poulet ex vivo (étude indépendante, pas d'abaque constructeur).", "Géniculés Cochin : 90 s × 80 °C par cible (NGSL, NGSM, NGIM)."],
      cochin: "RF géniculés (Venom 20G)", confidence: "high",
      sources: [{ label: "Cedeño Pain Physician 2017;20:E915-22", url: "https://painphysicianjournal.com/current/pdf?article=NDYyMA%3D%3D&journal=107" }]
    },
    {
      id: "abbott-nt2000-18", modality: "rf", family: "neuro", manufacturer: "Abbott", origin: "NeuroTherm / St. Jude",
      system: "NT2000iX", name: "Canule 18G — pointe 10 mm", variant: "pointe 5 mm : 4,8 × 6,3 mm", gauge: "18G", active_mm: 10,
      agent: "Monopolaire", protocol: "80 °C · 60 s (défaut) / 120 s",
      zones: [{ t: "60 s", w: 6.0, l: 11.6 }, { t: "120 s", w: 6.9, l: 12.6 }], spacing: null, multi: null,
      notes: ["Isotherme 60 °C, poulet non perfusé : l'IFU précise que les lésions cliniques sont probablement plus petites.", "90 °C 120 s : 8,2 × 12,5 mm."],
      cochin: "", confidence: "high",
      sources: [{ label: "NT2000iX IFU (2018), tables p.67-69", url: "https://cdn.shopify.com/s/files/1/1046/1086/files/NeuroTherm-NT2000iX-Radiofrequency-Generator-Instructions-for-Use.pdf" }]
    },
    {
      id: "abbott-nt2000-20", modality: "rf", family: "neuro", manufacturer: "Abbott", origin: "NeuroTherm",
      system: "NT2000iX", name: "Canule 20G — pointe 10 mm", variant: "pointe 5 mm : 4,2 × 5,8 mm · 22G 10 mm : 3,7 × 9,8 mm", gauge: "20G", active_mm: 10,
      agent: "Monopolaire", protocol: "80 °C · 60 s / 120 s",
      zones: [{ t: "60 s", w: 4.6, l: 11.2 }, { t: "120 s", w: 5.6, l: 11.2 }], spacing: null, multi: null,
      notes: ["90 °C 120 s : 6,3 × 11,6 mm."],
      cochin: "", confidence: "high",
      sources: [{ label: "NT2000iX IFU", url: "https://cdn.shopify.com/s/files/1/1046/1086/files/NeuroTherm-NT2000iX-Radiofrequency-Generator-Instructions-for-Use.pdf" }]
    },
    {
      id: "generic-rf-16", modality: "rf", family: "neuro", manufacturer: "Halyard / Kimberly-Clark", origin: "",
      system: "PMG-115-TD", name: "Canule standard 16G — pointe 10 mm", variant: "18G : 5,9 × 10,8 · 20G : 5,3 × 11,0", gauge: "16G", active_mm: 10,
      agent: "Monopolaire conventionnelle", protocol: "80 °C · 90 s",
      zones: [{ t: "90 s", w: 7.4, l: 12.9 }], spacing: null, multi: null,
      notes: ["Poulet ex vivo, 360 mm³.", "Cosman G4 (BSC) : pas de table chiffrée ; 22G → 16G élargit de 3–4 mm."],
      cochin: "", confidence: "high",
      sources: [{ label: "Cedeño Pain Physician 2017", url: "https://painphysicianjournal.com/current/pdf?article=NDYyMA%3D%3D&journal=107" }]
    }
  ],

  /* ========================= ÉLECTROCHIMIOTHÉRAPIE ========================= */
  ect: {
    generators: [
      { name: "Cliniporator VITAE (VGP02)", manufacturer: "IGEA (Carpi, Italie)", ce: "MDR classe IIb", cochin: true,
        lines: [
          "Section PRESET : 400 / 730 / 960 V · 100 µs · 5 kHz · 8 impulsions (hexagonale : 24 groupes de 4, inversion de polarité) · reconnaissance RFID.",
          "Section CUSTOM (aiguilles VGD) : 500–3000 V · 100 µs · 1 kHz · 2 × 4 impulsions par paire, inversion de polarité · 50 A max · 6 sorties.",
          "Synchronisation ECG optionnelle (Norav 1200T, onde R) · planification Ulysses (TDM)."
        ],
        sources: [{ label: "IGEA — fiche technique VITAE Rev 1.2", url: "https://www.igeamedical.com/design/igea/pdf/elettrochemioterapia/prodotti/cliniporator-vitae/MOD_VGP02ts_Technical_Data_Sheet_Rev.1.2_EN.pdf" }] },
      { name: "ePORE", manufacturer: "Mirai Medical (Galway, Irlande)", ce: "CE ECT et électroporation calcique", cochin: false,
        lines: ["Impulsions biphasiques haute fréquence 250 kHz (moins de contractions).", "Électrodes CUTIS (peau ≤ 20 mm) et EndoVE (endoscopique). Pas adapté à l'os."],
        sources: [{ label: "Mirai Medical — brochure CUTIS", url: "https://www.duomed.com/sites/default/files/2022-08/Mirai%20Medical%20-%20CUTIS.pdf" }] },
      { name: "SENNEX", manufacturer: "BionMed Technologies (Allemagne)", ce: "CE ECT cutanée / sous-cutanée", cochin: false,
        lines: ["Spécifications non publiées. Non adapté aux lésions profondes ou osseuses."],
        sources: [{ label: "Miklavčič et al. Radiol Oncol 2026", url: "https://reference-global.com/article/10.2478/raon-2026-0040?tab=article" }] }
    ],
    electrodes: [
      { ref: "VGD (aiguilles à géométrie variable)", type: "Aiguilles isolées indépendantes — section CUSTOM", gauge: "Ø 0,8 / 1,2 / 1,8 mm (≈ 21G / 17G / 15G)", length: "120 / 160 / 200 / 240 mm", active: "10 / 20 / 30 / 40 mm", geometry: "2 à 6 aiguilles parallèles (T = trocart, C = Chiba)", voltage: "1000 V/cm × distance entre chaque paire (500–3000 V)", spacing: "≤ 30 mm (limite 3000 V) · médiane clinique 21 mm", use: "Tumeurs profondes, parties molles, OS (trocart 1,8 mm pour forer)", cochin: true, confidence: "high" },
      { ref: "EBPS os B-VS / B-VD", type: "Aiguille bipolaire OS + introducteur coaxial", gauge: "2,1 mm", length: "jusqu'à 200 mm", active: "13 (symétrique) / 20 (asymétrique) mm", geometry: "Bipolaire sur une seule aiguille (VD = paire)", voltage: "non publié", spacing: "—", use: "Os (vertèbres)", cochin: false, confidence: "high" },
      { ref: "EBPS parties molles B-TS / B-TD", type: "Aiguille bipolaire", gauge: "1,4 mm", length: "jusqu'à 160 mm", active: "13 / 20 mm", geometry: "Bipolaire", voltage: "non publié", spacing: "—", use: "Parties molles", cochin: false, confidence: "high" },
      { ref: "N-10/20/30-4B (linéaire)", type: "Aiguilles fixes — PRESET", gauge: "0,7 mm", length: "10 / 20 / 30 mm", active: "—", geometry: "2 rangées parallèles", voltage: "400 V (≈ 1000 V/cm)", spacing: "4 mm entre rangées", use: "Tumeurs < 3 cm, visage, AL", cochin: false, confidence: "high" },
      { ref: "N-10/20/30-HG (hexagonale)", type: "Aiguilles fixes — PRESET", gauge: "0,7 mm", length: "10 / 20 / 30 mm", active: "—", geometry: "7 aiguilles (hexagone + centre)", voltage: "730 V", spacing: "diagonale 16 mm", use: "Surfaces plus larges · AG uniquement (SOP)", cochin: false, confidence: "high" },
      { ref: "P-30-8B (plaques)", type: "Plaques — PRESET", gauge: "—", length: "30 mm", active: "—", geometry: "2 plaques parallèles", voltage: "960 V", spacing: "8 mm", use: "Petites tumeurs superficielles / exophytiques", cochin: false, confidence: "high" },
      { ref: "EPSA H-30-ST / H-40-IN / L-30-ST / L-40-IN", type: "Aiguilles réglables (pas de 5 mm)", gauge: "0,7 mm", length: "30 ou 40 mm max", active: "30 (standard) / 20 (isolées)", geometry: "Hexagonale (H) ou linéaire (L)", voltage: "730 V (H) / 400 V (L), supposé identique aux fixes", spacing: "comme les fixes", use: "Jusqu'à 3–4 cm de profondeur", cochin: false, confidence: "medium" },
      { ref: "F-15-NO / F-10-NL / F-20-NL (finger)", type: "Électrode « doigt »", gauge: "—", length: "10–20 mm", active: "—", geometry: "3 × 2 linéaire", voltage: "400 V (preset linéaire)", spacing: "4 mm", use: "Muqueuses, cavité buccale", cochin: false, confidence: "medium" }
    ],
    bleo: {
      doseIV: 15000, cap: 30000, lifetimeMax: 400000,
      lines: [
        "IV : 15 000 UI/m² en 2 à 5 min, plafonnée à 30 000 UI (2,0 m²).",
        "Dose réduite (sujet âgé, clairance basse) : selon le protocole local ; 10 000 UI/m² dans des séries > 65 ans (pas une règle SOP).",
        "Voie IV si créatinine < 150 µmol/L ; sinon dose réduite ou voie intratumorale.",
        "Fenêtre : impulsions de 8 à 40 min après la FIN de l'injection (SOP 2018 ; l'ancienne limite était 28 min).",
        "Intratumoral (1000 UI/mL) : < 0,5 cm³ → 1000 UI/cm³ · 0,5–1 cm³ → 500 UI/cm³ · > 1 cm³ → 250 UI/cm³.",
        "Dose cumulée max 400 000 UI · retraitement ≥ 4 semaines · arrêt si la DLCO baisse de > 25 %.",
        "FiO₂ ≤ 30 % avant la bléomycine puis O₂ ≤ 2 L/min. Anticoagulants : pas une contre-indication (gérer comme une chirurgie).",
        "Unités : 1 U (USA) = 1000 UI ≈ 0,56–0,66 mg. Vérifier l'étiquetage du flacon fourni par la pharmacie."
      ],
      sources: [
        { label: "Gehl et al. SOP ECT, Acta Oncol 2018 (PDF)", url: "https://www.electroporation.net/wp-content/uploads/2018/05/SOP_ECT_2018.pdf" },
        { label: "DOI 10.1080/0284186X.2018.1454602", url: "https://doi.org/10.1080/0284186X.2018.1454602" }
      ]
    },
    bone: {
      lines: [
        "Bianchi 2016 (phase II) : aiguilles isolées de 20 cm, partie active 3–4 cm, forées dans l'os SAIN autour de la métastase ; 6 à 8 aiguilles ; 1000 V/cm par paire, champ local cible > 350 V/cm.",
        "Campanacci 2022 : trocarts 1,8 mm de 12 à 20 cm, partie active 30 ou 40 mm ; parties actives DANS la lésion et parallèles ; voie transpédiculaire au rachis ; partie active sous la peau (risque de nécrose cutanée).",
        "Écart : pas de maximum formel pour l'os ; en pratique ≤ 30 mm (3000 V / 1000 V·cm⁻¹).",
        "Risque de fracture après des passages répétés (corticale fragilisée)."
      ],
      sources: [
        { label: "Bianchi World J Surg 2016 (PMC5104781)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5104781/" },
        { label: "Campanacci Curr Oncol 2022 (PMC8947745)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8947745/" },
        { label: "Deschamps Eur Radiol Exp 2025 (PMC12411335)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12411335/" }
      ]
    }
  }
};
