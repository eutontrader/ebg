import Link from 'next/link';
import tiers from '@/data/pricing-tiers.json';

export function PricingMatrix() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <div
          key={tier.id}
          className={`rounded-2xl border p-6 ${
            tier.highlighted
              ? 'border-emerald-500 bg-[var(--bg-surface)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
          }`}
        >
          <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">{tier.audience}</div>
          <h3 className="mt-1 font-display text-xl font-bold">{tier.name}</h3>
          <div className="mt-3 font-display text-3xl font-extrabold">{tier.priceMonthly}</div>
          <div className="text-xs text-[var(--text-secondary)]">Annual: {tier.priceAnnual}</div>
          <ul className="mt-4 space-y-2 text-sm">
            {tier.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <Link
            href={tier.ctaHref}
            className="mt-6 block rounded-lg bg-emerald-500 px-4 py-2 text-center text-sm font-semibold text-slate-950"
          >
            {tier.ctaLabel}
          </Link>
        </div>
      ))}
    </section>
  );
}
