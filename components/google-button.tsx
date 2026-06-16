function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.9 2.4 2.8 6.5 2.8 11.6S6.9 20.8 12 20.8c5.4 0 9-3.8 9-9.1 0-.6-.06-1.1-.15-1.5H12z"
      />
    </svg>
  )
}

export function GoogleButton({
  className = '',
}: {
  className?: string
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-surface transition-opacity hover:opacity-90 ${className}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface">
        <GoogleIcon />
      </span>
      Create your kennel with Google
    </button>
  )
}
