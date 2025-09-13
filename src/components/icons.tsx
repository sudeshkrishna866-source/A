import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 6h3m-3 6h3m-3 6h3" />
      <path d="M9 3v18" />
      <path d="M14 8c-2.14-2.14-3-3-3-5" />
      <path d="M14 16c-2.14 2.14-3 3-3 5" />
      <path d="M14 12c-4.42 0-8 3-8 6" />
      <path d="M14 12c4.42 0 8-3 8-6" />
    </svg>
  );
}
