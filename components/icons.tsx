import type { NavigationIcon } from "../lib/navigation";

const paths = {
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  cart: <><path d="M3 4h2l2.4 11h10.8l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  book: <><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v17H7.5A3.5 3.5 0 0 0 4 22Z"/><path d="M4 5.5V22"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14.8 14.8 0 0 1 0 18M12 3a14.8 14.8 0 0 0 0 18"/></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>,
  crown: <><path d="m3.5 7 4.3 3.5L12 4l4.2 6.5L20.5 7 19 18H5L3.5 7Z"/><path d="M5 21h14"/></>,
  handshake: <><path d="m8.5 12.5 2 2a1.4 1.4 0 0 0 2 0l4.2-4.2"/><path d="m14 7.8-1.8-1.2a2.2 2.2 0 0 0-2.6.2L6.8 9.2"/><path d="m2.5 8.5 3-3 4 4-3 3-4-4ZM21.5 8.5l-3-3-4 4 3 3 4-4Z"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12.5a20.8 20.8 0 0 0 18 0"/></>,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
  smile: <><circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M8.5 14.5a5 5 0 0 0 7 0"/></>,
  feather: <><path d="M20.5 3.5C14 3 7.5 6.8 5.5 12.5c-.7 2-.5 4 .5 5.5 1.5 1 3.5 1.2 5.5.5C17.2 16.5 21 10 20.5 3.5Z"/><path d="M4 21c3-5.5 7-9.5 12.5-13"/></>,
  gear: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3A1.7 1.7 0 0 0 14 21v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9A1.7 1.7 0 0 0 21 10h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "svgIcon" }: { name: IconName | NavigationIcon; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}
