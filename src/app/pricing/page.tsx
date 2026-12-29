import { PricingMatrix } from '@/components/marketing/PricingMatrix';

export default function PricingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Plans &amp; Licensing</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Student Pro, Teacher Pro/School licenses, and digital revision add-ons for Math &amp; IT.
        </p>
      </div>
      <PricingMatrix />
    </div>
  );
}
