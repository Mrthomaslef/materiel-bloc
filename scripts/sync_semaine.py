#!/usr/bin/env python3
"""Synchronise les gestes à venir (Agenda RI Cochin → Google Sheet) vers data/semaine.{json,js}.

ANONYMISATION STRICTE : la sortie ne contient QUE la date, le créneau, le type de geste,
des indicateurs techniques (os / structure noble / volumineux) et les initiales de l'opérateur.
Aucun nom, IPP, date de naissance, téléphone ni texte libre du Sheet n'est publié.
Un contrôle final bloque l'écriture si un identifiant patient est retrouvé dans la sortie.

Usage :
  python3 scripts/sync_semaine.py            # lit le Sheet et écrit data/
  python3 scripts/sync_semaine.py --push     # + git commit & push
  python3 scripts/sync_semaine.py --from /tmp/sheet.json   # depuis un export déjà lu
"""
import argparse
import datetime as dt
import hashlib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AGENDA = Path("/Users/thomaslefevre/Documents/Agendainterventionnel")
HORIZON_DAYS = 21  # semaine en cours + 2 suivantes


def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


FUTURE = re.compile(r"\(?\b(?:avant|puis|en\s+vue\s+d['’]une?)\s+(?:une?\s+|la\s+|le\s+|les\s+|eventuelle?s?\s+|programmer\s+)*(?:cryo|rf\b|radiofr|ablation|thermo)[^)·•|]*\)?")


def detect(g, is_bx=False):
    """Même logique que bloc_checklist.js (Agenda RI) — g normalisé sans accents."""
    m = set()
    if re.search(r"\bect\b|electro[\s\-]*chimio|bleomycine", g):
        m.add("ect")
    if "cryo" in g:
        if "morton" in g:
            m.add("cryo_morton")
        elif re.search(r"cryoneurolyse|intercostal|nevrome\s+d.amputation|\bnerf\b", g):
            m.add("cryo_neuro")
        else:
            m.add("cryo")
    if re.search(r"radiofrequence|\brf\b|thermo[\s\-]*ablation|osteocool|\bocp\b", g):
        if re.search(r"osteocool|\bocp\b", g):
            m.add("osteocool")
        elif re.search(r"genicul", g):
            m.add("rf_genic")
        elif re.search(r"facettaire|rhizolyse|nevrome|\bnerf\b|rfna|cluneal|femoro[\s\-]*cutan", g):
            m.add("rf_nerf")
        else:
            m.add("rf_os")
    if re.search(r"cimento|vertebro|sacroplastie|kyphoplastie|consolidation", g):
        m.add("cimento")
    if re.search(r"vissage|\bvis\b", g):
        m.add("vissage")
    if re.search(r"alcoolisation|sclerotherapie|\bkoa\b|kyste\s+osseux", g):
        m.add("koa")
        m.discard("cimento")
    if re.search(r"test\s+anesth|bloc\s+test|bloc\s+anesth", g):
        m.add("test_anesth")
        for x in ("rf_genic", "rf_nerf", "rf_os", "cryo_neuro", "cryo_morton"):
            m.discard(x)
    if is_bx or re.search(r"biopsie|microbiopsie", g):
        pm = re.search(r"echo", g) or re.search(r"parties\s+molles|masse|fascia|paroi|nodule|graisseu|synovial|bourse|myxo|sous[\s\-]*aponevro", g)
        m.add("biopsie_pm" if pm else "biopsie_os")
    if "ponction" in g:
        m.add("ponction")
    if re.search(r"arthroscanner|arthrographie", g):
        m.add("arthro")
    if "infiltration" in g and "test_anesth" not in m:
        if re.search(r"rachis|epidural|\biap\b|articulaire\s+post|facettaire|foraminal|cervical|lombaire|interlamaire|sacro", g):
            m.add("infil_rachis")
        else:
            m.add("infil_art")
    return m


LABELS = {
    "ect": "Électrochimiothérapie", "cryo": "Cryoablation", "cryo_morton": "Cryo Morton", "cryo_neuro": "Cryoneurolyse",
    "rf_os": "RF osseuse", "rf_genic": "RF géniculés", "rf_nerf": "RF nerf", "osteocool": "OsteoCool",
    "cimento": "Cimentoplastie", "vissage": "Vissage", "koa": "Sclérothérapie", "biopsie_os": "Biopsie osseuse",
    "biopsie_pm": "Biopsie parties molles", "ponction": "Ponction", "arthro": "Arthrographie",
    "infil_rachis": "Infiltration rachis", "infil_art": "Infiltration", "test_anesth": "Test anesthésique",
}
ORDER = list(LABELS)

BONE = re.compile(r"\bos(?:seuse|seux)?\b|femur|femoral|tibia|ilion|iliaque|sacr|vertebr|\b[ctls]\d{1,2}\b|cotyle|condyle|calcan|astragale|talus|humer|cote|bassin|aileron|osteo|chondroblastome|tcg|cuboide|pied")
NOBLE = re.compile(r"plexus|nerf|sciatique|racine|epidur|moelle|peau|superficiel|sous[\s\-]*cutan|vaisseau|arter|plevre|creux\s+sus|sus[\s\-]*claviculaire|paroi|cervical|\bc\d\b|articulaire")
BIG = re.compile(r"debulking|volumineu|massive?|[4-9]\d\s*mm|\b\d{3}\s*mm|[4-9]\s*cm")


def parse_date(s):
    m = re.match(r"\s*(\d{2})/(\d{2})/(\d{4})", str(s or ""))
    return dt.date(int(m[3]), int(m[2]), int(m[1])) if m else None


def parse_time(s):
    m = re.search(r"(\d{1,2})\s*h\s*(\d{2})?", str(s or ""))
    if m:
        return f"{int(m[1]):02d}h{m[2] or '00'}"
    t = norm(s)
    if "apres-midi" in t or "apres midi" in t:
        return "PM"
    if "matin" in t:
        return "AM"
    return ""


def initials(med):
    found = re.findall(r"\(([A-Z]{2,3})\)", str(med or ""))
    return sorted(set(found))


def read_sheet(src):
    if src:
        return json.loads(Path(src).read_text())
    out = subprocess.run([sys.executable, str(AGENDA / "sync_sheet.py"), "--read"], cwd=AGENDA, capture_output=True, text=True, timeout=180)
    if out.returncode != 0:
        sys.exit(f"Lecture du Sheet impossible : {out.stderr[-500:]}")
    return json.loads(out.stdout)


def build(sheet, today):
    end = today + dt.timedelta(days=HORIZON_DAYS)
    start = today - dt.timedelta(days=today.weekday())  # lundi de la semaine en cours
    seen, gestes, secrets = set(), [], set()
    for tab, is_bx in (("actes", False), ("Biopsies", True)):
        for r in sheet.get(tab, []) or []:
            for k in ("Identité Patient", "N° Dossier / IPP", "Coordonnées / DDN"):
                v = str(r.get(k) or "").strip()
                for part in re.split(r"[\s,;/•·()]+", v):
                    if len(part) >= 4 and not part.lower().startswith(("mme", "non", "spéc")):
                        secrets.add(norm(part))
            day = parse_date(r.get("Date"))
            if not day or not (start <= day <= end):
                continue
            title = str(r.get("Type d'acte / Consultation") or "")
            if re.search(r"annul", norm(title)):
                continue
            g = FUTURE.sub(" ", norm(title))
            mods = detect(g, is_bx)
            if not mods:
                continue
            ctx = norm(" ".join(str(r.get(k) or "") for k in ("Type d'acte / Consultation", "Instructions & Remarques", "Lieu / Modalité")))
            hh = parse_time(r.get("Horaire"))
            # Dédoublonnage actes ↔ Biopsies (même jour, même heure, même famille de geste)
            fam = "bx" if mods & {"biopsie_os", "biopsie_pm"} else "/".join(sorted(mods))
            key = (day.isoformat(), hh, fam)
            if key in seen:
                continue
            seen.add(key)
            mods_sorted = [m for m in ORDER if m in mods]
            gid = hashlib.sha1(f"{day.isoformat()}|{hh}|{fam}|{r.get('_row')}|{tab}".encode()).hexdigest()[:10]
            gestes.append({
                "id": gid,
                "date": day.isoformat(),
                "heure": hh,
                "mods": mods_sorted,
                "label": " + ".join(LABELS[m] for m in mods_sorted),
                "os": bool(BONE.search(g)),
                "noble": bool(NOBLE.search(ctx)),
                "big": bool(BIG.search(ctx)),
                "cryoBx": "cryo" in mods and bool(re.search(r"prelevement\s+per[\s\-]*geste|biopsie", ctx)),
                "op": initials(r.get("Médecin en charge")),
            })
    gestes.sort(key=lambda x: (x["date"], x["heure"]))
    return gestes, secrets


def check_anonymous(payload, secrets):
    txt = norm(json.dumps(payload, ensure_ascii=False))
    if re.search(r"\b80\d{8}\b", txt):
        sys.exit("⛔ IPP détecté dans la sortie — écriture annulée.")
    if re.search(r"\b\d{2}[ .]?\d{2}[ .]?\d{2}[ .]?\d{2}[ .]?\d{2}\b", txt):
        sys.exit("⛔ Numéro de téléphone détecté — écriture annulée.")
    allowed = {norm(w) for w in " ".join(LABELS.values()).split()} | {"generated", "gestes", "label", "heure", "noble", "cryobx"}
    leaks = [s for s in secrets if s not in allowed and re.search(r"\b" + re.escape(s) + r"\b", txt)]
    if leaks:
        sys.exit(f"⛔ {len(leaks)} identifiant(s) patient retrouvé(s) dans la sortie — écriture annulée.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="src")
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    today = dt.date.today()
    sheet = read_sheet(a.src)
    gestes, secrets = build(sheet, today)
    payload = {"generated": dt.datetime.now().isoformat(timespec="minutes"), "gestes": gestes}
    check_anonymous(payload, secrets)
    (ROOT / "data").mkdir(exist_ok=True)
    js = json.dumps(payload, ensure_ascii=False, indent=1)
    (ROOT / "data/semaine.json").write_text(js + "\n")
    (ROOT / "data/semaine.js").write_text(f"window.SEMAINE_DATA = {js};\n")
    print(f"✓ {len(gestes)} gestes anonymisés ({today:%d/%m} → +{HORIZON_DAYS} j) → data/semaine.json")
    if a.push:
        subprocess.run(["git", "add", "data/semaine.json", "data/semaine.js"], cwd=ROOT, check=True)
        if subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=ROOT).returncode:
            subprocess.run(["git", "commit", "-m", f"Semaine : sync gestes {today:%d/%m/%Y}"], cwd=ROOT, check=True)
            subprocess.run(["git", "push"], cwd=ROOT, check=True)
            print("✓ Poussé sur GitHub")
        else:
            print("= Aucun changement")


if __name__ == "__main__":
    main()
