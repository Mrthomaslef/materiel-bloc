<img src="assets/icon.svg" width="64" height="64" alt="">

# Matériel Bloc RI — Abaques Cryo · RF · ECT

PWA hors-ligne de la Radiologie B (Hôpital Cochin) :

- **Abaques** de tous les constructeurs : cryoablation (Boston Scientific, Siemens/Endocare, IceCure), radiofréquence tumeurs (Medtronic Cool-tip, BSC LeVeen, AngioDynamics RITA, Olympus Celon, STARmed), os (OsteoCool, Merit STAR, protocole OO) et nerfs (COOLIEF, Venom, NT2000iX). Dessin à l'échelle, multi-aiguilles, sources et niveau de confiance.
- **Planifier** : quelle sonde / combien d'aiguilles pour couvrir lésion + marge.
- **ECT** : minuteur de fenêtre bléomycine (8–40 min), dose IV (SC Mosteller), tension VGD (1000 V/cm × d), électrodes IGEA, SOP 2018, ECT osseuse.
- **Semaine** : matériel nécessaire pour la semaine suivante, d'après l'Agenda RI (anonymisé), avec stock, manques et liste de commande.

## Synchroniser les gestes

```bash
python3 scripts/sync_semaine.py --push
```

Lit le Google Sheet de l'Agenda RI et publie **uniquement** la date, le créneau, le type de geste et les initiales de l'opérateur. Un contrôle bloque la publication si un nom, un IPP ou un téléphone est détecté.

> ⚠︎ Abaques de banc : les zones in vivo sont souvent plus petites. La notice du dispositif fait foi.
