export type NavItem = {
  id: string;
  label: string;
  href: string;
  /** Opens in a new tab; no in-page scroll */
  external?: boolean;
};

export const navItems: NavItem[] = [
  { id: "about", label: "אודות", href: "#about" },
  { id: "procedures", label: "הליכים", href: "#procedures" },
  { id: "about-tal", label: "אודות טל", href: "#about-tal" },
  { id: "articles", label: "מאמרים", href: "#articles" },
  { id: "news", label: "חדשות", href: "#news" },
  {
    id: "reviews",
    label: "חוות דעת",
    href: "https://www.medreviews.co.il/provider/dr-koval-tal",
    external: true,
  },
  { id: "book", label: "קביעת תור", href: "#book" },
];
