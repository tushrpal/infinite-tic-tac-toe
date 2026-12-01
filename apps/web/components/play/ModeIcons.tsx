/**
 * Icons for the play-menu mode cards. Each is a distinct, instantly readable
 * glyph so a mode can be recognised by its symbol as well as its colour.
 * Sized by the caller via `className` (default 1.6rem square).
 */
type IconProps = { className?: string };

const base = (className = "h-6 w-6 sm:h-7 sm:w-7") => className;

export function LightningIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

export function TrophyIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 21h8m-4-4v4m-5-18h10v6a5 5 0 01-10 0V3zm10 2h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" />
    </svg>
  );
}

export function FriendsIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-2.13a4 4 0 100-8 4 4 0 000 8zm6 0a3 3 0 100-6M3 10a3 3 0 106 0" />
    </svg>
  );
}

export function GamepadIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M6 12h4m-2-2v4m6-2h.01M18 11h.01M7.5 7h9a5 5 0 014.9 5.9l-.6 3.2A3 3 0 0117.9 19c-.9 0-1.7-.4-2.3-1.1L14.3 16.5a2 2 0 00-1.5-.7h-1.6a2 2 0 00-1.5.7l-1.3 1.4A3 3 0 016.1 19a3 3 0 01-2.9-2.9l-.6-3.2A5 5 0 017.5 7z" />
    </svg>
  );
}

export function LinkIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  );
}

export function TargetIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" strokeWidth={1.7} />
      <circle cx="12" cy="12" r="4.5" strokeWidth={1.7} />
      <circle cx="12" cy="12" r="1.3" strokeWidth={1.7} />
    </svg>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg className={base(className)} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}
