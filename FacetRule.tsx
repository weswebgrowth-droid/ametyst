/**
 * Ametyst Design Note: geometric facet lines are the recurring mineral motif.
 * They should feel architectural and restrained, never illustrative or mystical.
 */
export function FacetRule({ className = "" }: { className?: string }) {
  return (
    <div className={`facet-rule ${className}`} aria-hidden="true">
      <span />
      <i />
      <span />
    </div>
  );
}

