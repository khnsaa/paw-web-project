interface FacilityBadgeProps {
  label: string;
}

export function FacilityBadge({ label }: FacilityBadgeProps) {
  return <span className="facility-badge">{label}</span>;
}