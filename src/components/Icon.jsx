const iconPaths = {
  moon: <path d="M20.7 13.4A8.5 8.5 0 0 1 10.6 3.3a8.6 8.6 0 1 0 10.1 10.1Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  layers: <path d="m12 3 9 6.5-9 6.5-9-6.5L12 3Zm-9 12 9 6 9-6" />,
  file: <path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6" />,
  headset: (
    <path d="M4 14v-2a8 8 0 0 1 16 0v6c0 2-1 3-3 3h-4M4 12h3v6H4zm13 0h3v6h-3z" />
  ),
  eye: (
    <>
      <path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
};

export function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}
