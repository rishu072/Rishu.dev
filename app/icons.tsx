const paths = {
  mail: "M4 4.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2ZM3 6l9 7 9-7",
  work: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  resume: "M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6M9 16h5",
  pin: "M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  check: "M3 12l6 6L21 6",
  menu: "M3 7h18M3 17h18",
  close: "M5 5l14 14M19 5 5 19",
  chart: "M4 3v17h17M8 15v-4m5 4V5m5 10V8",
  list: "M3 6l2 2 3-4M3 15l2 2 3-4M12 6h9M12 15h9",
  code: "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  brain: "M12 5a3 3 0 0 0-6-1v2a4 4 0 0 0-2 7 4 4 0 0 0 2 6 3 3 0 0 0 6 0V5Zm0 0a3 3 0 0 1 6-1v2a4 4 0 0 1 2 7 4 4 0 0 1-2 6 3 3 0 0 1-6 0M6 6q3 1 2 4m10-4q-3 1-2 4M6 19q0-4 3-4m9 4q0-4-3-4",
  window: "M2 4h20v16H2zM2 9h20M5.5 6.5h.1m2.9 0h.1M9 9v11",
  server: "M3 3h18v7H3zM3 14h18v7H3zM7 6.5h1M7 17.5h1",
  education: "M1 9l11-6 11 6-11 6zM6 12v6q6 5 12 0v-6m4-2v7",
  terminal: "M4 6l6 6-6 6M12 18h8"
}

const brands = {
  github: "M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.13c-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.7.08-.7.08-.7 1.14.09 1.74 1.18 1.74 1.18 1.02 1.74 2.67 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.53-.29-5.2-1.26-5.2-5.63 0-1.25.45-2.27 1.18-3.07-.12-.29-.5-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 5.7 0C17.05 5.27 18 5.58 18 5.58c.62 1.57.23 2.73.12 3.02.73.8 1.17 1.82 1.17 3.07 0 4.38-2.67 5.34-5.21 5.62.41.36.77 1.06.77 2.13v3.13c0 .3.21.66.79.55A11.4 11.4 0 0 0 12 .9Z",
  linkedin: "M3.2 1.5h17.6q1.7 0 1.7 1.7v17.6q0 1.7-1.7 1.7H3.2q-1.7 0-1.7-1.7V3.2q0-1.7 1.7-1.7zM5 9.5v9.7h3V9.5zM4.7 6.4a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 0 0-3.6 0zM10.1 9.5v9.7h3V14c0-2.8 3.4-2.8 3.4 0v5.2h3v-5.7c0-5.1-4.8-5.1-6.5-2.7V9.5Z",
  leetcode: "M13.7.9a1.4 1.4 0 0 1 2 2L13 5.6c2.4-.2 4.2 1.1 6.2 3.2a1.4 1.4 0 0 1-2 2c-3-3.2-4.6-3.3-7.1-.8l-4 4a2.5 2.5 0 0 0 0 3.6l2.5 2.5c1.8 1.7 4.4 1.2 6.1-.4l2.3-2.2a1.4 1.4 0 0 1 2 2l-2.5 2.4c-2.5 2.5-7.2 3-9.9.3L4.1 19.6a5.4 5.4 0 0 1 0-7.7ZM11.1 13h10a1.4 1.4 0 1 1 0 2.8h-10a1.4 1.4 0 1 1 0-2.8Z",
  codeforces: "M2 8h4q1 0 1 1v11q0 1-1 1H2q-1 0-1-1V9q0-1 1-1Zm8-5h4q1 0 1 1v16q0 1-1 1h-4q-1 0-1-1V4q0-1 1-1Zm8 8h4q1 0 1 1v8q0 1-1 1h-4q-1 0-1-1v-8q0-1 1-1Z"
}

export function Icon({ name, size = 20 }: { name: keyof typeof paths | keyof typeof brands, size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {name in brands
      ? <path fill="currentColor" fillRule="evenodd" d={brands[name as keyof typeof brands]} />
      : <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d={paths[name as keyof typeof paths]} />}
  </svg>
}

export function Mark() {
  return <svg viewBox="0 0 60 43" fill="currentColor" width="54" aria-hidden="true">
    <path d="M1 1h21c15 0 18 20 4 25l12 16H26L11 20h10c7 0 7-10 0-10H1zm0 13h9v28H1zm31-13h4c14 0 18 19 5 25l12 16H41L29 25c8-6 10-13 3-24Z" />
    <circle cx="56" cy="38" r="3.5" />
  </svg>
}

