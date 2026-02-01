import type { SVGProps } from 'react';

export function UncloudLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100"
      height="24"
      viewBox="0 0 100 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Uncloud Logo"
      {...props}
    >
      <path
        d="M13.435 2.184C10.083 2.184 7.379 4.888 7.379 8.24v7.52c0 3.352 2.704 6.056 6.056 6.056s6.056-2.704 6.056-6.056V14.4h-6.056v1.36c0 1.12.912 2.032 2.032 2.032s2.032-.912 2.032-2.032V8.24c0-1.12-.912-2.032-2.032-2.032s-2.032.912-2.032 2.032v2.72h6.056V9.6C19.491 5.56 16.787 2.184 13.435 2.184zM24.62 21.816V2.184h3.4v19.632h-3.4zM39.462 21.816V2.184h3.4v8.16l5.44-8.16h4.08l-6.12 9.18 6.46 10.456h-4.08l-4.42-7.824-2.36 2.36v5.464h-3.4zM66.411 2.184c-3.352 0-6.056 2.704-6.056 6.056v7.52c0 3.352 2.704 6.056 6.056 6.056s6.056-2.704 6.056-6.056V8.24c0-3.352-2.704-6.056-6.056-6.056zm0 16.232c-1.12 0-2.032-.912-2.032-2.032V8.24c0-1.12.912-2.032 2.032-2.032s2.032.912 2.032 2.032v7.52c0 1.8-1.456 3.256-3.256 3.256h1.224zM80.083 2.184c-3.352 0-6.056 2.704-6.056 6.056v7.52c0 3.352 2.704 6.056 6.056 6.056 1.8 0 3.256-1.456 3.256-3.256V9.6h-3.064V8.24c0-1.12.912-2.032 2.032-2.032s2.032.912 2.032 2.032v7.52c0 1.12-.912 2.032-2.032 2.032s-2.032-.912-2.032-2.032V8.24c0-1.8 1.456-3.256 3.256-3.256h-1.224c-3.352 0-6.056 2.704-6.056 6.056v-2.04c0-3.352 2.704-6.056 6.056-6.056zM96.791 12.024c0-3.352-2.704-6.056-6.056-6.056s-6.056 2.704-6.056 6.056c0 .704.136 1.4.34 2.04L85.019 2.184h-3.4v19.632h3.4v-9.52l1.36 1.84c.34.408.748.748 1.224 1.02.952.544 2.04.816 3.2.816 3.352 0 6.056-2.704 6.056-6.056zm-8.096.092c.016-.032.032-.064.032-.092 0-1.12-.912-2.032-2.032-2.032s-2.032.912-2.032 2.032c0 1.12.912 2.032 2.032 2.032.032 0 .048 0 .08-.016a2.02 2.02 0 001.952-2.016z"
        className="fill-current"
      />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-2.8 1.4c-.7 0-1.4-.3-1.4-.3s.2 1.4.2 2.8c0 2.8-2.1 5.6-5.6 5.6-3.5 0-5.6-2.8-5.6-5.6 0-1.4.2-2.8.2-2.8s-1.4.3-1.4.3c-1.4 0-2.8-1.4-2.8-1.4s1.8-3 3.3-4.4C3.7 6.1 3 4 3 4s2.1.7 3.5.7c1.4 0 2.8-2.1 2.8-2.1s1.4 2.1 2.8 2.1c1.4 0 3.5-.7 3.5-.7z" />
    </svg>
  );
}
