export type NavigationIcon =
  | "globe" | "star" | "crown" | "handshake" | "briefcase"
  | "monitor" | "smile" | "feather" | "gear";

export type NavigationItem = Readonly<{
  label: string;
  target: string;
  icon: NavigationIcon;
}>;

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: "Browse", target: "browse", icon: "globe" },
  { label: "New Arrivals", target: "new-arrivals", icon: "star" },
  { label: "Best Sellers", target: "our-best-sellers", icon: "crown" },
  { label: "Self Help", target: "non-fiction-books", icon: "handshake" },
  { label: "Business", target: "business", icon: "briefcase" },
  { label: "Tech", target: "tech-books", icon: "monitor" },
  { label: "Kids", target: "kids", icon: "smile" },
  { label: "Classics", target: "classics", icon: "feather" },
  { label: "Settings", target: "settings", icon: "gear" },
];
