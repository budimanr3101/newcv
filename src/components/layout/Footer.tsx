/**
 * Site footer with credits and copyright notice.
 * Uses semantic <footer> element for accessibility.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-4 py-8 text-center" aria-label="Site footer">
      <p className="text-sm text-slate-400">
        &copy; {year} Budiman Rahardjo. All rights reserved.
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Built with Next.js, Tailwind CSS &amp; Framer Motion
      </p>
    </footer>
  );
}
