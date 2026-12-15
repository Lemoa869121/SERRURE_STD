"""Régénère src/data/tarif.ts à partir des fichiers Excel Forster.

Usage : python3 scripts/generer-tarif.py "Tarif FFR 062026.xlsx" "QUICAILLERIE COMPLET.xlsx"

- Prix brut : colonne « Tarif 2026 » (L) du tarif FFR, code complet en colonne A.
- Dénomination complète des références FFR : désignation de la feuille
  « Liste de ventes complémentaires » de QUICAILLERIE COMPLET, sinon la plus
  complète entre « ARTICLE SANS PRIX » et le tarif. Code F19 : « FFR TO F19 ».
Seules les références utilisées par l'application sont exportées.
"""
import json, pathlib, re, sys
import openpyxl

racine = pathlib.Path(__file__).resolve().parent.parent
tarif_xlsx, quinc_xlsx = sys.argv[1], sys.argv[2]

src = (racine / 'src/data/securite.ts').read_text() + (racine / 'src/data/locks.ts').read_text()
REF = re.compile(r'FFR\d{3}(?:FND)?|\b9\d{5}\b')


def norm(v):
    s = str(v).upper().replace('.', '').replace(' ', '')
    m = re.match(r'FFR(\d{3})', s)
    if m:
        return 'FFR' + m.group(1)
    m = re.match(r'0*(9\d{5})', s)
    return m.group(1) if m else None


refs = sorted({norm(r) for r in REF.findall(src)} - {None})

def propre(t):
    return re.sub(r'\s+', ' ', str(t).replace('\xa0', ' ')).strip()

# Tarif : on garde la ligne « .ND. » (article standard) en priorité.
tarif = {}
ws = openpyxl.load_workbook(tarif_xlsx, read_only=True, data_only=True)['Feuil1']
for r in ws.iter_rows(min_row=2, values_only=True):
    if not r[0] or not isinstance(r[11], (int, float)):
        continue
    n = norm(r[0])
    if n not in refs:
        continue
    standard = '.ND.' in str(r[0])
    if n not in tarif or (standard and '.ND.' not in tarif[n]['code']):
        tarif[n] = {'code': str(r[0]).strip(), 'prix': round(float(r[11]), 2), 'libelle': propre(r[4])}

# Quincaillerie : dénominations et code F19 des références FFR.
quinc = {}
wb = openpyxl.load_workbook(quinc_xlsx, read_only=True, data_only=True)
def ajoute(n, source, libelle, f19=None):
    e = quinc.setdefault(n, {'lvc': '', 'asp': '', 'f19': None})
    if libelle and source and not e[source]:
        e[source] = propre(libelle)
    if f19 and str(f19).startswith('F19'):
        e['f19'] = str(f19).strip()

for r in wb['Liste de ventes complémentaires'].iter_rows(min_row=2, values_only=True):
    n = norm(r[2]) if r[2] else None
    if n and n.startswith('FFR'):
        ajoute(n, 'lvc', r[3], r[5])
for r in wb['ARTICLE SANS PRIX'].iter_rows(min_row=5, values_only=True):
    n = norm(r[5]) if r[5] else None
    if n and n.startswith('FFR') and isinstance(r[6], str):
        ajoute(n, 'asp', r[6])
for r in wb['FFR TO F19'].iter_rows(min_row=2, values_only=True):
    n = norm(r[0]) if r[0] else None
    if n and n.startswith('FFR'):
        ajoute(n, None, None, r[2])

prix = {n: {'code': t['code'], 'brut': t['prix']} for n, t in tarif.items()}
denominations = {}
for n in refs:
    if not n.startswith('FFR'):
        continue
    q = quinc.get(n) or {'lvc': '', 'asp': '', 'f19': None}
    # Priorité : désignation fournisseur de la « Liste de ventes complémentaires »,
    # sinon la plus complète entre « ARTICLE SANS PRIX » et le tarif.
    libelle = q['lvc'] or max(q['asp'], tarif.get(n, {}).get('libelle', ''), key=len)
    denominations[n] = {
        'code': tarif.get(n, {}).get('code', f'{n[:3]}.{n[3:]}F.ND.A'),
        'libelle': libelle,
        'f19': q['f19'],
    }

manquants = [n for n in refs if n not in prix]
out = f'''/**
 * Prix bruts et dénominations complètes – fichier GÉNÉRÉ, ne pas modifier à la main.
 * Régénérer avec : python3 scripts/generer-tarif.py "Tarif FFR 062026.xlsx" "QUICAILLERIE COMPLET.xlsx"
 * Source prix : Tarif FFR 06/2026, colonne « Tarif 2026 » (prix brut HT, €).
 * Références sans prix dans le tarif : {', '.join(manquants) or 'aucune'}.
 */

export interface PrixArticle {{
  code: string;
  brut: number;
}}

export interface Denomination {{
  code: string;
  libelle: string;
  f19: string | null;
}}

export const SOURCE_TARIF = 'Tarif FFR 06/2026';

export const PRIX: Record<string, PrixArticle> = {json.dumps(prix, ensure_ascii=False, indent=2)};

export const DENOMINATIONS: Record<string, Denomination> = {json.dumps(denominations, ensure_ascii=False, indent=2)};
'''
(racine / 'src/data/tarif.ts').write_text(out)
print(len(refs), 'références,', len(prix), 'prix,', len(denominations), 'dénominations ; manquants :', manquants)
