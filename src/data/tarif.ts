/**
 * Prix bruts et dénominations complètes – fichier GÉNÉRÉ, ne pas modifier à la main.
 * Régénérer avec : python3 scripts/generer-tarif.py "Tarif FFR 062026.xlsx" "QUICAILLERIE COMPLET.xlsx"
 * Source prix : Tarif FFR 06/2026, colonne « Tarif 2026 » (prix brut HT, €).
 * Références sans prix dans le tarif : 986464, 986470, 986476.
 */

export interface PrixArticle {
  code: string;
  brut: number;
}

export interface Denomination {
  code: string;
  libelle: string;
  f19: string | null;
}

export const SOURCE_TARIF = 'Tarif FFR 06/2026';

export const PRIX: Record<string, PrixArticle> = {
  "906360": {
    "code": "906.360F.ND.A",
    "brut": 72.52
  },
  "906463": {
    "code": "906.463F.ND.A",
    "brut": 70.1
  },
  "906484": {
    "code": "906.484F.ND.A",
    "brut": 571.21
  },
  "906485": {
    "code": "906.485F.ND.A",
    "brut": 571.21
  },
  "906486": {
    "code": "906.486F.ND.A",
    "brut": 690.73
  },
  "907015": {
    "code": "907.015F.ND.B",
    "brut": 88.53
  },
  "907030": {
    "code": "907.030F.ND.A",
    "brut": 8.57
  },
  "907044": {
    "code": "907.044F.ND.A",
    "brut": 34.6
  },
  "907053": {
    "code": "907.053F.ND.A",
    "brut": 15.46
  },
  "907054": {
    "code": "907.054F.ND.A",
    "brut": 52.61
  },
  "907056": {
    "code": "907.056F.ND.A",
    "brut": 48.57
  },
  "907095": {
    "code": "907.095F.ND.A",
    "brut": 104.87
  },
  "907319": {
    "code": "907.319F.ND.A",
    "brut": 13.26
  },
  "907353": {
    "code": "907.353F.ND.A",
    "brut": 30.35
  },
  "907373": {
    "code": "907.373F.ND.A",
    "brut": 13.86
  },
  "907438": {
    "code": "907.438F.ND.A",
    "brut": 200.42
  },
  "907502": {
    "code": "907.502F.ND.A",
    "brut": 69.98
  },
  "907510": {
    "code": "907.510F.ND.A",
    "brut": 138.31
  },
  "907512": {
    "code": "907.512F.ND.A",
    "brut": 215.63
  },
  "907516": {
    "code": "907.516F.ND.A",
    "brut": 248.2
  },
  "907520": {
    "code": "907.520F.ND.A",
    "brut": 136.29
  },
  "907522": {
    "code": "907.522F.ND.A",
    "brut": 126.14
  },
  "907570": {
    "code": "907.570F.ND.A",
    "brut": 16.08
  },
  "907571": {
    "code": "907.571F.ND.A",
    "brut": 16.08
  },
  "907573": {
    "code": "907.573F.ND.A",
    "brut": 29.9
  },
  "907574": {
    "code": "907.574F.ND.A",
    "brut": 26.64
  },
  "907575": {
    "code": "907.575F.ND.A",
    "brut": 27.26
  },
  "907576": {
    "code": "907.576F.ND.A",
    "brut": 28.27
  },
  "907577": {
    "code": "907.577F.ND.A",
    "brut": 14.84
  },
  "907580": {
    "code": "907.580F.ND.A",
    "brut": 21.64
  },
  "907581": {
    "code": "907.581F.ND.A",
    "brut": 21.64
  },
  "907584": {
    "code": "907.584F.ND.A",
    "brut": 74.68
  },
  "907585": {
    "code": "907.585F.ND.A",
    "brut": 74.68
  },
  "907591": {
    "code": "907.591F.ND.A",
    "brut": 59.61
  },
  "907662": {
    "code": "907.662F.ND.A",
    "brut": 62.83
  },
  "917028": {
    "code": "917.028F.ND.A",
    "brut": 22.29
  },
  "917031": {
    "code": "917.031F.ND.A",
    "brut": 228.44
  },
  "917054": {
    "code": "917.054F.ND.A",
    "brut": 17.29
  },
  "917060": {
    "code": "917.060F.ND.A",
    "brut": 26.51
  },
  "917276": {
    "code": "917.276F.ND.A",
    "brut": 113.22
  },
  "917421": {
    "code": "917.421F.ND.A",
    "brut": 75.35
  },
  "947026": {
    "code": "947.026F.ND.A",
    "brut": 10.78
  },
  "947214": {
    "code": "947.214F.ND.A",
    "brut": 101.84
  },
  "953202": {
    "code": "953.202F.51.A",
    "brut": 971.17
  },
  "953203": {
    "code": "953.203F.51.A",
    "brut": 971.17
  },
  "953204": {
    "code": "953.204F.51.A",
    "brut": 960.43
  },
  "953205": {
    "code": "953.205F.51.A",
    "brut": 606.28
  },
  "956020": {
    "code": "956.020F.ND.A",
    "brut": 74.97
  },
  "956310": {
    "code": "956.310F.ND.A",
    "brut": 101.15
  },
  "957050": {
    "code": "957.050F.ND.A",
    "brut": 75.18
  },
  "957051": {
    "code": "957.051F.ND.A",
    "brut": 50.36
  },
  "957062": {
    "code": "957.062F.ND.B",
    "brut": 75.67
  },
  "957063": {
    "code": "957.063F.ND.C",
    "brut": 75.67
  },
  "957064": {
    "code": "957.064F.ND.A",
    "brut": 96.27
  },
  "957065": {
    "code": "957.065F.ND.A",
    "brut": 98.79
  },
  "957067": {
    "code": "957.067F.ND.B",
    "brut": 96.97
  },
  "957069": {
    "code": "957.069F.ND.B",
    "brut": 65.16
  },
  "957072": {
    "code": "957.072F.ND.B",
    "brut": 86.85
  },
  "957324": {
    "code": "957.324F.ND.A",
    "brut": 100.94
  },
  "957325": {
    "code": "957.325F.ND.A",
    "brut": 39.38
  },
  "957326": {
    "code": "957.326F.ND.A",
    "brut": 73.55
  },
  "957327": {
    "code": "957.327F.ND.A",
    "brut": 36.95
  },
  "977002": {
    "code": "977.002F.ND.B",
    "brut": 138.01
  },
  "986080": {
    "code": "986.080F.ND.A",
    "brut": 46.19
  },
  "986460": {
    "code": "986.460F.ND.A",
    "brut": 232.4
  },
  "986462": {
    "code": "986.462F.ND.A",
    "brut": 229.97
  },
  "986466": {
    "code": "986.466F.ND.A",
    "brut": 533.71
  },
  "986468": {
    "code": "986.468F.ND.A",
    "brut": 556.87
  },
  "986472": {
    "code": "986.472F.ND.A",
    "brut": 567.1
  },
  "986473": {
    "code": "986.473F.ND.A",
    "brut": 565.04
  },
  "986474": {
    "code": "986.474F.ND.A",
    "brut": 579.45
  },
  "986475": {
    "code": "986.475F.ND.A",
    "brut": 555.28
  },
  "986477": {
    "code": "986.477F.ND.A",
    "brut": 568.45
  },
  "987000": {
    "code": "987.000F.ND.A",
    "brut": 78.43
  },
  "987002": {
    "code": "987.002F.ND.A",
    "brut": 46.9
  },
  "987004": {
    "code": "987.004F.ND.A",
    "brut": 68.32
  },
  "987005": {
    "code": "987.005F.ND.A",
    "brut": 23.56
  },
  "987006": {
    "code": "987.006F.ND.A",
    "brut": 28.66
  },
  "987007": {
    "code": "987.007F.ND.A",
    "brut": 20.99
  },
  "987008": {
    "code": "987.008F.ND.A",
    "brut": 18.49
  },
  "987009": {
    "code": "987.009F.ND.A",
    "brut": 19.36
  },
  "987010": {
    "code": "987.010F.ND.A",
    "brut": 15.65
  },
  "987011": {
    "code": "987.011F.ND.A",
    "brut": 24.5
  },
  "987021": {
    "code": "987.021F.ND.A",
    "brut": 36.61
  },
  "987022": {
    "code": "987.022F.ND.A",
    "brut": 71.45
  },
  "987024": {
    "code": "987.024F.ND.A",
    "brut": 63.57
  },
  "987025": {
    "code": "987.025F.ND.A",
    "brut": 20.7
  },
  "987026": {
    "code": "987.026F.ND.A",
    "brut": 39.69
  },
  "987027": {
    "code": "987.027F.ND.A",
    "brut": 62.08
  },
  "987028": {
    "code": "987.028F.ND.A",
    "brut": 62.08
  },
  "987029": {
    "code": "987.029F.ND.A",
    "brut": 10.33
  },
  "987034": {
    "code": "987.034F.ND.A",
    "brut": 15.76
  },
  "987039": {
    "code": "987.039F.ND.A",
    "brut": 115.81
  },
  "987051": {
    "code": "987.051F.ND.A",
    "brut": 46.94
  },
  "987052": {
    "code": "987.052F.ND.A",
    "brut": 47.46
  },
  "987071": {
    "code": "987.071F.ND.A",
    "brut": 18.54
  },
  "987072": {
    "code": "987.072F.ND.A",
    "brut": 34.94
  },
  "987080": {
    "code": "987.080F.ND.A",
    "brut": 206.09
  },
  "987081": {
    "code": "987.081F.ND.A",
    "brut": 38.02
  },
  "987086": {
    "code": "987.086F.ND.A",
    "brut": 3.91
  },
  "987087": {
    "code": "987.087F.ND.A",
    "brut": 6.18
  },
  "987088": {
    "code": "987.088F.ND.A",
    "brut": 8.53
  },
  "987089": {
    "code": "987.089F.ND.A",
    "brut": 19.03
  },
  "987094": {
    "code": "987.094F.ND.A",
    "brut": 159.46
  },
  "987095": {
    "code": "987.095F.ND.A",
    "brut": 159.46
  },
  "987096": {
    "code": "987.096F.ND.A",
    "brut": 42.64
  },
  "987097": {
    "code": "987.097F.ND.A",
    "brut": 42.64
  },
  "987098": {
    "code": "987.098F.ND.A",
    "brut": 26.78
  },
  "987099": {
    "code": "987.099F.ND.A",
    "brut": 26.78
  },
  "987404": {
    "code": "987.404F.ND.A",
    "brut": 95.99
  },
  "987408": {
    "code": "987.408F.ND.A",
    "brut": 82.21
  },
  "987454": {
    "code": "987.454F.ND.A",
    "brut": 83.21
  },
  "987456": {
    "code": "987.456F.ND.B",
    "brut": 206.41
  },
  "987499": {
    "code": "987.499F.ND.A",
    "brut": 52.84
  },
  "987702": {
    "code": "987.702F.ND.A",
    "brut": 137.83
  },
  "987703": {
    "code": "987.703F.ND.A",
    "brut": 184.44
  },
  "987711": {
    "code": "987.711F.ND.A",
    "brut": 500.31
  },
  "987712": {
    "code": "987.712F.ND.A",
    "brut": 57.29
  },
  "FFR017": {
    "code": "FFR.017F.ND.A",
    "brut": 276.12
  },
  "FFR018": {
    "code": "FFR.018F.ND.A",
    "brut": 257.56
  },
  "FFR019": {
    "code": "FFR.019F.ND.A",
    "brut": 56.69
  },
  "FFR042": {
    "code": "FFR.042F.ND.A",
    "brut": 49.39
  },
  "FFR043": {
    "code": "FFR.043F.ND.A",
    "brut": 56.46
  },
  "FFR044": {
    "code": "FFR.044F.ND.A",
    "brut": 4.62
  },
  "FFR046": {
    "code": "FFR.046F.ND.A",
    "brut": 4.29
  },
  "FFR047": {
    "code": "FFR.047F.ND.A",
    "brut": 233.23
  },
  "FFR049": {
    "code": "FFR.049F.ND.A",
    "brut": 26.59
  },
  "FFR050": {
    "code": "FFR.050F.ND.A",
    "brut": 29.46
  },
  "FFR102": {
    "code": "FFR.102F.ND.A",
    "brut": 412.0
  },
  "FFR103": {
    "code": "FFR.103F.ND.A",
    "brut": 44.17
  },
  "FFR210": {
    "code": "FFR.210F.ND.A",
    "brut": 3359.95
  },
  "FFR211": {
    "code": "FFR.211F.ND.A",
    "brut": 210.85
  },
  "FFR213": {
    "code": "FFR.213F.ND.A",
    "brut": 1559.78
  },
  "FFR214": {
    "code": "FFR.214F.ND.A",
    "brut": 2001.6
  },
  "FFR215": {
    "code": "FFR.215F.ND.A",
    "brut": 2720.9
  },
  "FFR216": {
    "code": "FFR.216F.ND.A",
    "brut": 302.57
  },
  "FFR218": {
    "code": "FFR.218F.ND.A",
    "brut": 82.26
  },
  "FFR219": {
    "code": "FFR.219F.ND.A",
    "brut": 1057.2
  },
  "FFR220": {
    "code": "FFR.220F.ND.A",
    "brut": 1029.58
  },
  "FFR221": {
    "code": "FFR.221F.ND.A",
    "brut": 142.76
  },
  "FFR222": {
    "code": "FFR.222F.ND.A",
    "brut": 61.11
  },
  "FFR223": {
    "code": "FFR.223F.ND.A",
    "brut": 68.64
  },
  "FFR227": {
    "code": "FFR.227F.ND.A",
    "brut": 2329.54
  },
  "FFR254": {
    "code": "FFR.254F.ND.A",
    "brut": 1137.87
  },
  "FFR255": {
    "code": "FFR.255F.ND.A",
    "brut": 1137.87
  },
  "FFR256": {
    "code": "FFR.256F.ND.A",
    "brut": 1192.69
  },
  "FFR257": {
    "code": "FFR.257F.ND.A",
    "brut": 1192.69
  },
  "FFR264": {
    "code": "FFR.264F.ND.A",
    "brut": 3904.45
  },
  "FFR269": {
    "code": "FFR.269F.ND.A",
    "brut": 1981.32
  },
  "FFR278": {
    "code": "FFR.278F.ND.A",
    "brut": 395.12
  },
  "FFR279": {
    "code": "FFR.279F.ND.A",
    "brut": 88.47
  },
  "FFR294": {
    "code": "FFR.294F.ND.A",
    "brut": 22.85
  },
  "FFR297": {
    "code": "FFR.297F.ND.A",
    "brut": 419.44
  },
  "FFR298": {
    "code": "FFR.298F.ND.A",
    "brut": 419.44
  },
  "FFR299": {
    "code": "FFR.299F.ND.A",
    "brut": 440.74
  },
  "FFR300": {
    "code": "FFR.300F.ND.A",
    "brut": 440.74
  },
  "FFR306": {
    "code": "FFR.306F.ND.A",
    "brut": 23.89
  },
  "FFR307": {
    "code": "FFR.307F.ND.A",
    "brut": 23.89
  },
  "FFR311": {
    "code": "FFR.311F.ND.A",
    "brut": 1792.14
  },
  "FFR315": {
    "code": "FFR.315F.ND.A",
    "brut": 193.08
  },
  "FFR316": {
    "code": "FFR.316F.ND.A",
    "brut": 20.03
  },
  "FFR321": {
    "code": "FFR.321F.ND.A",
    "brut": 12.78
  }
};

export const DENOMINATIONS: Record<string, Denomination> = {
  "FFR017": {
    "code": "FFR.017F.ND.A",
    "libelle": "Serrure 3pts UNICO Rouleau Tétière Filante",
    "f19": "F19.3967.41"
  },
  "FFR018": {
    "code": "FFR.018F.ND.A",
    "libelle": "Serrure 3pts UNICO Pêne 1/2 Tour Tétière Filante",
    "f19": "F19.3968.41"
  },
  "FFR019": {
    "code": "FFR.019F.ND.A",
    "libelle": "Kit n° 1-2 béquilles + carré de 8+2 rosaces",
    "f19": "F19.3913.41"
  },
  "FFR042": {
    "code": "FFR.042F.ND.A",
    "libelle": "Coffre de serrure 1 point Pdt et 1/2 tour TP de 22mm",
    "f19": "F19.3969.41"
  },
  "FFR043": {
    "code": "FFR.043F.ND.A",
    "libelle": "Coffre de serrure 1 point Pdt et Rouleau TP de 22mm",
    "f19": "F19.3970.41"
  },
  "FFR044": {
    "code": "FFR.044F.ND.A",
    "libelle": "Cales de blocage pour pêne rouleau",
    "f19": "F19.3971.41"
  },
  "FFR046": {
    "code": "FFR.046F.ND.A",
    "libelle": "Gâche",
    "f19": "F19.3973.41"
  },
  "FFR047": {
    "code": "FFR.047F.ND.A",
    "libelle": "Coffre de serrure 3 pts PDT 1/2T L45 variaxe",
    "f19": "F19.3974.41"
  },
  "FFR049": {
    "code": "FFR.049F.ND.A",
    "libelle": "Kit tringles M 8 Lg 1000mm et Lg 1500mm + 2 embouts+ 1 gâche",
    "f19": "F19.3976.41"
  },
  "FFR050": {
    "code": "FFR.050F.ND.A",
    "libelle": "Gâche au sol avec obturateur",
    "f19": "F19.3977.41"
  },
  "FFR102": {
    "code": "FFR.102F.ND.A",
    "libelle": "Plat usiné 120 x 6 pour porte CR4",
    "f19": null
  },
  "FFR103": {
    "code": "FFR.103F.ND.A",
    "libelle": "Bande adhésive TESA ACX + pour porte CR4",
    "f19": "F19.3978.41"
  },
  "FFR210": {
    "code": "FFR.210F.ND.A",
    "libelle": "SERR.OSYS 519N Axe35 Entraxe92 Carré9 FonctionE 24V",
    "f19": null
  },
  "FFR211": {
    "code": "FFR.211F.ND.A",
    "libelle": "TETIERE CONTRE PARTIE PLATE 3 PARTIES X19N 6MM",
    "f19": "F19.3884.41"
  },
  "FFR213": {
    "code": "FFR.213F.ND.A",
    "libelle": "SERR.OSYS 319N E Axe35 Entraxe92 Carré9 FonctionE 1V",
    "f19": null
  },
  "FFR214": {
    "code": "FFR.214F.ND.A",
    "libelle": "SERR.OSYS 319N E Axe35 Entraxe92 Carré9 FonctionE 2V",
    "f19": null
  },
  "FFR215": {
    "code": "FFR.215F.ND.A",
    "libelle": "SERR.OSYS 819N Axe35 Entraxe92 Carré9 FonctionE 12/24V 2V",
    "f19": null
  },
  "FFR216": {
    "code": "FFR.216F.ND.A",
    "libelle": "RALLONGE de 550MM POUR 4EME POINTS",
    "f19": null
  },
  "FFR218": {
    "code": "FFR.218F.ND.A",
    "libelle": "TETIERE CONTRE PARTIE RALLONGE 550MM 4ème POINT x19N 6mm",
    "f19": "F19.3891.41"
  },
  "FFR219": {
    "code": "FFR.219F.ND.A",
    "libelle": "SERR.SEMI FIXE ATP OSYS N1940 Axe35 Carré9",
    "f19": null
  },
  "FFR220": {
    "code": "FFR.220F.ND.A",
    "libelle": "VERR. SUP. OSYS N5120 Entraxe35",
    "f19": null
  },
  "FFR221": {
    "code": "FFR.221F.ND.A",
    "libelle": "TRINGLE SUP. N5121 pour N1940 OSYS 1500MM",
    "f19": null
  },
  "FFR222": {
    "code": "FFR.222F.ND.A",
    "libelle": "TETIERE CONTRE PARTIE pour N5120",
    "f19": null
  },
  "FFR223": {
    "code": "FFR.223F.ND.A",
    "libelle": "TRINGLE INF. N5130 pour N1940 OSYS 1000MM",
    "f19": null
  },
  "FFR227": {
    "code": "FFR.227F.ND.A",
    "libelle": "SERR.OSYS 819N Axe35 Entraxe92 Carré9 FonctionE 12/24V 1V",
    "f19": null
  },
  "FFR254": {
    "code": "FFR.254F.ND.A",
    "libelle": "SERRURE ISEO MULTIBLINDO E-MOTION 2300X24X6 TU A45 EA92 DIN D",
    "f19": null
  },
  "FFR255": {
    "code": "FFR.255F.ND.A",
    "libelle": "SERRURE ISEO MULTIBLINDO E-MOTION 2300X24X6 TU A45 EA92 DIN G",
    "f19": null
  },
  "FFR256": {
    "code": "FFR.256F.ND.A",
    "libelle": "SERRURE ISEO MULTIBLINDO E-MOTION EXIT 2300X24X6 TU A35 EA92 DIN D",
    "f19": null
  },
  "FFR257": {
    "code": "FFR.257F.ND.A",
    "libelle": "SERRURE ISEO MULTIBLINDO E-MOTION EXIT 2300X24X6 TU A35 EA92 DIN G",
    "f19": null
  },
  "FFR264": {
    "code": "FFR.264F.ND.A",
    "libelle": "SERR.OSYS 519N Axe35 Entraxe92 Carré9 FonctionE 24V 2V",
    "f19": null
  },
  "FFR269": {
    "code": "FFR.269F.ND.A",
    "libelle": "SERR.OSYS 319N B Axe35 Entraxe92 Carré9 FonctionE 2V",
    "f19": null
  },
  "FFR278": {
    "code": "FFR.278F.ND.A",
    "libelle": "RALLONGE de 350MM POUR 4EME POINTS",
    "f19": null
  },
  "FFR279": {
    "code": "FFR.279F.ND.A",
    "libelle": "TETIERE CONTRE PARTIE RALLONGE 350MM 4ème POINT x19N 6mm",
    "f19": null
  },
  "FFR294": {
    "code": "FFR.294F.ND.A",
    "libelle": "Gâche multiblindo haute et basse - 033171",
    "f19": null
  },
  "FFR297": {
    "code": "FFR.297F.ND.A",
    "libelle": "Serrure ISEO Multiblindo EASY DIN D 1860x24x6 TET.U A35 ENTR. 92mm",
    "f19": null
  },
  "FFR298": {
    "code": "FFR.298F.ND.A",
    "libelle": "Serrure ISEO Multiblindo EASY DIN G 1860x24x6 TET.U A35 ENTR. 92mm",
    "f19": null
  },
  "FFR299": {
    "code": "FFR.299F.ND.A",
    "libelle": "SERRURE ISEO MULTIBLINDO EASY EXIT 2300X24X6 TU A45 EA 92MM DIN D",
    "f19": null
  },
  "FFR300": {
    "code": "FFR.300F.ND.A",
    "libelle": "SERRURE ISEO MULTIBLINDO EASY EXIT 2300X24X6 TU A45 EA 92MM DIN G",
    "f19": null
  },
  "FFR306": {
    "code": "FFR.306F.ND.A",
    "libelle": "Gâche multiblindo centrale DIN Gauche - 033232",
    "f19": null
  },
  "FFR307": {
    "code": "FFR.307F.ND.A",
    "libelle": "Gâche multiblindo centrale DIN Droite - 033233",
    "f19": null
  },
  "FFR311": {
    "code": "FFR.311F.ND.A",
    "libelle": "SERR.OSYS 319N B Axe35 Entraxe92 Carré9 FonctionE 1V - 319NB0010540000",
    "f19": null
  },
  "FFR315": {
    "code": "FFR.315F.ND.A",
    "libelle": "MULTIBLINDO 795501 3 PTS E35 24X6 FR U L=1860 INOX - 795501352",
    "f19": null
  },
  "FFR316": {
    "code": "FFR.316F.ND.A",
    "libelle": "GACHE CENTRALE FERMEE + CALES pour MB classic - 038079",
    "f19": null
  },
  "FFR321": {
    "code": "FFR.321F.ND.A",
    "libelle": "Pêne à rouleau Iseo axe 35 pour MB Classique",
    "f19": null
  }
};
