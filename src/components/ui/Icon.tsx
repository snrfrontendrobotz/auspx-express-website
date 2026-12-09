import type { SVGProps } from "react";

const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  diagonal: "M6 18 18 6M8 6h10v10",
  back: "M20 12H5m6 6-6-6 6-6",
  down: "m6 9 6 6 6-6",
  building: "M3 21h18M6 21V8h5v13m0 0V3h7v18M8 11h1m-1 4h1m5-8h1m-1 4h1m-1 4h1",
  people: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-3.9M13 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm3-3.4a3.5 3.5 0 0 1 0 6.8",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  shield: "M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4",
  case: "M9 7V4h6v3m6 5H3m0-5h18v13H3V7Zm7 5v2h4v-2",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20m-10 10a16 16 0 0 0 0-20 16 16 0 0 0 0 20Z",
  file: "M6 2h8l4 4v16H6V2Zm8 0v5h4M9 12h6m-6 4h6",
  grid: "M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z",
  help: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.5A8.5 8.5 0 1 1 21 11.5ZM9 11h.01m3.5 0h.01m3.5 0h.01",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M6 18 18 6",
  check: "m5 12 4 4L19 6",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.8 4.2L21 21",
  chart: "M4 3v17h17M8 16v-4m5 4V7m5 9v-7",
};

export type IconName = keyof typeof paths;

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d={paths[name]} />
    </svg>
  );
}
