/** Two interlocking circles, adapted from the deck's title slide. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 36" className={className} fill="none" strokeWidth="3" aria-hidden="true">
      <circle cx="19" cy="18" r="15" stroke="currentColor" />
      <circle cx="35" cy="18" r="15" stroke="#d9ae4f" />
    </svg>
  )
}
