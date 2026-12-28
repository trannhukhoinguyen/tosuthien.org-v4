/** Shared navigation and shell contract types. */
import { UI } from '@/config/ui.ts';

export type NavKey = 'home' | 'posts' | 'category' | 'tags' | 'about' | 'lookup' | 'novice';

/** Left rail visibility: from 1024px, from 1440px, or never. */
export type RailLeft = 'lg' | 'wide' | 'none';
/** Right column: home/list rail, article chapter TOC, or none. */
export type RailRight = 'rail' | 'toc' | 'none';

export const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: 'home', label: UI.nav.home, href: '/' },
  { key: 'posts', label: UI.nav.posts, href: '/archive/' },
  { key: 'category', label: UI.nav.categories, href: '/archive/category/' },
  { key: 'tags', label: UI.nav.tags, href: '/archive/tag/' },
  { key: 'lookup', label: UI.nav.lookup, href: 'https://tracuu.tosuthien.org/' },
  { key: 'novice', label: UI.nav.novice, href: 'https://sadi.tosuthien.org/' },
];
