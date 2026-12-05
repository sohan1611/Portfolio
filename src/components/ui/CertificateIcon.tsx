import type { SVGProps } from "react";

export function CertificateIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M13 17H3V5h18v8M6.5 9h11M6.5 12.5H12" />
      <circle cx="18" cy="16" r="2.5" />
      <path d="m16.4 18-1.2 3.5 2.8-1 2.8 1-1.2-3.5" />
    </svg>
  );
}
