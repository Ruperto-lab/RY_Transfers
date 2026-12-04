export default function BranchDivider() {
  return (
    <div
      aria-hidden="true"
      className="mb-4 flex items-center justify-center gap-3.5 text-blossom-deep"
    >
      <span className="h-px w-11 bg-blossom-deep/40" />
      <svg viewBox="0 0 64 20" className="h-5 w-16" fill="none">
        <path
          d="M2 14c8-10 16-10 30 0s24 10 30 0"
          stroke="#C9678F"
          strokeWidth="1.2"
        />
        <circle cx="14" cy="9" r="2.4" fill="#E8A9C4" />
        <circle cx="32" cy="14" r="2.4" fill="#E8A9C4" />
        <circle cx="50" cy="8" r="2.4" fill="#E8A9C4" />
      </svg>
      <span className="h-px w-11 bg-blossom-deep/40" />
    </div>
  );
}
