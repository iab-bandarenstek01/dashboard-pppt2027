import React from 'react';
import { formatRM, formatRMWithPrefix } from '../utils/formatters';
import { OsTotals } from '../utils/financeCalculations';

export type KewanganCatalogTone =
  | 'blue'
  | 'violet'
  | 'amber'
  | 'cyan'
  | 'purple'
  | 'rose'
  | 'emerald';

export interface KewanganCatalogRow {
  id: string;
  code: string;
  label: string;
  description: string;
  metaTags?: string[];
  tone: KewanganCatalogTone;
  amounts: OsTotals;
  percentBase?: number;
}

interface KewanganCatalogProps {
  title: string;
  subtitle?: string;
  headerBadge?: string;
  headerTone?: 'indigo' | 'teal';
  rows: KewanganCatalogRow[];
}

const TONE_STYLES: Record<
  KewanganCatalogTone,
  {
    row: string;
    badge: string;
    title: string;
    desc: string;
    tag: string;
    osCell: string;
    pctBadge: string;
    totalCell: string;
  }
> = {
  blue: {
    row: 'bg-blue-50/90 hover:bg-blue-100/90 border-l-4 border-l-blue-600',
    badge: 'bg-blue-700 text-white',
    title: 'text-blue-950',
    desc: 'text-blue-900/80',
    tag: 'bg-blue-100 text-blue-900 border-blue-300',
    osCell: 'text-blue-950',
    pctBadge: 'bg-blue-700/10 text-blue-900 border-blue-300',
    totalCell: 'bg-blue-100/85 text-blue-950',
  },
  violet: {
    row: 'bg-violet-50/90 hover:bg-violet-100/90 border-l-4 border-l-violet-600',
    badge: 'bg-violet-700 text-white',
    title: 'text-violet-950',
    desc: 'text-violet-900/80',
    tag: 'bg-violet-100 text-violet-900 border-violet-300',
    osCell: 'text-violet-950',
    pctBadge: 'bg-violet-700/10 text-violet-900 border-violet-300',
    totalCell: 'bg-violet-100/85 text-violet-950',
  },
  amber: {
    row: 'bg-amber-50/95 hover:bg-amber-100/95 border-l-4 border-l-amber-600',
    badge: 'bg-amber-700 text-white',
    title: 'text-amber-950',
    desc: 'text-amber-900/85',
    tag: 'bg-amber-100 text-amber-950 border-amber-300',
    osCell: 'text-amber-950',
    pctBadge: 'bg-amber-700/10 text-amber-950 border-amber-300',
    totalCell: 'bg-amber-100/90 text-amber-950',
  },
  cyan: {
    row: 'bg-cyan-50/90 hover:bg-cyan-100/90 border-l-4 border-l-cyan-600',
    badge: 'bg-cyan-700 text-white',
    title: 'text-cyan-950',
    desc: 'text-cyan-900/80',
    tag: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    osCell: 'text-cyan-950',
    pctBadge: 'bg-cyan-700/10 text-cyan-900 border-cyan-300',
    totalCell: 'bg-cyan-100/85 text-cyan-950',
  },
  purple: {
    row: 'bg-fuchsia-50/85 hover:bg-fuchsia-100/90 border-l-4 border-l-fuchsia-600',
    badge: 'bg-fuchsia-700 text-white',
    title: 'text-fuchsia-950',
    desc: 'text-fuchsia-900/80',
    tag: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300',
    osCell: 'text-fuchsia-950',
    pctBadge: 'bg-fuchsia-700/10 text-fuchsia-900 border-fuchsia-300',
    totalCell: 'bg-fuchsia-100/85 text-fuchsia-950',
  },
  rose: {
    row: 'bg-rose-50/90 hover:bg-rose-100/90 border-l-4 border-l-rose-600',
    badge: 'bg-rose-700 text-white',
    title: 'text-rose-950',
    desc: 'text-rose-900/80',
    tag: 'bg-rose-100 text-rose-900 border-rose-300',
    osCell: 'text-rose-950',
    pctBadge: 'bg-rose-700/10 text-rose-900 border-rose-300',
    totalCell: 'bg-rose-100/85 text-rose-950',
  },
  emerald: {
    row: 'bg-emerald-50/90 hover:bg-emerald-100/90 border-l-4 border-l-emerald-600',
    badge: 'bg-emerald-700 text-white',
    title: 'text-emerald-950',
    desc: 'text-emerald-900/80',
    tag: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    osCell: 'text-emerald-950',
    pctBadge: 'bg-emerald-700/10 text-emerald-900 border-emerald-300',
    totalCell: 'bg-emerald-100/85 text-emerald-950',
  },
};

const HEADER_THEMES = {
  indigo: {
    wrapper: 'border-indigo-300 bg-white',
    banner: 'bg-indigo-950 text-white',
    badge: 'bg-indigo-800 text-indigo-100 border-indigo-600',
    sub: 'text-indigo-200',
    thead: 'bg-indigo-900 text-indigo-50',
    theadTotal: 'bg-indigo-950 text-amber-300',
  },
  teal: {
    wrapper: 'border-teal-300 bg-white',
    banner: 'bg-teal-950 text-white',
    badge: 'bg-teal-800 text-teal-100 border-teal-600',
    sub: 'text-teal-200',
    thead: 'bg-teal-900 text-teal-50',
    theadTotal: 'bg-teal-950 text-amber-300',
  },
};

const OS_COLS: Array<{ key: 'os21000' | 'os24000' | 'os27000' | 'os29000'; label: string }> = [
  { key: 'os21000', label: 'OS21000' },
  { key: 'os24000', label: 'OS24000' },
  { key: 'os27000', label: 'OS27000' },
  { key: 'os29000', label: 'OS29000' },
];

export const KewanganCatalog: React.FC<KewanganCatalogProps> = ({
  title,
  subtitle,
  headerBadge,
  headerTone = 'indigo',
  rows,
}) => {
  const theme = HEADER_THEMES[headerTone];

  const formatPct = (val: number, base?: number) => {
    if (!base || base <= 0) return '—';
    const pct = (val / base) * 100;
    return `${pct.toFixed(1)}%`;
  };

  return (
    <div className={`rounded-2xl border-2 shadow-xs overflow-hidden ${theme.wrapper}`}>
      {/* Banner Header Katalog */}
      <div className={`px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${theme.banner}`}>
        <div>
          <span className="text-xs font-black uppercase tracking-wider block">
            {title}
          </span>
          {subtitle && (
            <span className={`text-[11px] block mt-0.5 ${theme.sub}`}>
              {subtitle}
            </span>
          )}
        </div>
        {headerBadge && (
          <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg border shrink-0 self-start sm:self-center ${theme.badge}`}>
            {headerBadge}
          </span>
        )}
      </div>

      {/* Jadual Katalog Terperinci */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className={`uppercase tracking-wider text-[10px] font-extrabold ${theme.thead}`}>
              <th className="py-2.5 px-3 text-left w-16">KOD</th>
              <th className="py-2.5 px-3 text-left min-w-[260px]">BUTIRAN &amp; PERINCIAN KATALOG</th>
              {OS_COLS.map((os) => (
                <th key={os.key} className="py-2.5 px-3 text-right whitespace-nowrap">
                  {os.label} (RM)
                </th>
              ))}
              <th className="py-2.5 px-2.5 text-right whitespace-nowrap">NISBAH (%)</th>
              <th className={`py-2.5 px-3.5 text-right whitespace-nowrap ${theme.theadTotal}`}>
                JUMLAH (RM)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80">
            {rows.map((item) => {
              const st = TONE_STYLES[item.tone];
              const isNeg = item.amounts.total < 0;
              return (
                <tr key={item.id} className={`transition-colors ${st.row}`}>
                  <td className="py-3 px-3 align-top">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black font-mono tracking-wide shadow-2xs ${st.badge}`}>
                      {item.code}
                    </span>
                  </td>
                  <td className="py-3 px-3 align-top">
                    <div className={`font-black text-xs uppercase tracking-tight ${st.title}`}>
                      {item.label}
                    </div>
                    <p className={`text-[11px] mt-0.5 leading-snug ${st.desc}`}>
                      {item.description}
                    </p>
                    {item.metaTags && item.metaTags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {item.metaTags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border ${st.tag}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  {OS_COLS.map((os) => {
                    const v = Number(item.amounts[os.key]) || 0;
                    return (
                      <td
                        key={os.key}
                        className={`py-3 px-3 text-right align-top font-mono tabular-nums whitespace-nowrap font-semibold ${
                          v < 0 ? 'text-rose-700 font-bold' : st.osCell
                        }`}
                      >
                        {formatRM(v)}
                      </td>
                    );
                  })}
                  <td className="py-3 px-2.5 text-right align-top whitespace-nowrap">
                    <span className={`inline-block px-2 py-0.5 rounded border font-mono tabular-nums text-[10px] font-bold ${st.pctBadge}`}>
                      {formatPct(item.amounts.total, item.percentBase)}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-3.5 text-right align-top font-mono tabular-nums whitespace-nowrap font-black text-sm ${
                      isNeg ? 'bg-rose-100 text-rose-800' : st.totalCell
                    }`}
                  >
                    {formatRMWithPrefix(item.amounts.total)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
