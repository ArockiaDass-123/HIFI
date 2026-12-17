export function Icon({ name, size = 24, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className,
  };

  const icons = {
    home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.8V21h13V9.8" /></>,
    wallet: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z" /><path d="M3 9h18" /><path d="M16.5 14h1" /></>,
    users: <><path d="M15.5 19v-1.2a3.3 3.3 0 0 0-3.3-3.3H6.8a3.3 3.3 0 0 0-3.3 3.3V19" /><circle cx="9.5" cy="8.2" r="2.7" /><path d="M20.5 19v-1a2.8 2.8 0 0 0-2.2-2.7" /><path d="M14.8 5.7a2.7 2.7 0 0 1 0 5.2" /></>,
    card: <><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 9h19" /></>,
    payout: <><path d="M7 7h10l-2.5-2.5M17 17H7l2.5 2.5" /></>,
    user: <><circle cx="12" cy="8" r="3.2" /><path d="M5 19.2c0-3.2 2.7-5.7 7-5.7s7 2.5 7 5.7" /></>,
    book: <><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15H7a2.5 2.5 0 0 0-2.5 2.5z" /><path d="M4.5 5.5v13" /></>,
    logout: <><path d="M9 21H5.5A1.5 1.5 0 0 1 4 19.5v-15A1.5 1.5 0 0 1 5.5 3H9" /><path d="M16 16l4-4-4-4" /><path d="M20 12H9" /></>,
    mail: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z" /><path d="m4 7 8 6 8-6" /></>,
    close: <><path d="M7 7l10 10M17 7 7 17" /></>,
    chevron: <path d="m7 9 5 5 5-5" />,
    back: <path d="m14 7-5 5 5 5" />,
  };

  return <svg {...common}>{icons[name]}</svg>;
}
