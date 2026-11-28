// @polsia:user-owned — Inflow Desk's pipe-elbow flow mark.
type InflowMarkProps = {
  className?: string;
};

export function InflowMark({ className }: InflowMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="32" height="32" rx="7" fill="#14293A" />
      <path
        d="M5 9h7a5 5 0 0 1 5 5v3a5 5 0 0 0 5 5h4"
        stroke="#F8F4EB"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      />
      <path
        d="m22 18 4 4-4 4"
        stroke="#D47A4B"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      />
    </svg>
  );
}
