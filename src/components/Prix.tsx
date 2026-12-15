import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, Copy, Percent } from 'lucide-react';
import { DENOMINATIONS, PRIX, SOURCE_TARIF, type Denomination } from '@/data/tarif';

/* ------------------------------------------------------------------ */
/* Remise souhaitée (mémorisée dans le navigateur)                     */
/* ------------------------------------------------------------------ */

const CLE_REMISE = 'serrure-std-remise';

const RemiseContext = createContext(0);

export function useRemiseState() {
  const [remise, setRemise] = useState<number>(() => {
    const v = Number(localStorage.getItem(CLE_REMISE));
    return Number.isFinite(v) && v >= 0 && v <= 100 ? v : 0;
  });
  useEffect(() => {
    localStorage.setItem(CLE_REMISE, String(remise));
  }, [remise]);
  return [remise, setRemise] as const;
}

export function RemiseProvider({ remise, children }: { remise: number; children: ReactNode }) {
  return <RemiseContext.Provider value={remise}>{children}</RemiseContext.Provider>;
}

export const useRemise = () => useContext(RemiseContext);

/** Case « Remise % » de l'en-tête. */
export function ChampRemise({ remise, onChange }: { remise: number; onChange: (v: number) => void }) {
  const [texte, setTexte] = useState(remise ? String(remise).replace('.', ',') : '');
  return (
    <label
      className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-fo-grey"
      title={`Remise appliquée aux prix bruts (${SOURCE_TARIF})`}
    >
      <Percent className="h-3 w-3" />
      <span className="hidden sm:inline">Remise</span>
      <input
        type="text"
        inputMode="decimal"
        value={texte}
        placeholder="0"
        aria-label="Remise souhaitée en %"
        onChange={(e) => {
          const t = e.target.value.replace(/[^\d.,]/g, '');
          setTexte(t);
          const v = parseFloat(t.replace(',', '.'));
          onChange(Number.isFinite(v) ? Math.min(Math.max(v, 0), 100) : 0);
        }}
        className="w-12 rounded bg-white px-1.5 py-0.5 text-right font-medium text-fo-blue outline-none focus:ring-2 focus:ring-white/60"
      />
      <span>%</span>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Références et prix                                                  */
/* ------------------------------------------------------------------ */

const REF = /FFR\d{3}(?:FND)?|\b9\d{5}\b/g;

/** Références Forster contenues dans un texte (« 987094 / 987095 », « FFR042FND (F19…) »…). */
export function refsDe(texte: string): string[] {
  const vues = new Set<string>();
  for (const m of texte.match(REF) ?? []) vues.add(m.replace(/FND$/, ''));
  return [...vues];
}

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

export const formatEuros = (v: number) => euros.format(v);

export const prixNet = (brut: number, remise: number) => Math.round(brut * (1 - remise / 100) * 100) / 100;

/** Prix brut et net d'une référence ; « prix non trouvé » si absente du tarif. */
export function PrixRef({ code: r, avecRef = false }: { code: string; avecRef?: boolean }) {
  const remise = useRemise();
  const p = PRIX[r];
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5 font-mono text-[11px]">
      {avecRef && <span className="text-fo-blue2">{r}</span>}
      {p ? (
        <>
          <span className="text-fo-ink/70" title={`Prix brut ${SOURCE_TARIF}`}>
            {formatEuros(p.brut)}
          </span>
          {remise > 0 && (
            <span className="font-semibold text-fo-blue" title={`Prix net (remise ${remise} %)`}>
              → {formatEuros(prixNet(p.brut, remise))}
            </span>
          )}
        </>
      ) : (
        <span className="italic text-fo-ink/45">prix non trouvé</span>
      )}
    </span>
  );
}

/** Liste des prix de toutes les références d'un texte (fiches serrures). */
export function PrixListe({ texte }: { texte: string }) {
  const refs = refsDe(texte);
  if (refs.length === 0) return null;
  return (
    <div className="ml-[18px] mt-0.5 flex flex-col gap-0.5">
      {refs.map((r) => (
        <PrixRef key={r} code={r} avecRef={refs.length > 1 || r.startsWith('FFR')} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dénomination complète pour Forster Pro                              */
/* ------------------------------------------------------------------ */

export const denominationDe = (r: string): Denomination | undefined => DENOMINATIONS[r];

export const texteDenomination = (d: Denomination) => `${d.code} ${d.libelle}`;

export function DenominationForsterPro({ denomination: d }: { denomination: Denomination }) {
  const [copie, setCopie] = useState(false);
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(texteDenomination(d));
      setCopie(true);
      setTimeout(() => setCopie(false), 1500);
    } catch {
      /* presse-papiers indisponible : le texte reste sélectionnable */
    }
  };
  return (
    <div className="mt-1 flex items-start gap-1.5 rounded-md bg-fo-grey/45 px-2 py-1 text-[11px] leading-snug">
      <div className="min-w-0 flex-1 select-all">
        <span className="font-mono font-medium text-fo-blue2">{d.code}</span>{' '}
        <span className="text-fo-ink">{d.libelle}</span>
        {d.f19 && <span className="ml-1 font-mono text-fo-ink/55">({d.f19})</span>}
      </div>
      <button
        type="button"
        onClick={copier}
        className="shrink-0 rounded p-0.5 text-fo-blue2 hover:bg-white"
        title="Copier pour Forster Pro"
        aria-label="Copier la dénomination complète"
      >
        {copie ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
